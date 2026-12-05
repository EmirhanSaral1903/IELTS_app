/* =========================================================
   ARALIKLI TEKRAR (Leitner kutuları) + GÜNLÜK AKTİVİTE / SERİ
   Bu dosya core.jsx'i içe aktarmaz (core.jsx bunu kullanır; döngü olmasın).

   Kelime kartı alanları (vocab[] öğeleri):
     box      0 = hiç çalışılmadı, 1…6 = Leitner kutusu
     due      'YYYY-MM-DD' — kartın tekrar günü
     reviews  toplam tekrar sayısı, lapses: kaç kez unutuldu
     first    ilk tekrar günü (günlük yeni kart sınırı için), last: son tekrar günü
     st       kutudan türetilir: new | learning | mastered (yol haritası bunu kullanır)
   "Biliyorum" → bir üst kutu, aralık uzar (1, 3, 7, 14, 30, 60 gün).
   "Bilmiyorum" → kutu 1'e döner, yarın tekrar sorulur.

   activity[gün] = { sec: aktif çalışma saniyesi, cards: tekrar edilen kart sayısı }
   ========================================================= */

const pad = (n) => String(n).padStart(2, '0');
export const dayStr = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const today = () => dayStr(new Date());
export const plusDays = (n, from) => { const d = from ? new Date(from + 'T00:00:00') : new Date(); d.setDate(d.getDate() + n); return dayStr(d); };

export const INTERVALS = [0, 1, 3, 7, 14, 30, 60];
export const MASTER_BOX = 4;                    // 14+ gün aralık → "Ezberlendi"
export const statusOfBox = (box, reviews) => (box >= MASTER_BOX ? 'mastered' : box === 0 && !reviews ? 'new' : 'learning');

/* Eski kayıtlar (box alanı yok) durumuna göre bir kutuya yerleştirilir */
export const normalizeCard = (v) => {
  if (v.box != null && v.due) return v;
  const box = v.st === 'mastered' ? MASTER_BOX : v.st === 'learning' ? 1 : 0;
  return { ...v, box, due: v.due || (box === MASTER_BOX ? plusDays(7) : today()), reviews: v.reviews || 0, lapses: v.lapses || 0 };
};

/* Bir tekrarın sonucu: ok = "Biliyorum" */
export const reviewCard = (v0, ok) => {
  const v = normalizeCard(v0);
  const t = today();
  const box = ok ? Math.min((v.box || 0) + 1, INTERVALS.length - 1) : 1;
  const reviews = (v.reviews || 0) + 1;
  return { ...v, box, due: plusDays(ok ? INTERVALS[box] : 1), reviews, lapses: (v.lapses || 0) + (ok ? 0 : 1), first: v.first || (v.box === 0 ? t : v.last || v.added || t), last: t, st: statusOfBox(box, reviews) };
};

/* Listeden elle durum seçimi → uygun kutu */
export const setCardStatus = (v0, st) => {
  const v = normalizeCard(v0);
  if (st === 'new') return { ...v, st, box: 0, due: today() };
  if (st === 'learning') return { ...v, st, box: Math.min(Math.max(v.box, 1), MASTER_BOX - 1), due: today() };
  return { ...v, st, box: Math.max(v.box, MASTER_BOX), due: plusDays(INTERVALS[Math.max(v.box, MASTER_BOX)]) };
};

/* Kartın sonraki tekrarının ne zaman olacağını kısa metinle anlat */
export const nextLabel = (box) => { const d = INTERVALS[Math.min(box, INTERVALS.length - 1)]; return d <= 1 ? 'yarın' : `${d} gün sonra`; };

/* Bugünkü tekrar kuyruğu: zamanı gelmiş kartlar + günlük sınır kadar yeni kart */
export const reviewQueue = (vocab = [], newPerDay = 10) => {
  const t = today();
  const cards = vocab.map(normalizeCard);
  const due = cards.filter(v => v.box > 0 && v.due <= t).sort((a, b) => a.due.localeCompare(b.due) || a.box - b.box);
  const introducedToday = cards.filter(v => v.first === t).length;
  const fresh = cards.filter(v => v.box === 0).slice(0, Math.max(0, newPerDay - introducedToday));
  return { due, fresh, all: [...due, ...fresh], introducedToday };
};

/* ---------- aktivite / seri ---------- */
export const addActivity = (activity = {}, patch) => {
  const t = today();
  const cur = activity[t] || { sec: 0, cards: 0 };
  const next = { ...activity, [t]: { sec: cur.sec + (patch.sec || 0), cards: cur.cards + (patch.cards || 0) } };
  /* son 180 günü tut */
  const keys = Object.keys(next).sort();
  if (keys.length > 180) keys.slice(0, keys.length - 180).forEach(k => delete next[k]);
  return next;
};

/* Gün içinde yapılan işler (aktivite kaydı + mevcut kayıtlardan) */
export const dayStats = (data, day) => {
  const a = data.activity?.[day] || { sec: 0, cards: 0 };
  const sameDay = (ts) => ts && dayStr(new Date(ts)) === day;
  const grammar = (data.grammarRecent || []).filter(r => sameDay(r.ts)).length;
  const reading = (data.practiceLog || []).filter(p => p.kind === 'reading' && p.date === day).length;
  const writing = (data.writingExams || []).filter(e => e.date === day || sameDay(e.ts)).length;
  return { min: Math.round(a.sec / 60), sec: a.sec, cards: a.cards, grammar, reading, writing };
};

/* Bir gün "çalışılmış" sayılır: 5+ dk aktif süre ya da somut bir iş */
export const isActiveDay = (s) => s.sec >= 300 || s.cards >= 10 || s.grammar >= 10 || s.reading > 0 || s.writing > 0;

/* Seri: bugünden (bugün henüz çalışılmadıysa dünden) geriye ardışık aktif gün sayısı */
export const streakOf = (data) => {
  let n = 0;
  let d = today();
  if (!isActiveDay(dayStats(data, d))) d = plusDays(-1);
  while (n < 400 && isActiveDay(dayStats(data, d))) { n++; d = plusDays(-1, d); }
  return n;
};

/* Bu haftanın (Pazartesi başlangıçlı) günleri */
export const weekDays = () => {
  const now = new Date();
  const dow = (now.getDay() + 6) % 7; // Pzt = 0
  return Array.from({ length: 7 }, (_, i) => plusDays(i - dow));
};
