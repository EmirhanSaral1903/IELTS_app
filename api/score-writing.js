/* api/score-writing.js — Vercel sunucu fonksiyonu: IELTS Writing metinlerini yapay zekâyla puanlar.
   Varsayılan: Anthropic API'si (Claude). ANTHROPIC_BASE_URL başka bir adrese (ör. EVREN:
   https://evren-llmapi.ssyz.org.tr) ayarlanırsa "uyumluluk modu" açılır: aynı Messages API biçimiyle
   o sağlayıcının modeli (AI_MODEL, ör. glm-5.3) kullanılır; Anthropic'e özel özellikler
   (yedek model, JSON şema zorlaması, düşünme/effort ayarı) gönderilmez, JSON biçimi talimatla istenir.

   Güvenlik:
   · ANTHROPIC_API_KEY yalnızca sunucuda (Vercel ortam değişkeni) durur; tarayıcıya hiç gitmez.
   · Yalnızca bulut hesabıyla giriş yapmış kullanıcılar kullanabilir: istek Supabase oturum
     belirteciyle (Authorization: Bearer …) gelir ve Supabase'e doğrulatılır.
   · Kullanıcı başına günlük sınır (AI_DAILY_LIMIT, varsayılan 10) Supabase'deki bump_ai_usage()
     fonksiyonuyla sayılır. İstenirse AI_ALLOWED_EMAILS ile yalnızca belirli e-postalara açılır.
   · Soru metni istemciden alınmaz; soru kimliğiyle uygulamanın kendi soru bankasından okunur.

   Ortam değişkenleri (Vercel → Settings → Environment Variables):
     ANTHROPIC_API_KEY   zorunlu (Anthropic anahtarı ya da uyumlu sağlayıcının anahtarı, ör. evren_llm_…)
     ANTHROPIC_BASE_URL  isteğe bağlı; uyumlu sağlayıcının temel adresi (sonunda /v1 olmadan)
     AI_MODEL            isteğe bağlı; model kimliği (varsayılan: claude-opus-5-5, uyumluluk modunda glm-5.3)
     VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY   (bulut eşitlemesi için zaten tanımlı)
     AI_DAILY_LIMIT      isteğe bağlı, kullanıcı başına günlük puanlama sayısı (varsayılan 10)
     AI_ALLOWED_EMAILS   isteğe bağlı, virgülle ayrılmış e-posta listesi
     AI_EFFORT           isteğe bağlı: low | medium | high (varsayılan high; yalnızca Anthropic) */
import Anthropic from '@anthropic-ai/sdk';
import { TASK1, TASK2, CRITERIA, chartToText, taskBand, writingBand } from '../src/data/writing.js';

const BASE_URL = process.env.ANTHROPIC_BASE_URL || '';
const hostOf = (u) => { try { return new URL(u).hostname.toLowerCase(); } catch (e) { return ''; } };
const COMPAT = !!BASE_URL && !/(^|\.)anthropic\.com$/.test(hostOf(BASE_URL));   // Anthropic dışı, Messages API uyumlu sağlayıcı
const MODEL = process.env.AI_MODEL || (COMPAT ? 'glm-5.3' : 'claude-opus-5-5');
const PROVIDER = COMPAT ? (() => { try { return new URL(BASE_URL).hostname; } catch (e) { return 'uyumlu sağlayıcı'; } })() : 'Anthropic';
const MIN_WORDS = { 1: 150, 2: 250 };
const MAX_CHARS = 8000;
const T1_BY_ID = Object.fromEntries(TASK1.map(t => [t.id, t]));
const T2_BY_ID = Object.fromEntries(TASK2.map(t => [t.id, t]));

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;
const DAILY_LIMIT = Math.max(1, Number(process.env.AI_DAILY_LIMIT) || 10);
const EFFORT = ['low', 'medium', 'high'].includes(process.env.AI_EFFORT) ? process.env.AI_EFFORT : 'high';
const ALLOWED = (process.env.AI_ALLOWED_EMAILS || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean);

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

/* Uyumluluk modunda JSON şema zorlaması olmadığı için biçim talimatla istenir */
const JSON_INSTRUCTIONS = `

OUTPUT FORMAT — this is mandatory:
Return ONLY one JSON object, with no markdown code fences and no text before or after it, matching this JSON Schema exactly:
${JSON.stringify(SCHEMA)}
"task" is 1 or 2. Each task object must contain all four of its criteria: Task 1 → TA, CC, LR, GRA; Task 2 → TR, CC, LR, GRA. "band" values are whole numbers from 0 to 9.`;

/* Modelin metninden JSON nesnesini çıkar (kod bloğu ya da öncesinde/sonrasında yazı olsa da) */
const extractJson = (text) => {
  const t = String(text || '').replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
  try { return JSON.parse(t); } catch (e) { /* aşağıda dene */ }
  const fenced = t.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenced) { try { return JSON.parse(fenced[1]); } catch (e) { /* aşağıda dene */ } }
  const a = t.indexOf('{'), b = t.lastIndexOf('}');
  if (a >= 0 && b > a) { try { return JSON.parse(t.slice(a, b + 1)); } catch (e) { /* olmadı */ } }
  return null;
};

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

/* ---------------- Yardımcılar ---------------- */
const send = (res, status, body) => { res.status(status).setHeader('Content-Type', 'application/json; charset=utf-8'); res.send(JSON.stringify(body)); };
const words = (s) => (String(s || '').trim().match(/\S+/g) || []).length;
const clampBand = (n) => Math.max(0, Math.min(9, Math.round(Number(n) || 0)));

const supabase = async (path, token, init = {}) => fetch(`${SUPABASE_URL}${path}`, {
  ...init,
  headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', ...(init.headers || {}) }
});

/* İsteği doğrula; geçerliyse { tasks, targetBand, overtime } döner */
const parseBody = (body) => {
  const b = typeof body === 'string' ? JSON.parse(body || '{}') : (body || {});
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

export default async function handler(req, res) {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return send(res, 405, { error: 'Yalnızca POST.' }); }
  if (!process.env.ANTHROPIC_API_KEY) return send(res, 503, { error: 'AI puanlaması bu sitede henüz açılmadı (sunucuda ANTHROPIC_API_KEY tanımlı değil).' });
  if (!SUPABASE_URL || !SUPABASE_KEY) return send(res, 503, { error: 'AI puanlaması için bulut hesabı (Supabase) ayarları gerekli.' });

  /* 1) Oturum: yalnızca giriş yapmış kullanıcılar */
  const token = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  if (!token) return send(res, 401, { error: 'AI puanlaması için bulut hesabınla giriş yap (Ayarlar → Bulut hesabı).' });
  let user;
  try {
    const r = await supabase('/auth/v1/user', token);
    if (!r.ok) return send(res, 401, { error: 'Oturumun süresi dolmuş; Ayarlar’dan tekrar giriş yap.' });
    user = await r.json();
  } catch (e) {
    return send(res, 502, { error: 'Oturum doğrulanamadı; biraz sonra tekrar dene.' });
  }
  if (ALLOWED.length && !ALLOWED.includes(String(user.email || '').toLowerCase())) {
    return send(res, 403, { error: 'Bu hesap AI puanlaması için yetkili değil.' });
  }

  /* 2) İstek gövdesi */
  let input;
  try { input = parseBody(req.body); } catch (e) { input = null; }
  if (!input) return send(res, 400, { error: 'Geçersiz istek: sınav görevleri okunamadı.' });
  if (input.error) return send(res, 400, { error: input.error });

  /* 3) Günlük sınır */
  let used;
  try {
    const r = await supabase('/rest/v1/rpc/bump_ai_usage', token, { method: 'POST', body: '{}' });
    if (r.status === 404) return send(res, 503, { error: 'Supabase’de AI kullanım tablosu kurulmamış (supabase/ai-usage.sql çalıştırılmalı).' });
    if (!r.ok) return send(res, 502, { error: 'Günlük kullanım sayacı okunamadı.' });
    used = Number(await r.json());
  } catch (e) {
    return send(res, 502, { error: 'Günlük kullanım sayacı okunamadı.' });
  }
  if (used > DAILY_LIMIT) return send(res, 429, { error: `Bugünkü AI puanlama hakkın doldu (${DAILY_LIMIT}/gün). Yarın tekrar deneyebilirsin.`, used: DAILY_LIMIT, limit: DAILY_LIMIT });

  /* 4) Claude ile puanlama */
  /* ANTHROPIC_API_KEY ve (varsa) ANTHROPIC_BASE_URL ortamdan okunur. Uyumlu sağlayıcılar (ör. EVREN) anahtarı
     X-API-Key başlığında da bekleyebildiği için uyumluluk modunda ayrıca bu başlık eklenir. */
  const client = new Anthropic(COMPAT ? { defaultHeaders: { 'X-API-Key': process.env.ANTHROPIC_API_KEY } } : {});
  const userMessage = buildUserMessage(input.tasks, input.targetBand, input.overtime);
  try {
    const stream = COMPAT
      ? client.messages.stream({
          model: MODEL,
          max_tokens: 16000,
          system: SYSTEM + JSON_INSTRUCTIONS,
          messages: [{ role: 'user', content: userMessage }]
        })
      : client.beta.messages.stream({
          model: MODEL,
          max_tokens: 32000,
          betas: ['server-side-fallback-2026-07-01'],
          fallbacks: 'default',
          thinking: { type: 'adaptive' },
          output_config: { effort: EFFORT, format: { type: 'json_schema', schema: SCHEMA } },
          system: SYSTEM,
          messages: [{ role: 'user', content: userMessage }]
        });
    const msg = await stream.finalMessage();
    if (msg.stop_reason === 'refusal') return send(res, 422, { error: 'Bu metin otomatik olarak değerlendirilemedi. Öz-değerlendirmeyi kullanabilirsin.' });
    if (msg.stop_reason === 'max_tokens') return send(res, 502, { error: 'Değerlendirme yarıda kesildi; tekrar dene.' });
    const text = msg.content.filter(b => b.type === 'text').map(b => b.text).join('');
    const out = COMPAT ? extractJson(text) : (() => { try { return JSON.parse(text); } catch (e) { return null; } })();
    if (!out || !Array.isArray(out.tasks)) return send(res, 502, { error: 'Değerlendirme okunamadı; tekrar dene.' });
    return send(res, 200, { result: normalize(out, input.tasks), model: msg.model || MODEL, provider: PROVIDER, used, limit: DAILY_LIMIT });
  } catch (e) {
    if (e instanceof Anthropic.AuthenticationError) return send(res, 503, { error: `Sunucudaki API anahtarı geçersiz (${PROVIDER}).` });
    if (e instanceof Anthropic.PermissionDeniedError) return send(res, 503, { error: COMPAT ? `${PROVIDER}: erişim reddedildi. Kullanım şartlarını onayladığından ve anahtarın bu modele (${MODEL}) izinli olduğundan emin ol.` : 'Anthropic hesabında bu modele erişim yok.' });
    if (e instanceof Anthropic.NotFoundError) return send(res, 503, { error: `Model bulunamadı: ${MODEL}. AI_MODEL ayarını kontrol et.` });
    if (e instanceof Anthropic.RateLimitError) return send(res, 429, { error: 'AI servisi şu an yoğun; bir dakika sonra tekrar dene.' });
    if (e instanceof Anthropic.BadRequestError) return send(res, 502, { error: `AI isteği reddedildi: ${e.message}` });
    if (e instanceof Anthropic.APIError) return send(res, 502, { error: e.status === 503 ? 'AI servisi şu an dolu; birkaç dakika sonra tekrar dene.' : `AI servisi hata verdi (${e.status ?? 'bağlantı'}). Tekrar dene.` });
    return send(res, 500, { error: 'Beklenmeyen bir hata oluştu.' });
  }
}
