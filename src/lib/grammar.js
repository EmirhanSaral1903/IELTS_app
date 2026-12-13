/* =========================================================
   CEFR GRAMMAR: veri modeli, soru havuzu ve istatistik hesapları
   Kalıcı veri (localStorage içindeki uygulama verisinde):
     data.completed[topicId]      → konu tamamlandı mı
     data.grammarStats[qid]       → { a: deneme, c: doğru, l: son cevap doğru mu, la: son cevap, ts }
     data.grammarSessions[]       → { id, ts, levels, topics, mode, total, correct }
     data.grammarRecent[]         → { q: qid, ok, ts }  (son 300 cevap; günlük aktivite için)
   ========================================================= */
import { A1 } from '../data/grammar/a1.js';
import { A2 } from '../data/grammar/a2.js';
import { B1 } from '../data/grammar/b1.js';
import { B2 } from '../data/grammar/b2.js';
import { C1 } from '../data/grammar/c1.js';
import { C2 } from '../data/grammar/c2.js';
import { RICH_A1 } from '../data/grammar/rich/a1.js';
import { RICH_A2 } from '../data/grammar/rich/a2.js';
import { RICH_B1 } from '../data/grammar/rich/b1.js';
import { RICH_B2 } from '../data/grammar/rich/b2.js';
import { RICH_C1 } from '../data/grammar/rich/c1.js';
import { RICH_C2 } from '../data/grammar/rich/c2.js';
import { WHY } from '../data/grammar/why/index.js';
import { addMistake } from './srs.js';

/* Zengin anlatım katmanı (lg, wn, f, x, c, mx) konu id'sine göre temel konuya eklenir */
export const RICH = { ...RICH_A1, ...RICH_A2, ...RICH_B1, ...RICH_B2, ...RICH_C1, ...RICH_C2 };
const enrich = (level) => ({ ...level, topics: level.topics.map(t => ({ ...t, ...(RICH[t.id] || {}) })) });

export const LEVELS = [A1, A2, B1, B2, C1, C2].map(enrich);
export const LEVEL_IDS = LEVELS.map(l => l.id);

/* Konu ve soru dizinleri */
export const GRAMMAR_TOPICS = LEVELS.flatMap(l => l.topics.map(t => ({ ...t, level: l.id })));
export const TOPIC_BY_ID = Object.fromEntries(GRAMMAR_TOPICS.map(t => [t.id, t]));

const normalizeQuestion = (topic, raw, i) => {
  const base = { id: `${topic.id}#${i}`, topicId: topic.id, topicTitle: topic.t, level: topic.level };
  if (Array.isArray(raw[1])) return { ...base, type: 'mcq', prompt: raw[0], options: raw[1], answer: raw[2], explanation: WHY[base.id] || raw[3] || '' };
  return { ...base, type: 'gap', prompt: raw[0], answer: String(raw[1]), explanation: WHY[base.id] || raw[2] || '' };
};
export const GRAMMAR_QUESTIONS = GRAMMAR_TOPICS.flatMap(t => (t.qs || []).map((q, i) => normalizeQuestion(t, q, i)));
export const QUESTION_BY_ID = Object.fromEntries(GRAMMAR_QUESTIONS.map(q => [q.id, q]));
export const questionsOfTopic = (topicId) => GRAMMAR_QUESTIONS.filter(q => q.topicId === topicId);

/* Cevap kontrolü */
const normAns = (s) => String(s ?? '').trim().toLowerCase().replace(/[’‘`´]/g, "'").replace(/\s+/g, ' ').replace(/[.!?]+$/, '');
export const correctText = (q) => q.type === 'mcq' ? q.options[q.answer] : q.answer.split('|')[0];
export const checkAnswer = (q, given) => {
  if (q.type === 'mcq') return Number(given) === q.answer;
  const g = normAns(given);
  if (!g) return false;
  return q.answer.split('|').some(a => normAns(a) === g);
};
export const answerLabel = (q, given) => {
  if (given == null || given === '') return '—';
  return q.type === 'mcq' ? (q.options[Number(given)] ?? '—') : String(given);
};

/* Karıştırma */
export const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

/* Havuz oluşturma
   mode: 'all' | 'unseen' | 'wrong' (son cevabı yanlış) | 'everWrong' (en az bir kez yanlış) */
export const MODES = [
  { id: 'all', name: 'Karışık (tüm sorular)' },
  { id: 'unseen', name: 'Hiç çözülmemiş sorular' },
  { id: 'wrong', name: 'Son cevabı yanlış olanlar' },
  { id: 'everWrong', name: 'En az bir kez yanlış yapılanlar' }
];
export const buildPool = (stats, topicIds, mode = 'all') => {
  const set = new Set(topicIds);
  return GRAMMAR_QUESTIONS.filter(q => {
    if (!set.has(q.topicId)) return false;
    const s = stats?.[q.id];
    if (mode === 'unseen') return !s;
    if (mode === 'wrong') return s && s.l === false;
    if (mode === 'everWrong') return s && s.c < s.a;
    return true;
  });
};

/* Bir cevabı kaydet (saf fonksiyon: yeni data döndürür) */
/* opts.noMistake: hata defteri tekrarında çağrılırken defteri ayrıca güncelleme */
export const recordAnswer = (data, q, ok, given, opts = {}) => {
  const prev = data.grammarStats?.[q.id] || { a: 0, c: 0 };
  const ts = Date.now();
  return {
    ...data,
    grammarStats: { ...(data.grammarStats || {}), [q.id]: { a: prev.a + 1, c: prev.c + (ok ? 1 : 0), l: ok, la: given == null ? '' : String(given), ts } },
    grammarRecent: [...(data.grammarRecent || []), { q: q.id, ok, ts }].slice(-300),
    ...(!ok && !opts.noMistake ? { mistakes: addMistake(data.mistakes, { kind: 'grammar', qid: q.id }) } : {})
  };
};

/* İstatistik toplama */
const emptyAgg = () => ({ attempts: 0, correct: 0, wrong: 0, answered: 0, total: 0, lastWrong: 0 });
const addStat = (agg, s) => {
  agg.total += 1;
  if (!s) return;
  agg.answered += 1; agg.attempts += s.a; agg.correct += s.c; agg.wrong += s.a - s.c;
  if (s.l === false) agg.lastWrong += 1;
};
export const accuracy = (agg) => agg.attempts ? Math.round(agg.correct / agg.attempts * 100) : null;

export const computeStats = (stats = {}) => {
  const overall = emptyAgg();
  const byLevel = Object.fromEntries(LEVEL_IDS.map(id => [id, emptyAgg()]));
  const byTopic = Object.fromEntries(GRAMMAR_TOPICS.map(t => [t.id, emptyAgg()]));
  for (const q of GRAMMAR_QUESTIONS) {
    const s = stats[q.id];
    addStat(overall, s); addStat(byLevel[q.level], s); addStat(byTopic[q.topicId], s);
  }
  const topicRows = GRAMMAR_TOPICS.map(t => ({ topic: t, ...byTopic[t.id], acc: accuracy(byTopic[t.id]) }));
  const mostWrong = topicRows.filter(r => r.wrong > 0)
    .sort((a, b) => b.wrong - a.wrong || (a.acc ?? 100) - (b.acc ?? 100)).slice(0, 5);
  return { overall, byLevel, byTopic, topicRows, mostWrong };
};

export const levelProgress = (completed = {}, levelId) => {
  const lv = LEVELS.find(l => l.id === levelId);
  const done = lv.topics.filter(t => completed[t.id]).length;
  return { done, total: lv.topics.length, pct: Math.round(done / lv.topics.length * 100) };
};

/* Son N günün günlük aktivitesi */
export const dailyActivity = (recent = [], days = 14) => {
  const out = [];
  const today = new Date(); today.setHours(0, 0, 0, 0);
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today); d.setDate(d.getDate() - i);
    const start = d.getTime(), end = start + 86400000;
    const items = recent.filter(r => r.ts >= start && r.ts < end);
    out.push({ date: d, total: items.length, correct: items.filter(r => r.ok).length });
  }
  return out;
};

/* Yedek birleştirme: her soru için daha yeni kaydı tut, deneme sayılarının büyüğünü al */
export const mergeGrammarStats = (a = {}, b = {}) => {
  const out = { ...a };
  for (const [k, v] of Object.entries(b || {})) {
    const cur = out[k];
    if (!cur) { out[k] = v; continue; }
    const newer = (v.ts || 0) > (cur.ts || 0) ? v : cur;
    out[k] = { ...newer, a: Math.max(cur.a || 0, v.a || 0), c: Math.max(cur.c || 0, v.c || 0) };
  }
  return out;
};
