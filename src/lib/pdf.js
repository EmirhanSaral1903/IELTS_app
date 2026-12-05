/* =========================================================
   PDF KİTAPLIĞI: IndexedDB depolama + pdf.js yükleme + metin çıkarma
   PDF dosyaları localStorage'a sığmadığı için tarayıcının IndexedDB
   alanında tutulur (veritabanı "ielts-desk-files", depo "pdfs").
   Kayıt: { id, name, size, pages, hasText, added, lastPage, blob }
   Hiçbir dosya sunucuya gönderilmez; JSON yedeğine de dahil değildir.
   ========================================================= */

const DB_NAME = 'ielts-desk-files';
const STORE = 'pdfs';
const DB_VERSION = 1;

let dbPromise = null;
const openDb = () => {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) { reject(new Error('Bu tarayıcı IndexedDB desteklemiyor')); return; }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: 'id' });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => { dbPromise = null; reject(req.error); };
  });
  return dbPromise;
};

const tx = async (mode, fn) => {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const t = db.transaction(STORE, mode);
    const store = t.objectStore(STORE);
    let result;
    const req = fn(store);
    if (req) req.onsuccess = () => { result = req.result; };
    t.oncomplete = () => resolve(result);
    t.onerror = () => reject(t.error);
    t.onabort = () => reject(t.error || new Error('İşlem iptal edildi'));
  });
};

/* Kitap listesi (blob olmadan, en son eklenen başta) */
export const listBooks = async () => {
  const all = (await tx('readonly', s => s.getAll())) || [];
  return all.map(({ blob, ...meta }) => meta).sort((a, b) => b.added - a.added);
};
export const getBook = (id) => tx('readonly', s => s.get(id));
export const putBook = (rec) => tx('readwrite', s => s.put(rec));
export const deleteBook = (id) => tx('readwrite', s => s.delete(id));
export const patchBook = async (id, patch) => {
  const rec = await getBook(id);
  if (!rec) return;
  await putBook({ ...rec, ...patch });
};

/* Depolama kullanımı (tarayıcı destekliyorsa) */
export const storageInfo = async () => {
  try {
    if (!navigator.storage?.estimate) return null;
    const { usage = 0, quota = 0 } = await navigator.storage.estimate();
    const persisted = navigator.storage.persisted ? await navigator.storage.persisted() : false;
    return { usage, quota, persisted };
  } catch (e) { return null; }
};
export const requestPersist = async () => {
  try { return navigator.storage?.persist ? await navigator.storage.persist() : false; } catch (e) { return false; }
};

export const fmtBytes = (n) => {
  if (!n && n !== 0) return '—';
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(0)} KB`;
  if (n < 1024 * 1024 * 1024) return `${(n / 1024 / 1024).toFixed(1)} MB`;
  return `${(n / 1024 / 1024 / 1024).toFixed(2)} GB`;
};

/* pdf.js yalnızca PDF bölümü açıldığında yüklenir (ayrı parça) */
let pdfjsPromise = null;
export const loadPdfjs = () => {
  if (!pdfjsPromise) {
    pdfjsPromise = Promise.all([
      import('pdfjs-dist'),
      import('pdfjs-dist/build/pdf.worker.min.mjs?url')
    ]).then(([pdfjs, worker]) => {
      pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
      return pdfjs;
    }).catch(err => { pdfjsPromise = null; throw err; });
  }
  return pdfjsPromise;
};

/* Blob → pdf.js belgesi */
export const openPdf = async (blob) => {
  const pdfjs = await loadPdfjs();
  const buf = await blob.arrayBuffer();
  return pdfjs.getDocument({ data: new Uint8Array(buf), isEvalSupported: false }).promise;
};

/* Bir sayfanın metnini satır ve paragraf yapısını koruyarak çıkarır.
   pdf.js metni parçalar halinde verir; y konumundaki sıçramalardan satır,
   normalden büyük boşluklardan paragraf sonu çıkarılır. */
export const pageText = async (doc, pageNo) => {
  const page = await doc.getPage(pageNo);
  const content = await page.getTextContent();
  const lines = [];
  let cur = null;
  for (const it of content.items) {
    if (typeof it.str !== 'string') continue;
    const y = it.transform[5];
    const h = Math.abs(it.height || it.transform[3] || 10);
    if (!cur || Math.abs(y - cur.y) > Math.max(2, h * 0.5)) {
      cur = { y, h, text: '' };
      lines.push(cur);
    }
    cur.text += it.str;
    if (it.hasEOL) cur = null;
  }
  const clean = lines.map(l => ({ ...l, text: l.text.replace(/\s+/g, ' ').trim() })).filter(l => l.text);
  if (!clean.length) return '';
  const gaps = [];
  for (let i = 1; i < clean.length; i++) gaps.push(Math.abs(clean[i - 1].y - clean[i].y));
  const sorted = [...gaps].sort((a, b) => a - b);
  const typical = sorted.length ? sorted[Math.floor(sorted.length / 2)] : 12;
  let out = clean[0].text;
  for (let i = 1; i < clean.length; i++) {
    const gap = gaps[i - 1];
    const prev = clean[i - 1].text;
    const paraBreak = gap > typical * 1.45 || (/[.!?:"”]$/.test(prev) && prev.length < 45);
    out += paraBreak ? '\n\n' : '\n';
    out += clean[i].text;
  }
  page.cleanup();
  return out;
};

/* Satır sonlarını birleştirir, kelime bölmelerini (envi-\nronment) onarır,
   paragraf aralarını korur. */
export const tidyText = (raw) => raw
  .replace(/\r/g, '')
  .replace(/([A-Za-zÀ-ÿ])-\n(?=[a-zà-ÿ])/g, '$1')
  .split(/\n{2,}/)
  .map(p => p.replace(/\n/g, ' ').replace(/\s{2,}/g, ' ').trim())
  .filter(Boolean)
  .join('\n\n');

/* Sayfa aralığının metni */
export const rangeText = async (doc, from, to, onProgress) => {
  const parts = [];
  for (let p = from; p <= to; p++) {
    parts.push(await pageText(doc, p));
    if (onProgress) onProgress(p - from + 1, to - from + 1);
  }
  return tidyText(parts.filter(Boolean).join('\n\n'));
};

/* İlk sayfalarda seçilebilir metin var mı? (taranmış PDF tespiti) */
export const detectText = async (doc) => {
  const n = Math.min(doc.numPages, 5);
  for (let p = 1; p <= n; p++) {
    const t = await pageText(doc, p);
    if (t.replace(/\s/g, '').length > 40) return true;
  }
  return false;
};

/* Seçilen kelimenin geçtiği cümleyi bulur (kelime defteri örneği için) */
export const sentenceAround = (text, word) => {
  if (!word) return '';
  const i = text.toLowerCase().indexOf(word.toLowerCase());
  if (i < 0) return '';
  const before = text.slice(0, i);
  const startIdx = Math.max(before.lastIndexOf('. '), before.lastIndexOf('? '), before.lastIndexOf('! '), before.lastIndexOf('\n'));
  const after = text.slice(i);
  const m = after.search(/[.!?](\s|$)/);
  const end = m < 0 ? text.length : i + m + 1;
  const s = text.slice(startIdx < 0 ? 0 : startIdx + 1, end).replace(/\s+/g, ' ').trim();
  return s.length > 300 ? s.slice(0, 300) + '…' : s;
};

/* Çıkarılan metinden reading testi ürettirmek için LLM istemi */
export const readingPromptFor = ({ text, title, schema }) => `Sen deneyimli bir IELTS Academic sınav hazırlayıcısısın. Aşağıdaki METİN bir kitaptan alınmıştır. Bu metni pasaj olarak kullanarak IELTS Academic Reading formatında bir test hazırla ve aşağıdaki JSON şemasına BİREBİR uyan tek bir "reading" öğesi döndür. Yalnızca geçerli JSON döndür (açıklama, markdown veya kod bloğu yok).

ŞEMA:
${schema}

KURALLAR:
- "type": "reading", "id": küçük harfli ve tireli benzersiz bir değer (ör. "pdf-${slug(title)}"), "title": "${title.replace(/"/g, "'")}".
- "content": METNİ olduğu gibi kullan; yalnızca bariz PDF hatalarını (bozuk satır sonları, sayfa numaraları, üst bilgi tekrarları) temizle. Paragrafları A, B, C… diye başlat ve aralarına \\n\\n koy. Metin çok uzunsa en uygun 650–900 kelimelik bütünlüklü bölümü seç.
- Metnin zorluğuna uygun "level" ver (A2, B1, B2, C1 veya C2) ve "minutes" alanına önerilen süreyi yaz (genelde 20).
- 13 soru üret: 5 tfng veya ynng, 3 mcq (4 seçenek), 3 gap, 2 match (options: paragraf harfleri). Bütün cevaplar yalnızca metne dayanmalı.
- tfng cevapları: "TRUE" | "FALSE" | "NOT GIVEN"; ynng cevapları: "YES" | "NO" | "NOT GIVEN"; mcq cevapları seçenek harfidir ("A"–"D"); match cevapları seçenek değerinin kendisidir.
- gap cevaplarında kabul edilebilir alternatifleri "|" ile ayır.
- Her soru için "explanations" alanında Türkçe, metinden alıntılı kısa bir açıklama ver.

METİN:
"""
${text}
"""`;

export const slug = (s) => String(s || 'kitap')
  .toLowerCase()
  .replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'kitap';
