/* Zengin grammar katmanının yapısını doğrular: node scripts/validate-grammar.mjs */
import { LEVELS, RICH } from '../src/lib/grammar.js';
const errs = [];
const CTX = ['G', 'A', 'W1', 'W2', 'R'];
let n = 0;
for (const l of LEVELS) for (const t of l.topics) {
  n++;
  const e = (m) => errs.push(`${t.id}: ${m}`);
  if (!RICH[t.id]) { e('zengin kayıt yok'); continue; }
  if (typeof t.lg !== 'string' || t.lg.length < 120) e('lg kısa/eksik');
  if (!Array.isArray(t.wn) || t.wn.length < 2) e('wn eksik');
  if (!Array.isArray(t.f) || t.f.length < 3) e('f < 3');
  t.f?.forEach((r, i) => { if (!Array.isArray(r) || r.length !== 3 || r.some(c => typeof c !== 'string')) e(`f[${i}] 3 sütun değil`); });
  if (!Array.isArray(t.x) || t.x.length < 6) e('x < 6');
  t.x?.forEach((r, i) => { if (r.length !== 2 || !CTX.includes(r[0])) e(`x[${i}] bağlam hatalı`); });
  const ctxs = new Set((t.x || []).map(r => r[0]));
  if (!['W1', 'W2', 'R', 'A'].some(c => ctxs.has(c))) e('akademik/IELTS örneği yok');
  if (!Array.isArray(t.c) || !t.c.length) e('c eksik');
  t.c?.forEach((c, i) => { if (!c.t || !c.h?.length || !c.r?.length) e(`c[${i}] eksik alan`); c.r?.forEach((r, j) => { if (r.length !== c.h.length) e(`c[${i}].r[${j}] sütun sayısı ${r.length}≠${c.h.length}`); }); });
  if (!Array.isArray(t.mx) || !t.mx.length) e('mx eksik');
  t.mx?.forEach((r, i) => { if (r.length !== 3) e(`mx[${i}] 3 alan değil`); });
  if ((t.ex?.length || 0) + (t.x?.length || 0) < 8) e('toplam örnek < 8');
}
const extra = Object.keys(RICH).filter(id => !LEVELS.some(l => l.topics.some(t => t.id === id)));
extra.forEach(id => errs.push(`${id}: müfredatta olmayan zengin kayıt`));
console.log(`${n} konu kontrol edildi.`);
if (errs.length) { console.log(errs.join('\n')); process.exit(1); } else console.log('Tümü geçerli.');
