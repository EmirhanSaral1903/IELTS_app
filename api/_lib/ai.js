/* api/_lib/ai.js — AI puanlama fonksiyonlarının (score-writing, score-speaking) ortak kısmı.
   "_" ile başlayan klasör Vercel'de ayrı bir adres (fonksiyon) olmaz; yalnızca içe aktarılır.

   Akış (runScoring): yöntem/ayar kontrolü → Supabase oturumu → izinli e-posta → istek gövdesi →
   günlük kota (bump_ai_usage) → model çağrısı → JSON çıktısı → normalize → cevap.

   Sağlayıcı:
   · Varsayılan Anthropic API'si (Claude Opus 5.5): JSON şema zorlaması, uyarlanabilir düşünme, sunucu tarafı yedek model.
   · ANTHROPIC_BASE_URL Anthropic dışı bir adrese ayarlanırsa (ör. EVREN) "uyumluluk modu": aynı Messages API biçimi,
     AI_MODEL (varsayılan glm-5.3); Anthropic'e özel alanlar gönderilmez, JSON biçimi talimatla istenip yanıttan ayıklanır.

   Ortam değişkenleri: ANTHROPIC_API_KEY (zorunlu), ANTHROPIC_BASE_URL, AI_MODEL, VITE_SUPABASE_URL,
   VITE_SUPABASE_ANON_KEY, AI_DAILY_LIMIT (varsayılan 10, Writing ve Speaking toplamı), AI_ALLOWED_EMAILS,
   AI_EFFORT (low | medium | high; yalnızca Anthropic), AI_TIMEOUT_SECONDS (varsayılan 240; Vercel'in 300 sn sınırından önce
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
const TIMEOUT_MS = Math.min(280, Math.max(30, Number(process.env.AI_TIMEOUT_SECONDS) || 240)) * 1000;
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

  /* 4) Model çağrısı. ANTHROPIC_API_KEY ve (varsa) ANTHROPIC_BASE_URL ortamdan okunur. Uyumlu sağlayıcılar (ör. EVREN)
     anahtarı X-API-Key başlığında da bekleyebildiği için uyumluluk modunda bu başlık ayrıca eklenir. */
  const client = new Anthropic({
    ...(COMPAT ? { defaultHeaders: { 'X-API-Key': process.env.ANTHROPIC_API_KEY } } : {}),
    timeout: TIMEOUT_MS,
    maxRetries: 2
  });
  const userMessage = opts.buildMessage(input);
  /* Süre sınırı: bağlantı kurulamazsa ya da model çok yavaşsa Vercel fonksiyonu sessizce kesmeden önce durdur */
  const started = Date.now();
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  const t = { connect: null, first: null, chars: 0 };
  const sec = (ms) => (ms == null ? null : Math.round(ms / 100) / 10);
  const log = (extra) => console.log('[ai]', JSON.stringify({ provider: PROVIDER, model: MODEL, connect_s: sec(t.connect), first_token_s: sec(t.first), total_s: sec(Date.now() - started), chars: t.chars, ...extra }));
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
    const msg = await stream.finalMessage();
    clearTimeout(timer);
    log({ stop: msg.stop_reason, usage: msg.usage ? { in: msg.usage.input_tokens, out: msg.usage.output_tokens } : null });
    if (msg.stop_reason === 'refusal') return send(res, 422, { error: 'Bu metin otomatik olarak değerlendirilemedi. Öz-değerlendirmeyi kullanabilirsin.' });
    if (msg.stop_reason === 'max_tokens') return send(res, 502, { error: 'Değerlendirme yarıda kesildi; tekrar dene.' });
    const text = msg.content.filter(b => b.type === 'text').map(b => b.text).join('');
    const out = COMPAT ? extractJson(text) : (() => { try { return JSON.parse(text); } catch (e) { return null; } })();
    if (!out || !opts.validate(out)) return send(res, 502, { error: 'Değerlendirme okunamadı; tekrar dene.' });
    return send(res, 200, { result: opts.normalize(out, input), model: msg.model || MODEL, provider: PROVIDER, used, limit: DAILY_LIMIT });
  } catch (e) {
    clearTimeout(timer);
    log({ error: e?.constructor?.name || 'Error', status: e?.status ?? null, message: String(e?.message || e).slice(0, 300) });
    if (e instanceof Anthropic.APIUserAbortError || e instanceof Anthropic.APIConnectionTimeoutError || ctrl.signal.aborted) {
      const s = Math.round(TIMEOUT_MS / 1000);
      if (t.connect == null) return send(res, 504, { error: `${PROVIDER} ${s} saniyede yanıt vermedi (bağlantı kurulamadı). Servis kapalı olabilir ya da yurt dışından (Vercel sunucusundan) erişime kapalı olabilir.` });
      if (t.first == null) return send(res, 504, { error: `${PROVIDER} bağlandı ama ${s} saniyede yazmaya başlamadı. Servis yoğun olabilir; biraz sonra tekrar dene.` });
      return send(res, 504, { error: `Model (${MODEL}) çok yavaş yanıt verdi; ${s} saniyede bitiremedi. Biraz sonra tekrar dene ya da daha hızlı bir model seç (AI_MODEL).` });
    }
    if (e instanceof Anthropic.APIConnectionError) return send(res, 502, { error: `${PROVIDER} sunucusuna bağlanılamadı (${String(e.cause?.code || e.message || '').slice(0, 80)}).` });
    if (e instanceof Anthropic.AuthenticationError) return send(res, 503, { error: `Sunucudaki API anahtarı geçersiz (${PROVIDER}).` });
    if (e instanceof Anthropic.PermissionDeniedError) return send(res, 503, { error: COMPAT ? `${PROVIDER}: erişim reddedildi. Kullanım şartlarını onayladığından ve anahtarın bu modele (${MODEL}) izinli olduğundan emin ol.` : 'Anthropic hesabında bu modele erişim yok.' });
    if (e instanceof Anthropic.NotFoundError) return send(res, 503, { error: `Model bulunamadı: ${MODEL}. AI_MODEL ayarını kontrol et.` });
    if (e instanceof Anthropic.RateLimitError) return send(res, 429, { error: 'AI servisi şu an yoğun; bir dakika sonra tekrar dene.' });
    if (e instanceof Anthropic.BadRequestError) return send(res, 502, { error: `AI isteği reddedildi: ${e.message}` });
    if (e instanceof Anthropic.APIError) {
      const why = providerDetail(e);
      const head = e.status === 503 || e.status === 529
        ? (COMPAT ? `${PROVIDER} şu an ${MODEL} modelini çalıştıramıyor (${e.status}); birkaç dakika sonra tekrar dene ya da AI_MODEL ile başka bir model seç.` : 'AI servisi şu an dolu; birkaç dakika sonra tekrar dene.')
        : `AI servisi hata verdi (${e.status ?? 'bağlantı'}). Tekrar dene.`;
      return send(res, 502, { error: why ? `${head} Servisin mesajı: “${why}”` : head });
    }
    return send(res, 500, { error: 'Beklenmeyen bir hata oluştu.' });
  }
}
