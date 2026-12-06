/* api/score-speaking.js — Vercel sunucu fonksiyonu: IELTS Speaking cevaplarının yazıya dökülmüş hâlini yapay zekâyla puanlar.
   Oturum, kota, sağlayıcı seçimi ve hata yönetimi api/_lib/ai.js'tedir (Writing ile aynı günlük hak paylaşılır).
   Soru metinleri istemciden alınmaz; soru kimliğiyle src/data/speaking.js'ten okunur.
   Ses dosyası sunucuya gönderilmez: telaffuz (Pronunciation) değerlendirilemez, bant 3 kriterden tahmin edilir. */
import { runScoring, words, clampBand } from './_lib/ai.js';
import { questionText, SPEAKING_CRITERIA, speakingBand } from '../src/data/speaking.js';

const MAX_ITEMS = 20;
const MAX_CHARS = 3000;

const str = { type: 'string' };
const SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['criteria', 'strengths', 'errors', 'upgrades', 'model_answer', 'overall_comment', 'next_steps'],
  properties: {
    criteria: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['id', 'band', 'comment'],
        properties: { id: { type: 'string', enum: ['FC', 'LR', 'GRA'] }, band: { type: 'integer' }, comment: str }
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
    model_answer: {
      type: 'object',
      additionalProperties: false,
      required: ['question', 'answer'],
      properties: { question: str, answer: str }
    },
    overall_comment: str,
    next_steps: { type: 'array', items: str }
  }
};

const SYSTEM = `You are a senior IELTS Speaking examiner applying the official public band descriptors.
You receive the candidate's answers as text: either an automatic speech-recognition transcript or text the candidate typed while practising.
Assess strictly and consistently, as a real examiner would; do not inflate bands to be encouraging.

Rules:
- Give a whole-number band from 0 to 9 for exactly three criteria: FC (Fluency and Coherence), LR (Lexical Resource), GRA (Grammatical Range and Accuracy). Pronunciation cannot be assessed from text; do not score it.
- Transcripts have little or no punctuation and may contain recognition mistakes. Do not penalise punctuation, capitalisation or spelling, and do not treat a single odd word that is clearly a recognition error as a language error.
- For FC use answer length relative to the time spoken, speaking rate (words per minute), development of ideas, use of discourse markers, relevance to the question, and fillers, repetition or self-correction visible in the text. Very short answers (a few words) limit FC and LR.
- Part 1 answers should be short and direct with a reason or example; the Part 2 long turn should cover the cue-card points over 1–2 minutes; Part 3 answers should develop, justify and compare ideas.
- Each criterion comment: 2–3 sentences quoting short fragments of the candidate's answers as evidence.
- strengths: 2–3 short points. errors: up to 6 of the most important grammar or word-choice errors, each with the original fragment quoted exactly, a corrected version and a one-line explanation. upgrades: up to 6 "original word/phrase → more natural or precise alternative" pairs taken from the answers. model_answer: pick the weakest answer and give a Band 8–9 version of it (natural spoken English, similar length to a real answer for that part, keeping the candidate's ideas); question = that question's text.
- overall_comment: 3–4 sentences, and mention that pronunciation was not assessed. next_steps: exactly 3 concrete actions towards the target band.
- Write comments, explanations, strengths, overall_comment and next_steps in Turkish. Keep quotations, corrections, upgrades and model_answer in English.`;

const buildMessage = ({ items, targetBand, asr }) => {
  const lines = items.map((it, i) => {
    const q = questionText(it.qid);
    const wpm = it.seconds >= 5 ? Math.round(it.words / (it.seconds / 60)) : null;
    return `--- Q${i + 1} · PART ${q.part}${q.part === 1 ? ` · topic: ${q.topic}` : ''} ---
QUESTION: ${q.text}${q.points ? `\nCUE CARD — You should say: ${q.points.join('; ')}` : ''}
SPOKEN FOR: ${it.seconds ? `${it.seconds} s` : 'unknown'} · ${it.words} words${wpm ? ` · ≈${wpm} words/min` : ''}
<answer>
${it.transcript || '(no answer)'}
</answer>`;
  }).join('\n\n');
  return `IELTS Speaking practice session. The text comes from ${asr ? 'automatic speech recognition (with possible manual edits)' : 'the candidate typing or editing their answers'}.
The candidate's target is Band ${targetBand}.

${lines}

Assess the whole performance across all answers and return the result in the required JSON format.`;
};

const parseBody = (b) => {
  const raw = Array.isArray(b.items) ? b.items.slice(0, MAX_ITEMS) : [];
  const items = raw.map(it => ({
    qid: String(it?.qid || ''),
    transcript: String(it?.transcript || '').replace(/\s+/g, ' ').trim().slice(0, MAX_CHARS),
    seconds: Math.max(0, Math.min(600, Math.round(Number(it?.seconds) || 0)))
  })).filter(it => questionText(it.qid));
  if (!items.length) return null;
  items.forEach(it => { it.words = words(it.transcript); });
  if (items.reduce((a, it) => a + it.words, 0) < 30) return { error: 'Puanlanacak kadar konuşma yok (toplam en az 30 kelime gerekli).' };
  const target = Number(b.targetBand);
  return { items, targetBand: target >= 4 && target <= 9 ? target : 7, asr: !!b.asr };
};

const normalize = (out) => {
  const scores = {}, comments = {};
  for (const c of SPEAKING_CRITERIA) {
    const hit = (out.criteria || []).find(x => x.id === c.id);
    scores[c.id] = hit ? clampBand(hit.band) : 0;
    comments[c.id] = hit?.comment || '';
  }
  return {
    scores, comments,
    band: speakingBand(scores),
    strengths: (out.strengths || []).slice(0, 5),
    errors: (out.errors || []).slice(0, 8),
    upgrades: (out.upgrades || []).slice(0, 8),
    modelAnswer: out.model_answer && out.model_answer.answer ? { question: String(out.model_answer.question || ''), answer: String(out.model_answer.answer) } : null,
    overall: out.overall_comment || '',
    nextSteps: (out.next_steps || []).slice(0, 5)
  };
};

export default function handler(req, res) {
  return runScoring(req, res, {
    parse: parseBody,
    system: SYSTEM,
    schema: SCHEMA,
    schemaHint: '"criteria" must contain exactly FC, LR and GRA. "band" values are whole numbers from 0 to 9.',
    buildMessage,
    validate: (out) => Array.isArray(out.criteria),
    normalize
  });
}
