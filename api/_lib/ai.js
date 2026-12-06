/* api/_lib/ai.js — AI puanlama fonksiyonlarının (score-writing, score-speaking) ortak kısmı.
   "_" ile başlayan klasör Vercel'de ayrı bir adres (fonksiyon) olmaz; yalnızca içe aktarılır.

   Akış (runScoring): yöntem/ayar kontrolü → Supabase oturumu → izinli e-posta → istek gövdesi →
   günlük kota (bump_ai_usage) → model çağrısı (sağlayıcı zinciri) → JSON çıktısı → normalize → cevap.

   Sağlayıcı:
   · Varsayılan Anthropic API'si (Claude Opus 5.5): JSON şema zorlaması, uyarlanabilir düşünme, sunucu tarafı yedek model.
   · ANTHROPIC_BASE_URL Anthropic dışı bir adrese ayarlanırsa (ör. EVREN) "uyumluluk modu": aynı Messages API biçimi,
     AI_MODEL (varsayılan glm-5.3); Anthropic'e özel alanlar gönderilmez, JSON biçimi talimatla istenip yanıttan ayıklanır.
   · GEMINI_API_KEY tanımlıysa Google Gemini yedek sağlayıcıdır: ilk sağlayıcı hata verirse (ör. EVREN "model dolu")
     aynı istek GEMINI_MODEL (varsayılan gemini-3.8-flash) ile Gemini'ye gider. AI_PRIMARY=gemini ile önce Gemini denenir;
     yalnızca GEMINI_API_KEY tanımlıysa tek sağlayıcı Gemini olur.

   Ortam değişkenleri: ANTHROPIC_API_KEY ve/veya GEMINI_API_KEY (en az biri), ANTHROPIC_BASE_URL, GEMINI_MODEL, AI_PRIMARY, AI_MODEL, VITE_SUPABASE_URL,
   VITE_SUPABASE_ANON_KEY, AI_DAILY_LIMIT (varsayılan 10, Writing ve Speaking toplamı), AI_ALLOWED_EMAILS,
   AI_EFFORT (low | medium | high; yalnızca Anthropic), AI_TIMEOUT_SECONDS (varsayılan 250, tüm sağlayıcılar toplamı; Vercel'in 300 sn sınırından önce
   anlaşılır bir hatayla dönmek için). Her çağrının süresi Vercel loglarına "[ai]" önekiyle yazılır. */
import Anthropic from '@anthropic-ai/sdk';

const BASE_URL = process.env.ANTHROPIC_BASE_URL || '';
const hostOf = (u) => { try { return new URL(u).hostname.toLowerCase(); } catch (e) { return ''; } };
export const COMPAT = !!BASE_URL && !/(^|\.)anthropic\.com$/.test(hostOf(BASE_URL));
export const MODEL = process.env.AI_MODEL || (COMPAT ? 'glm-5.3' : 'claude-opus-5-5');
export const PROVIDER = COMPAT ? (hostOf(BASE_URL) || 'uyumlu sağlayıcı') : 'Anthropic';

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;
export const DAILY_LIMIT = Math.max(1, Number(process.env.AI_DAILY_LIMIT) || 10);
const EFFORT = ['low', 'medium', 'high'].includes(process.env.AI_EFFORT) ? process.env.AI_EFFORT : 'high';
const TIMEOUT_MS = Math.min(280, Math.max(30, Number(process.env.AI_TIMEOUT_SECONDS) || 250)) * 1000;
const GEMINI_KEY = process.env.GEMINI_API_KEY || '';
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.8-flash';
const GEMINI_BASE = (process.env.GEMINI_BASE_URL || 'https://generativelanguage.googleapis.com').replace(/\/+$/, '');
const PRIMARY = String(process.env.AI_PRIMARY || '').toLowerCase();
const ALLOWED = (process.env.AI_ALLOWED_EMAILS || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean);

/* ---------------- Yardımcılar ---------------- */
export const send = (res, status, body) => { res.status(status).setHeader('Content-Type', 'application/json; charset=utf-8'); res.send(JSON.stringify(body)); };
export const words = (s) => (String(s || '').trim().match(/\S+/g) || []).length;
export const clampBand = (n) => Math.max(0, Math.min(9, Math.round(Number(n) || 0)));
export const readBody = (body) => (typeof body === 'string' ? JSON.parse(body || '{}') : (body || {}));

const supabase = async (path, token, init = {}) => fetch(`${SUPABASE_URL}${path}`, {
  ...init,
  headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', ...(init.headers || {}) }
});

/* Uyumluluk modunda JSON şema zorlaması olmadığı için biçim talimatla istenir */
const jsonInstructions = (schema, extra) => `

OUTPUT FORMAT — this is mandatory:
Return ONLY one JSON object, with no markdown code fences and no text before or after it, matching this JSON Schema exactly:
${JSON.stringify(schema)}
${extra || ''}`;

/* Modelin metninden JSON nesnesini çıkar (kod bloğu ya da öncesinde/sonrasında yazı olsa da) */
export const extractJson = (text) => {
  const t = String(text || '').replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
  try { return JSON.parse(t); } catch (e) { /* aşağıda dene */ }
  const fenced = t.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenced) { try { return JSON.parse(fenced[1]); } catch (e) { /* aşağıda dene */ } }
  const a = t.indexOf('{'), b = t.lastIndexOf('}');
  if (a >= 0 && b > a) { try { return JSON.parse(t.slice(a, b + 1)); } catch (e) { /* olmadı */ } }
  return null;
};

/* Sağlayıcının hata gövdesinden okunabilir kısa mesaj (ör. {"error":{"message":"..."}} ya da {"detail":"..."}) */
const providerDetail = (e) => {
  const b = e?.error;
  const m = (b && (b.error?.message || b.message || b.detail || (typeof b.error === 'string' ? b.error : ''))) || e?.message || '';
  return String(typeof m === 'string' ? m : JSON.stringify(m)).replace(/\s+/g, ' ').trim().slice(0, 200);
};

/* ---------------- Sağlayıcı çağrıları ----------------
   Her biri { out, model, provider } döndürür ya da AiFail fırlatır (status + kullanıcıya gösterilecek Türkçe mesaj). */
class AiFail extends Error {
  constructor(status, message) { super(message); this.status = status; }
}
const sec = (ms) => (ms == null ? null : Math.round(ms / 100) / 10);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

/* Anthropic ya da Anthropic uyumlu sağlayıcı (ör. EVREN). ANTHROPIC_API_KEY ve (varsa) ANTHROPIC_BASE_URL ortamdan okunur.
   Uyumlu sağlayıcılar anahtarı X-API-Key başlığında da bekleyebildiği için uyumluluk modunda bu başlık ayrıca eklenir. */
async function callAnthropic(opts, userMessage, budget, hasNext) {
  const client = new Anthropic({
    ...(COMPAT ? { defaultHeaders: { 'X-API-Key': process.env.ANTHROPIC_API_KEY } } : {}),
    timeout: budget,
    maxRetries: hasNext ? 1 : 2
  });
  const started = Date.now();
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), budget);
  const t = { connect: null, first: null, chars: 0 };
  const log = (extra) => console.log('[ai]', JSON.stringify({ provider: PROVIDER, model: MODEL, connect_s: sec(t.connect), first_token_s: sec(t.first), total_s: sec(Date.now() - started), chars: t.chars, ...extra }));
  let msg;
  try {
    const stream = COMPAT
      ? client.messages.stream({
          model: MODEL,
          max_tokens: 16000,
          system: opts.system + jsonInstructions(opts.schema, opts.schemaHint),
          messages: [{ role: 'user', content: userMessage }]
        }, { signal: ctrl.signal })
      : client.beta.messages.stream({
          model: MODEL,
          max_tokens: 32000,
          betas: ['server-side-fallback-2026-07-01'],
          fallbacks: 'default',
          thinking: { type: 'adaptive' },
          output_config: { effort: EFFORT, format: { type: 'json_schema', schema: opts.schema } },
          system: opts.system,
          messages: [{ role: 'user', content: userMessage }]
        }, { signal: ctrl.signal });
    stream.on('connect', () => { t.connect = Date.now() - started; });
    stream.on('streamEvent', (ev) => {
      if (t.first == null && ev.type === 'content_block_delta') t.first = Date.now() - started;
      if (ev.type === 'content_block_delta') t.chars += (ev.delta?.text || ev.delta?.thinking || '').length;
    });
    msg = await stream.finalMessage();
  } catch (e) {
    clearTimeout(timer);
    log({ error: e?.constructor?.name || 'Error', status: e?.status ?? null, message: String(e?.message || e).slice(0, 300) });
    if (e instanceof Anthropic.APIUserAbortError || e instanceof Anthropic.APIConnectionTimeoutError || ctrl.signal.aborted) {
      const s = Math.round(budget / 1000);
      if (t.connect == null) throw new AiFail(504, `${PROVIDER} ${s} saniyede yanıt vermedi (bağlantı kurulamadı).`);
      if (t.first == null) throw new AiFail(504, `${PROVIDER} bağlandı ama ${s} saniyede yazmaya başlamadı (servis yoğun olabilir).`);
      throw new AiFail(504, `${MODEL} çok yavaş yanıt verdi; ${s} saniyede bitiremedi.`);
    }
    if (e instanceof Anthropic.APIConnectionError) throw new AiFail(502, `${PROVIDER} sunucusuna bağlanılamadı (${String(e.cause?.code || e.message || '').slice(0, 80)}).`);
    if (e instanceof Anthropic.AuthenticationError) throw new AiFail(503, `Sunucudaki API anahtarı geçersiz (${PROVIDER}).`);
    if (e instanceof Anthropic.PermissionDeniedError) throw new AiFail(503, COMPAT ? `${PROVIDER}: erişim reddedildi. Kullanım şartlarını onayladığından ve anahtarın bu modele (${MODEL}) izinli olduğundan emin ol.` : 'Anthropic hesabında bu modele erişim yok.');
    if (e instanceof Anthropic.NotFoundError) throw new AiFail(503, `Model bulunamadı: ${MODEL}. AI_MODEL ayarını kontrol et.`);
    if (e instanceof Anthropic.BadRequestError) throw new AiFail(502, `AI isteği reddedildi: ${providerDetail(e)}`);
    if (e instanceof Anthropic.APIError) {
      const why = providerDetail(e);
      const head = e.status === 429 ? `${PROVIDER} şu an çok yoğun (429).`
        : e.status === 503 || e.status === 529 ? `${PROVIDER} şu an ${MODEL} modelini çalıştıramıyor (${e.status}).`
        : `${PROVIDER} hata verdi (${e.status ?? 'bağlantı'}).`;
      throw new AiFail(e.status === 429 ? 429 : 502, why ? `${head} Servisin mesajı: “${why}”` : head);
    }
    throw new AiFail(500, `${PROVIDER}: beklenmeyen hata.`);
  }
  clearTimeout(timer);
  log({ stop: msg.stop_reason, usage: msg.usage ? { in: msg.usage.input_tokens, out: msg.usage.output_tokens } : null });
  if (msg.stop_reason === 'refusal') throw new AiFail(422, 'Bu metin otomatik olarak değerlendirilemedi. Öz-değerlendirmeyi kullanabilirsin.');
  if (msg.stop_reason === 'max_tokens') throw new AiFail(502, 'Değerlendirme yarıda kesildi.');
  const text = msg.content.filter(b => b.type === 'text').map(b => b.text).join('');
  const out = COMPAT ? extractJson(text) : (() => { try { return JSON.parse(text); } catch (e) { return null; } })();
  if (!out || !opts.validate(out)) throw new AiFail(502, `${PROVIDER} cevabı okunamadı.`);
  return { out, model: msg.model || MODEL, provider: PROVIDER };
}

/* Google Gemini API (generateContent, REST). JSON şeması responseJsonSchema ile zorlanır; cevap yine de extractJson'dan geçer. */
async function callGemini(opts, userMessage, budget) {
  const started = Date.now();
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), budget);
  const url = `${GEMINI_BASE}/v1beta/models/${encodeURIComponent(GEMINI_MODEL)}:generateContent`;
  const body = JSON.stringify({
    systemInstruction: { parts: [{ text: opts.system }] },
    contents: [{ role: 'user', parts: [{ text: userMessage }] }],
    generationConfig: { responseMimeType: 'application/json', responseJsonSchema: opts.schema, maxOutputTokens: 32768 }
  });
  const log = (extra) => console.log('[ai]', JSON.stringify({ provider: 'Gemini', model: GEMINI_MODEL, total_s: sec(Date.now() - started), ...extra }));
  let r, data = null;
  try {
    for (let attempt = 0; ; attempt++) {
      r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': GEMINI_KEY }, body, signal: ctrl.signal });
      data = await r.json().catch(() => null);
      /* Geçici yoğunlukta bir kez daha dene (süre yetiyorsa) */
      if ((r.status === 503 || r.status === 500) && attempt < 1 && Date.now() - started < budget - 30000) { await sleep(2000); continue; }
      break;
    }
  } catch (e) {
    clearTimeout(timer);
    log({ error: e?.name || 'Error', message: String(e?.message || e).slice(0, 300) });
    if (ctrl.signal.aborted) throw new AiFail(504, `Gemini ${Math.round(budget / 1000)} saniyede yanıt vermedi.`);
    throw new AiFail(502, `Gemini sunucusuna bağlanılamadı (${String(e?.cause?.code || e?.message || '').slice(0, 80)}).`);
  }
  clearTimeout(timer);
  const why = String(data?.error?.message || '').replace(/\s+/g, ' ').trim().slice(0, 200);
  const cand = data?.candidates?.[0];
  log({ status: r.status, finish: cand?.finishReason || null, usage: data?.usageMetadata ? { in: data.usageMetadata.promptTokenCount, out: data.usageMetadata.candidatesTokenCount, thinking: data.usageMetadata.thoughtsTokenCount } : null, ...(why ? { message: why } : {}) });
  if (!r.ok) {
    const tail = why ? ` Servisin mesajı: “${why}”` : '';
    if ((r.status === 400 && /api[ _]?key/i.test(why)) || r.status === 401) throw new AiFail(503, 'Gemini API anahtarı geçersiz (Vercel’deki GEMINI_API_KEY).');
    if (r.status === 403) throw new AiFail(503, `Gemini: erişim reddedildi.${tail}`);
    if (r.status === 404) throw new AiFail(503, `Gemini modeli bulunamadı: ${GEMINI_MODEL}. GEMINI_MODEL ayarını kontrol et.`);
    if (r.status === 429) throw new AiFail(429, `Gemini kullanım sınırı doldu ya da çok sık istek gönderildi.${tail}`);
    if (r.status === 503 || r.status === 500) throw new AiFail(502, `Gemini şu an yoğun (${r.status}).${tail}`);
    throw new AiFail(502, `Gemini hata verdi (${r.status}).${tail}`);
  }
  if (!cand) throw new AiFail(422, `Bu metin Gemini tarafından değerlendirilemedi${data?.promptFeedback?.blockReason ? ` (${data.promptFeedback.blockReason})` : ''}.`);
  if (cand.finishReason === 'MAX_TOKENS') throw new AiFail(502, 'Gemini değerlendirmesi yarıda kesildi.');
  const text = (cand.content?.parts || []).filter(p => !p.thought && typeof p.text === 'string').map(p => p.text).join('');
  const out = extractJson(text);
  if (!out || !opts.validate(out)) {
    if (cand.finishReason && cand.finishReason !== 'STOP') throw new AiFail(422, `Bu metin Gemini tarafından değerlendirilemedi (${cand.finishReason}).`);
    throw new AiFail(502, 'Gemini cevabı okunamadı.');
  }
  return { out, model: data.modelVersion || GEMINI_MODEL, provider: 'Gemini' };
}

/* Sağlayıcı sırası: varsayılan önce Anthropic/uyumlu (EVREN), sonra Gemini. AI_PRIMARY=gemini ile ters çevrilir. */
const providerChain = () => {
  const list = [];
  if (process.env.ANTHROPIC_API_KEY) list.push({ name: PROVIDER, call: callAnthropic });
  if (GEMINI_KEY) list.push({ name: 'Gemini', call: callGemini });
  return PRIMARY === 'gemini' ? list.reverse() : list;
};

/* ---------------- Ortak işleyici ----------------
   opts:
     parse(body)        → girdi nesnesi | { error } | null
     system             → sistem istemi
     schema             → çıktı JSON şeması
     schemaHint         → uyumluluk modunda şemanın altına eklenecek kısa açıklama
     buildMessage(input)→ kullanıcı mesajı
     validate(out)      → çıktı kullanılabilir mi
     normalize(out, input) → istemciye gidecek sonuç */
export async function runScoring(req, res, opts) {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return send(res, 405, { error: 'Yalnızca POST.' }); }
  const chain = providerChain();
  if (!chain.length) return send(res, 503, { error: 'AI puanlaması bu sitede henüz açılmadı (sunucuda ANTHROPIC_API_KEY ya da GEMINI_API_KEY tanımlı değil).' });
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
  try { input = opts.parse(readBody(req.body)); } catch (e) { input = null; }
  if (!input) return send(res, 400, { error: 'Geçersiz istek: puanlanacak içerik okunamadı.' });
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

  /* 4) Model çağrısı: sıradaki sağlayıcıyı dene, olmazsa bir sonrakine geç.
     Toplam süre TIMEOUT_MS ile sınırlı (Vercel 300 sn'de keser); yedek varsa ilk sağlayıcıya sürenin ~%55'i verilir. */
  const userMessage = opts.buildMessage(input);
  const deadline = Date.now() + TIMEOUT_MS;
  const fails = [];
  for (let i = 0; i < chain.length; i++) {
    const p = chain[i];
    const hasNext = i < chain.length - 1;
    const left = deadline - Date.now();
    if (left < 15000) break;
    const budget = hasNext ? Math.min(left, Math.round(TIMEOUT_MS * 0.55)) : left;
    try {
      const r = await p.call(opts, userMessage, budget, hasNext);
      return send(res, 200, { result: opts.normalize(r.out, input), model: r.model, provider: r.provider, fallback: i > 0 ? fails.map(f => f.name) : undefined, used, limit: DAILY_LIMIT });
    } catch (e) {
      const fail = e instanceof AiFail ? e : new AiFail(500, `${p.name}: beklenmeyen hata.`);
      if (!(e instanceof AiFail)) console.log('[ai]', JSON.stringify({ provider: p.name, error: String(e?.message || e).slice(0, 300) }));
      fails.push({ name: p.name, status: fail.status, message: fail.message });
    }
  }
  if (!fails.length) return send(res, 504, { error: 'AI puanlaması için süre kalmadı; tekrar dene.' });
  const last = fails[fails.length - 1];
  const message = fails.length === 1
    ? `${last.message} Birkaç dakika sonra tekrar dene.`
    : `${fails.map(f => (f.message.startsWith(f.name) ? f.message : `${f.name}: ${f.message}`)).join(' · ')} Birkaç dakika sonra tekrar dene.`;
  return send(res, last.status === 422 || last.status === 429 || last.status >= 500 ? last.status : 502, { error: message });
}
