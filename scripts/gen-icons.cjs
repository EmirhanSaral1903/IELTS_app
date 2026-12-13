/* src/ içindeki tırnaklı PascalCase ikon adlarını tarar ve yalnızca kullanılan
   lucide-react ikonlarını dışa aktaran src/lib/icons.js dosyasını üretir (paket boyutunu küçük tutar).
   Kullanım: node scripts/gen-icons.cjs */
const fs = require('fs');
const path = require('path');
const lucide = require('lucide-react');
const root = path.join(__dirname, '..', 'src');
const files = [];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach(e => {
  const p = path.join(d, e.name);
  if (e.isDirectory()) walk(p); else if (/\.(jsx?|tsx?)$/.test(e.name) && !p.endsWith(path.join('lib', 'icons.js'))) files.push(p);
});
walk(root);
const found = new Set(['Circle']);
const missing = new Set();
for (const f of files) {
  const src = fs.readFileSync(f, 'utf8');
  for (const m of src.matchAll(/(?:n=|icon:\s*|n:\s*|icon=)["']([A-Z][A-Za-z0-9]+)["']/g)) {
    if (lucide[m[1]]) found.add(m[1]); else missing.add(`${m[1]} (${path.relative(root, f)})`);
  }
  /* Dinamik kullanımlar (n={ok ? 'Check' : 'X'}) için: tırnaklı her PascalCase ad; "X", "XCircle" gibi
     büyük harfle devam eden adlar da dahil */
  for (const m of src.matchAll(/["']([A-Z][A-Za-z0-9]*)["']/g)) {
    if (lucide[m[1]] && typeof lucide[m[1]] === 'object') found.add(m[1]);
  }
}
const names = [...found].sort();
fs.writeFileSync(path.join(root, 'lib', 'icons.js'), `/* Otomatik üretildi: node scripts/gen-icons.cjs — yalnızca uygulamada kullanılan lucide ikonları */\nexport {\n  ${names.join(',\n  ')}\n} from 'lucide-react';\n`);
console.log(`${names.length} ikon yazıldı.`);
if (missing.size) console.log('lucide-react içinde bulunamayan ikonlar:\n  ' + [...missing].join('\n  '));
