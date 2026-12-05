/* Reading ve Writing bankalarını doğrular: node scripts/validate-content.mjs
   - Her seviyede 20 reading ve 20 writing (10 Task 1 + 10 Task 2)
   - Benzersiz id'ler, geçerli cevaplar, paragraf harfleri, boşluk cevaplarının kelime sınırı
   - Grafik verilerinin tutarlılığı */
import { ALL_READING, READING_LEVELS } from '../src/data/reading/index.js';
import { TASK1, TASK2, WRITING_LEVELS } from '../src/data/writing.js';
import { paragraphLetters, wordsIn } from '../src/data/reading/build.js';

const errs = [];
const warn = [];
const err = (m) => errs.push(m);

/* ---------- READING ---------- */
const ids = new Set();
/* sayılar (rakam ya da yazıyla) IELTS kuralında "AND/OR A NUMBER" kapsamında sayılmaz */
const NUM_WORDS = new Set('one two three four five six seven eight nine ten eleven twelve twenty thirty forty fifty hundred thousand million'.split(' '));
const GAP_MAX = { A1: 1, A2: 1, B1: 2, B2: 2, C1: 2, C2: 3 };
const WORDS = { A1: [80, 180], A2: [130, 260], B1: [180, 380], B2: [280, 520], C1: [360, 700], C2: [440, 820] };
const perLevel = Object.fromEntries(READING_LEVELS.map(l => [l, 0]));
for (const s of ALL_READING) {
  const e = (m) => err(`reading ${s.id}: ${m}`);
  if (ids.has(s.id)) e('tekrarlanan id'); ids.add(s.id);
  if (!READING_LEVELS.includes(s.lv)) { e('lv eksik'); continue; }
  perLevel[s.lv]++;
  const w = wordsIn(s.content);
  const [lo, hi] = WORDS[s.lv];
  if (w < lo || w > hi) warn.push(`reading ${s.id}: ${w} kelime (${s.lv} için ${lo}–${hi} önerilir)`);
  const letters = paragraphLetters(s.content);
  if (!s.questions?.length) e('soru yok');
  const seen = new Set();
  s.questions.forEach(q => {
    const a = s.answerKey[q.id];
    if (a == null || a === '') e(`${q.id} cevap yok`);
    if (!s.explanations?.[q.id]) e(`${q.id} açıklama yok`);
    if (!q.prompt) e(`${q.id} soru metni yok`);
    if (q.type === 'tfng' && !['TRUE', 'FALSE', 'NOT GIVEN'].includes(a)) e(`${q.id} tfng cevabı geçersiz: ${a}`);
    if (q.type === 'ynng' && !['YES', 'NO', 'NOT GIVEN'].includes(a)) e(`${q.id} ynng cevabı geçersiz: ${a}`);
    if (q.type === 'mcq') {
      const idx = 'ABCDEFG'.indexOf(a);
      if (idx < 0 || idx >= q.options.length) e(`${q.id} mcq cevabı seçeneklerin dışında: ${a}`);
      if (new Set(q.options).size !== q.options.length) e(`${q.id} tekrarlanan seçenek`);
    }
    if (q.type === 'match') {
      if (!letters.length) e(`${q.id} paragraf sorusu var ama metinde A. B. … paragrafı yok`);
      if (!letters.includes(a)) e(`${q.id} paragraf cevabı metinde yok: ${a}`);
    }
    if (q.type === 'gap') {
      if (!q.prompt.includes('______')) e(`${q.id} boşluk işareti (______) yok`);
      String(a).split('|').forEach(alt => {
        const n = alt.trim().split(/\s+/).filter(x => !/^\d[\d,.%-]*$/.test(x) && !NUM_WORDS.has(x.toLowerCase())).length;
        if (n > GAP_MAX[s.lv]) e(`${q.id} boşluk cevabı "${alt}" ${GAP_MAX[s.lv]} kelime sınırını aşıyor`);
      });
    }
    const key = q.prompt.trim().toLowerCase();
    if (seen.has(key)) e(`${q.id} aynı soru tekrar ediyor`); seen.add(key);
  });
  /* T/F/NG dengesi: hepsi aynı cevapsa uyar */
  const tf = s.questions.filter(q => q.type === 'tfng' || q.type === 'ynng').map(q => s.answerKey[q.id]);
  if (tf.length >= 3 && new Set(tf).size === 1) warn.push(`reading ${s.id}: tüm T/F/NG cevapları aynı (${tf[0]})`);
}
READING_LEVELS.forEach(l => { if (perLevel[l] !== 20) err(`reading ${l}: ${perLevel[l]} metin var, 20 olmalı`); });

/* ---------- WRITING ---------- */
const wids = new Set();
const t1Per = Object.fromEntries(WRITING_LEVELS.map(l => [l, 0]));
const t2Per = Object.fromEntries(WRITING_LEVELS.map(l => [l, 0]));
for (const t of TASK1) {
  const e = (m) => err(`task1 ${t.id}: ${m}`);
  if (wids.has(t.id)) e('tekrarlanan id'); wids.add(t.id);
  if (!WRITING_LEVELS.includes(t.level)) { e('level eksik'); continue; }
  t1Per[t.level]++;
  const c = t.chart;
  if (!c || !c.type) { e('chart yok'); continue; }
  if (!t.prompt || !t.title || !t.kind) e('prompt/title/kind eksik');
  if (c.type === 'line') {
    c.series.forEach(s => { if (s.values.length !== c.x.length) e(`"${s.name}" ${s.values.length} değer, x ${c.x.length}`); if (Math.max(...s.values) > c.yMax) e(`"${s.name}" yMax (${c.yMax}) aşılıyor`); });
    if (c.series.length > 6) e('6\'dan fazla seri');
  } else if (c.type === 'bar') {
    c.series.forEach(s => { if (s.values.length !== c.categories.length) e(`"${s.name}" ${s.values.length} değer, kategori ${c.categories.length}`); if (Math.max(...s.values) > c.yMax) e(`"${s.name}" yMax (${c.yMax}) aşılıyor`); });
    if (c.series.length > 6) e('6\'dan fazla seri');
  } else if (c.type === 'pie') {
    c.pies.forEach(p => { const sum = p.slices.reduce((a, [, v]) => a + v, 0); if (Math.abs(sum - 100) > 0.5) e(`pasta "${p.label}" toplamı ${sum}`); if (p.slices.length > 6) e(`pasta "${p.label}" 6'dan fazla dilim`); });
    const names = c.pies.map(p => p.slices.map(s => s[0]).join('|'));
    if (new Set(names).size !== 1) e('pastaların dilim adları/sırası aynı değil');
  } else if (c.type === 'table') {
    c.rows.forEach((r, i) => { if (r.length !== c.head.length) e(`tablo satırı ${i + 1}: ${r.length} sütun, başlık ${c.head.length}`); });
  } else if (c.type === 'process') {
    if (!c.steps || c.steps.length < 4) e('süreç adımları < 4');
  } else e(`bilinmeyen grafik tipi ${c.type}`);
}
for (const t of TASK2) {
  const e = (m) => err(`task2 ${t.id}: ${m}`);
  if (wids.has(t.id)) e('tekrarlanan id'); wids.add(t.id);
  if (!WRITING_LEVELS.includes(t.level)) { e('level eksik'); continue; }
  t2Per[t.level]++;
  if (!t.prompt || !t.title || !t.kind) e('prompt/title/kind eksik');
}
WRITING_LEVELS.forEach(l => {
  if (t1Per[l] !== 10) err(`task1 ${l}: ${t1Per[l]} soru var, 10 olmalı`);
  if (t2Per[l] !== 10) err(`task2 ${l}: ${t2Per[l]} soru var, 10 olmalı`);
});

console.log(`Reading: ${ALL_READING.length} metin · ${READING_LEVELS.map(l => `${l} ${perLevel[l]}`).join(', ')}`);
console.log(`Writing: Task 1 ${TASK1.length}, Task 2 ${TASK2.length} · ${WRITING_LEVELS.map(l => `${l} ${t1Per[l]}+${t2Per[l]}`).join(', ')}`);
if (warn.length) console.log('\nUyarılar:\n  ' + warn.join('\n  '));
if (errs.length) { console.log('\nHatalar:\n  ' + errs.join('\n  ')); process.exit(1); }
console.log('\nTümü geçerli.');
