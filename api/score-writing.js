/* api/score-writing.js — Vercel sunucu fonksiyonu: IELTS Writing metinlerini yapay zekâyla puanlar.
   Oturum, kota, sağlayıcı seçimi (Anthropic ya da EVREN gibi uyumlu sağlayıcı) ve hata yönetimi api/_lib/ai.js'tedir;
   ortam değişkenleri de orada açıklanır. Soru metni istemciden alınmaz; soru kimliğiyle uygulamanın kendi soru bankasından okunur. */
import { runScoring, words, clampBand } from './_lib/ai.js';
import { TASK1, TASK2, CRITERIA, chartToText, taskBand, writingBand } from '../src/data/writing.js';

const MIN_WORDS = { 1: 150, 2: 250 };
const MAX_CHARS = 8000;
const T1_BY_ID = Object.fromEntries(TASK1.map(t => [t.id, t]));
const T2_BY_ID = Object.fromEntries(TASK2.map(t => [t.id, t]));

/* ---------------- Cevap şeması (yapılandırılmış çıktı) ---------------- */
const str = { type: 'string' };
const SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['tasks', 'overall_comment', 'time_comment', 'next_steps'],
  properties: {
    tasks: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['task', 'criteria', 'strengths', 'errors', 'upgrades', 'model_paragraph'],
        properties: {
          task: { type: 'integer', enum: [1, 2] },
          criteria: {
            type: 'array',
            items: {
              type: 'object',
              additionalProperties: false,
              required: ['id', 'band', 'comment'],
              properties: { id: { type: 'string', enum: ['TA', 'TR', 'CC', 'LR', 'GRA'] }, band: { type: 'integer' }, comment: str }
            }
          },
          strengths: { type: 'array', items: str },
          errors: {
            type: 'array',
            items: { type: 'object', additionalProperties: false, required: ['original', 'corrected', 'explanation'], properties: { original: str, corrected: str, explanation: str } }
          },
          upgrades: {
            type: 'array',
            items: { type: 'object', additionalProperties: false, required: ['from', 'to'], properties: { from: str, to: str } }
          },
          model_paragraph: str
        }
      }
    },
    overall_comment: str,
    time_comment: str,
    next_steps: { type: 'array', items: str }
  }
};

const SYSTEM = `You are a senior IELTS Academic Writing examiner with many years of experience applying the official public band descriptors.
Assess each candidate response strictly and consistently, as a real examiner would; do not inflate bands to be encouraging.

Rules:
- Give a whole-number band from 0 to 9 for each of the four criteria of each task: Task 1 → TA (Task Achievement), CC, LR, GRA; Task 2 → TR (Task Response), CC, LR, GRA.
- Apply the official penalties: a response under the minimum word count (150 for Task 1, 250 for Task 2) loses marks in TA/TR; memorised or off-topic text, missing overview (Task 1) or an unclear position (Task 2) limit TA/TR.
- For Task 1 judge accuracy against the data actually shown in the visual, which is given to you as text.
- Each criterion comment: 2–3 sentences, quoting short fragments of the candidate's text as evidence.
- strengths: 2–3 short points. errors: the 5 most important errors (fewer if the text is short), each with the original sentence quoted exactly, a corrected version and a one-line explanation. upgrades: up to 5 "original → more precise/academic alternative" pairs taken from the text. model_paragraph: one of the candidate's paragraphs rewritten at Band 8–9, keeping their ideas.
- overall_comment: 3–4 sentences on the overall performance. time_comment: one or two sentences on time management, based on the times given. next_steps: exactly 3 concrete actions that would move the candidate towards the target band.
- Write all explanations, comments, strengths, overall_comment, time_comment and next_steps in Turkish. Keep quotations, corrections, upgrades and model_paragraph in English.
- If a response is empty, give 0 for its criteria and say so in the comments.`;

const buildUserMessage = (tasks, targetBand, overtime) => {
  const parts = tasks.map(t => {
    const p = t.task === 1 ? T1_BY_ID[t.promptId] : T2_BY_ID[t.promptId];
    return `==================== TASK ${t.task} ====================
QUESTION:
${p.prompt}${t.task === 1 && p.chart ? `\n\nDATA SHOWN IN THE VISUAL:\n${chartToText(p.chart)}` : ''}

CANDIDATE RESPONSE (${t.words} words, minimum ${MIN_WORDS[t.task]}; time used ${Math.round(t.seconds / 60)} min):
<response>
${t.text || '(no response)'}
</response>`;
  }).join('\n\n');
  return `${tasks.length > 1 ? 'These two responses were written in a single 60-minute computer-delivered exam session.' : 'Assess this single response.'}${overtime ? ' The time limit expired before the candidate submitted.' : ''}
The candidate's target is Band ${targetBand}.

${parts}

Assess every task listed above and return the result in the required JSON format.`;
};

/* ---------------- İstek ve sonuç ---------------- */
/* İsteği doğrula; geçerliyse { tasks, targetBand, overtime } döner */
const parseBody = (b) => {
  const raw = Array.isArray(b.tasks) ? b.tasks.slice(0, 2) : [];
  const tasks = raw.map(t => ({
    task: Number(t?.task),
    promptId: String(t?.promptId || ''),
    text: String(t?.text || '').slice(0, MAX_CHARS),
    seconds: Math.max(0, Math.min(7200, Number(t?.seconds) || 0))
  })).filter(t => (t.task === 1 && T1_BY_ID[t.promptId]) || (t.task === 2 && T2_BY_ID[t.promptId]));
  if (!tasks.length || new Set(tasks.map(t => t.task)).size !== tasks.length) return null;
  tasks.forEach(t => { t.words = words(t.text); });
  if (tasks.every(t => t.words < 20)) return { error: 'Puanlanacak kadar metin yok (en az 20 kelime yaz).' };
  const target = Number(b.targetBand);
  return { tasks: tasks.sort((a, c) => a.task - c.task), targetBand: target >= 4 && target <= 9 ? target : 7, overtime: !!b.overtime };
};

/* Modelin cevabını uygulamanın veri modeline çevir ve bantları uygulamanın kendi formülüyle hesapla */
const normalize = (out, tasks) => {
  const byTask = {};
  for (const t of tasks) {
    const r = (out.tasks || []).find(x => x.task === t.task) || {};
    const scores = {};
    const comments = {};
    for (const c of CRITERIA[t.task]) {
      const hit = (r.criteria || []).find(x => x.id === c.id);
      scores[c.id] = hit ? clampBand(hit.band) : 0;
      comments[c.id] = hit?.comment || '';
    }
    byTask[t.task] = {
      scores, comments,
      band: taskBand(scores, t.task),
      strengths: (r.strengths || []).slice(0, 5),
      errors: (r.errors || []).slice(0, 8),
      upgrades: (r.upgrades || []).slice(0, 8),
      modelParagraph: r.model_paragraph || ''
    };
  }
  return {
    tasks: byTask,
    band: writingBand(byTask[1]?.band ?? null, byTask[2]?.band ?? null),
    overall: out.overall_comment || '',
    time: out.time_comment || '',
    nextSteps: (out.next_steps || []).slice(0, 5)
  };
};

export default function handler(req, res) {
  return runScoring(req, res, {
    parse: parseBody,
    system: SYSTEM,
    schema: SCHEMA,
    schemaHint: '"task" is 1 or 2. Each task object must contain all four of its criteria: Task 1 → TA, CC, LR, GRA; Task 2 → TR, CC, LR, GRA. "band" values are whole numbers from 0 to 9.',
    buildMessage: (input) => buildUserMessage(input.tasks, input.targetBand, input.overtime),
    validate: (out) => Array.isArray(out.tasks),
    normalize: (out, input) => normalize(out, input.tasks)
  });
}
