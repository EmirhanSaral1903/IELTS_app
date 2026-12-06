/* scripts/ai-check.mjs — Gemini API anahtarını ve modelleri bu bilgisayardan test eder.
   Anahtar GEMINI_API_KEY ortam değişkeninden okunur; yoksa gizli olarak sorulur (ekranda * görünür).
   Anahtar ekrana ya da dosyaya yazılmaz.

   Kullanım:
     npm run ai-check                      # varsayılan modeller
     npm run ai-check -- gemini-4-hydrogen # belirli modeller

   Çıktı: anahtarın erişebildiği modeller ve her model için kısa bir JSON isteğinin süreleri
   (yanıt başlığı, ilk metin, toplam) ile durum/hata mesajı. */
const BASE = (process.env.GEMINI_BASE_URL || 'https://generativelanguage.googleapis.com').replace(/\/+$/, '');
const DEFAULTS = ['gemini-3.5-flash-lite', 'gemini-3.5-flash', 'gemini-3.6-flash', 'gemini-3.7-flash', 'gemini-3.8-flash', 'gemini-flash-latest'];
const TIMEOUT_MS = 90000;

/* Anahtarı gizli sor: yazılan/yapıştırılan karakterler yerine * gösterilir */
const askHidden = (question) => new Promise((resolve) => {
  const stdin = process.stdin;
  if (!stdin.isTTY) { console.error('Anahtar sorulamadı (etkileşimli terminal değil). GEMINI_API_KEY ortam değişkenini kullan.'); process.exit(1); }
  process.stdout.write(question);
  let value = '';
  stdin.setRawMode(true);
  stdin.resume();
  stdin.setEncoding('utf8');
  const onData = (chunk) => {
    for (const ch of chunk) {
      if (ch === '\r' || ch === '\n') {
        stdin.setRawMode(false); stdin.pause(); stdin.removeListener('data', onData);
        process.stdout.write('\n');
        return resolve(value.trim());
      }
      if (ch === '\u0003') { process.stdout.write('\n'); process.exit(130); }
      if (ch === '\u0008' || ch === '\u007f') { if (value) { value = value.slice(0, -1); process.stdout.write('\b \b'); } continue; }
      if (ch >= ' ') { value += ch; process.stdout.write('*'); }
    }
  };
  stdin.on('data', onData);
});

const KEY = process.env.GEMINI_API_KEY || await askHidden('Gemini API anahtarını yapıştır (sağ tık ya da Ctrl+V) ve Enter’a bas: ');
if (!KEY) {
  console.error('Anahtar girilmedi.');
  process.exit(1);
}

const s = (ms) => (ms == null ? '—' : `${(ms / 1000).toFixed(1)} sn`);
const short = (x) => String(x || '').replace(/\s+/g, ' ').trim().slice(0, 160);

/* 1) Erişilebilen modeller */
const listModels = async () => {
  try {
    const r = await fetch(`${BASE}/v1beta/models?pageSize=200`, { headers: { 'x-goog-api-key': KEY } });
    const data = await r.json().catch(() => null);
    if (!r.ok) {
      console.log(`Model listesi alınamadı (${r.status}): ${short(data?.error?.message)}`);
      return;
    }
    const names = (data?.models || [])
      .filter(m => (m.supportedGenerationMethods || []).includes('generateContent'))
      .map(m => m.name.replace(/^models\//, ''))
      .filter(n => /gemini/i.test(n));
    console.log(`Anahtarın erişebildiği Gemini metin modelleri (${names.length}):`);
    console.log('  ' + (names.join(', ') || '(yok)'));
  } catch (e) {
    console.log(`Model listesi alınamadı: ${short(e?.cause?.code || e?.message)}`);
  }
};

/* 2) Kısa bir JSON isteği: süreleri ölç */
const probe = async (model) => {
  const started = Date.now();
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  const res = { model, status: null, headers: null, first: null, total: null, note: '' };
  const send = (thinking) => fetch(`${BASE}/v1beta/models/${encodeURIComponent(model)}:streamGenerateContent?alt=sse`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': KEY },
    signal: ctrl.signal,
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: 'Give an IELTS band (0-9) for this sentence and a one-line reason: "Many people is agree that technology help students."' }] }],
      generationConfig: {
        responseMimeType: 'application/json',
        responseJsonSchema: { type: 'object', properties: { band: { type: 'integer' }, reason: { type: 'string' } }, required: ['band', 'reason'] },
        maxOutputTokens: 1024,
        ...(thinking ? { thinkingConfig: { thinkingLevel: 'low' } } : {})
      }
    })
  });
  try {
    let r = await send(true);
    if (r.status === 400) {
      const body = await r.json().catch(() => null);
      if (/think/i.test(body?.error?.message || '')) { res.note = 'düşünme ayarı desteklenmiyor; ayarsız denendi. '; r = await send(false); }
      else { res.status = 400; res.headers = Date.now() - started; res.note += short(body?.error?.message); return res; }
    }
    res.status = r.status;
    res.headers = Date.now() - started;
    if (!r.ok) {
      const body = await r.json().catch(() => null);
      res.note += short(body?.error?.message);
      return res;
    }
    const reader = r.body.getReader();
    const dec = new TextDecoder();
    let buf = '', text = '', chunks = 0, finish = null, usage = null, bad = 0;
    const handle = (line) => {
      if (!line.startsWith('data:')) return;
      try {
        const obj = JSON.parse(line.slice(5).trim());
        chunks++;
        if (obj.error) { res.note += `akış hatası: ${short(obj.error.message)} `; return; }
        const cand = obj.candidates?.[0];
        for (const p of cand?.content?.parts || []) {
          if (p.thought || typeof p.text !== 'string') continue;
          if (res.first == null) res.first = Date.now() - started;
          text += p.text;
        }
        if (cand?.finishReason) finish = cand.finishReason;
        if (obj.usageMetadata) usage = obj.usageMetadata;
      } catch (e) { bad++; }
    };
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      let i;
      while ((i = buf.indexOf('\n')) >= 0) {
        const line = buf.slice(0, i).trim();
        buf = buf.slice(i + 1);
        handle(line);
      }
    }
    handle(buf.trim());
    res.total = Date.now() - started;
    let valid = false;
    try { valid = typeof JSON.parse(text).band === 'number'; } catch (e) { /* geçersiz */ }
    const tok = usage ? ` · token: giriş ${usage.promptTokenCount ?? '—'}, çıkış ${usage.candidatesTokenCount ?? '—'}, düşünme ${usage.thoughtsTokenCount ?? 0}` : '';
    res.note += `bitiş: ${finish || '—'} · parça: ${chunks}${bad ? ` (okunamayan ${bad})` : ''} · JSON: ${valid ? 'geçerli' : 'GEÇERSİZ'}${tok}\n  cevap: ${short(text)}`;
  } catch (e) {
    res.total = Date.now() - started;
    res.note += ctrl.signal.aborted ? `${TIMEOUT_MS / 1000} sn içinde bitmedi (zaman aşımı)` : `bağlantı hatası: ${short(e?.cause?.code || e?.message)}`;
  } finally {
    clearTimeout(timer);
  }
  return res;
};

await listModels();
const models = process.argv.slice(2).length ? process.argv.slice(2) : DEFAULTS;
console.log('\nModel testleri (her biri en fazla 90 sn):');
for (const m of models) {
  const r = await probe(m);
  console.log(`\n• ${r.model}`);
  console.log(`  durum: ${r.status ?? '—'} · yanıt başlığı: ${s(r.headers)} · ilk metin: ${s(r.first)} · toplam: ${s(r.total)}`);
  if (r.note) console.log(`  ${r.note}`);
}
console.log('\nBu çıktıyı kopyalayıp gönderebilirsin; anahtar içinde yer almaz.');
