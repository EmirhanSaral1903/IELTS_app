/* =========================================================
   YOL HARİTASI DEĞERLENDİRMESİ
   Her görevin otomatik ölçütünü kullanıcının localStorage verisinden hesaplar.
   ========================================================= */
import { ROADMAP } from '../data/roadmap.js';
import { computeStats, GRAMMAR_QUESTIONS } from './grammar.js';

export const MIN_WORDS = { 1: 150, 2: 250 };

/* Reading denemesinin yüzdesi (eski kayıtlarda pct alanı olmayabilir) */
const pctOf = (p) => p.pct ?? (p.total ? Math.round(p.correct / p.total * 100) : 0);

/* Bir pasajdaki en iyi yüzde */
const bestReading = (data, id) => {
  const rows = (data.practiceLog || []).filter(p => p.kind === 'reading' && p.setId === id);
  return rows.length ? Math.max(...rows.map(pctOf)) : null;
};

/* Writing sınav kayıtlarından türetilen sayılar */
const taskSubmissions = (data, task) => (data.writingExams || []).filter(e => e.tasks?.[task] && e.tasks[task].words >= MIN_WORDS[task]).length;
const fullExams = (data, inTime) => (data.writingExams || []).filter(e => (e.mode === 'full' || e.mode === 'split') && e.tasks?.[1]?.words >= MIN_WORDS[1] && e.tasks?.[2]?.words >= MIN_WORDS[2] && (!inTime || !e.overtime));

/* Bir otomatik ölçütü değerlendir → { done, cur, target, unit } */
export const evalAuto = (auto, data, gstats) => {
  switch (auto.type) {
    case 'grammarTopics': {
      const cur = auto.ids.filter(id => data.completed?.[id]).length;
      return { done: cur >= auto.ids.length, cur, target: auto.ids.length, unit: 'konu' };
    }
    case 'grammarLevel': {
      const agg = gstats.byLevel[auto.level];
      const acc = agg.attempts ? Math.round(agg.correct / agg.attempts * 100) : 0;
      const answeredOk = agg.answered >= auto.answered;
      return { done: answeredOk && acc >= auto.min, cur: Math.min(agg.answered, auto.answered), target: auto.answered, unit: 'soru', extra: agg.attempts ? `başarı %${acc} / hedef %${auto.min}` : `hedef %${auto.min}` };
    }
    case 'grammarOverall': {
      const agg = gstats.overall;
      const acc = agg.attempts ? Math.round(agg.correct / agg.attempts * 100) : 0;
      return { done: agg.answered >= auto.answered && acc >= auto.min, cur: Math.min(agg.answered, auto.answered), target: auto.answered, unit: 'soru', extra: agg.attempts ? `başarı %${acc} / hedef %${auto.min}` : `hedef %${auto.min}` };
    }
    case 'grammarSession': {
      const cur = (data.grammarSessions || []).filter(s => auto.mode.includes(s.mode) && s.total > 0).length;
      return { done: cur >= auto.n, cur: Math.min(cur, auto.n), target: auto.n, unit: 'oturum' };
    }
    case 'reading': {
      const bests = auto.ids.map(id => bestReading(data, id));
      const cur = bests.filter(b => b != null && b >= auto.min).length;
      const shown = bests.filter(b => b != null);
      return { done: cur >= auto.ids.length, cur, target: auto.ids.length, unit: 'pasaj', extra: shown.length ? `en iyi: ${bests.map(b => b == null ? '–' : `%${b}`).join(' · ')} / hedef %${auto.min}` : `hedef %${auto.min}` };
    }
    case 'readingCount': {
      const cur = (data.practiceLog || []).filter(p => p.kind === 'reading' && pctOf(p) >= auto.min).length;
      return { done: cur >= auto.n, cur: Math.min(cur, auto.n), target: auto.n, unit: 'pasaj' };
    }
    case 'vocabMastered': {
      const cur = (data.vocab || []).filter(v => v.st === 'mastered').length;
      return { done: cur >= auto.n, cur: Math.min(cur, auto.n), target: auto.n, unit: 'kelime' };
    }
    case 'vocabTotal': {
      const cur = (data.vocab || []).length;
      return { done: cur >= auto.n, cur: Math.min(cur, auto.n), target: auto.n, unit: 'kelime' };
    }
    case 'notes': {
      const cur = auto.ids.filter(id => data.completed?.[id]).length;
      return { done: cur >= auto.ids.length, cur, target: auto.ids.length, unit: 'not' };
    }
    case 'writingTask': {
      const cur = taskSubmissions(data, auto.task);
      return { done: cur >= auto.n, cur: Math.min(cur, auto.n), target: auto.n, unit: 'teslim' };
    }
    case 'writingFull': {
      const cur = fullExams(data, auto.inTime).length;
      return { done: cur >= auto.n, cur: Math.min(cur, auto.n), target: auto.n, unit: 'sınav' };
    }
    case 'writingBand': {
      const bands = fullExams(data, false).map(e => e.band).filter(b => b != null);
      const best = bands.length ? Math.max(...bands) : null;
      return { done: best != null && best >= auto.min, cur: best != null && best >= auto.min ? 1 : 0, target: 1, unit: 'sınav', extra: best != null ? `en iyi öz-değerlendirme ${best.toFixed(1)} / hedef ${auto.min.toFixed(1)}` : `hedef ${auto.min.toFixed(1)}` };
    }
    default:
      return { done: false, cur: 0, target: 1, unit: '' };
  }
};

/* Tüm yol haritasının durumu */
export const evaluateRoadmap = (data) => {
  const gstats = computeStats(data.grammarStats || {});
  const manual = data.roadmap?.done || {};
  const stages = ROADMAP.map(stage => {
    const tasks = stage.tasks.map(t => {
      if (t.auto) {
        const r = evalAuto(t.auto, data, gstats);
        return { ...t, ...r, isAuto: true };
      }
      return { ...t, done: !!manual[t.id], cur: manual[t.id] ? 1 : 0, target: 1, isAuto: false };
    });
    const doneCount = tasks.filter(t => t.done).length;
    return { ...stage, tasks, doneCount, total: tasks.length, pct: Math.round(doneCount / tasks.length * 100), complete: doneCount === tasks.length };
  });
  /* Karşılama ekranında seçilen seviyeden önceki aşamalar "atlandı" sayılır (istenirse yine de yapılabilir) */
  const start = Math.min(Math.max(0, data.profile?.startStage || 0), stages.length - 1);
  const skipped = (s, i) => i < start && !s.complete;
  const activeIdx = stages.findIndex((s, i) => !s.complete && !skipped(s, i));
  const counted = stages.filter((s, i) => !skipped(s, i));
  const totalTasks = counted.reduce((a, s) => a + s.total, 0);
  const doneTasks = counted.reduce((a, s) => a + s.doneCount, 0);
  return {
    startStage: start,
    stages: stages.map((s, i) => ({ ...s, state: s.complete ? 'done' : skipped(s, i) ? 'skipped' : i === activeIdx ? 'active' : i === activeIdx + 1 ? 'next' : 'locked' })),
    activeIdx: activeIdx === -1 ? stages.length - 1 : activeIdx,
    allDone: activeIdx === -1,
    totalTasks, doneTasks, pct: Math.round(doneTasks / totalTasks * 100)
  };
};

export const TOTAL_GRAMMAR_QUESTIONS = GRAMMAR_QUESTIONS.length;
