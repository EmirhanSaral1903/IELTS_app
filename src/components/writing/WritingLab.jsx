/* WritingLab.jsx — IELTS Computer-Delivered Writing sınav simülatörü
   Akış: Kurulum (mod + sorular) → Sınav ekranı (bölünmüş ekran, tek sayaç, Part 1 ↔ Part 2 geçişi)
         → Değerlendirme (kelime/süre özeti, 4 resmi kriterle öz-puanlama, kontrol listesi, AI promptu) → Kayıtlar
   Devam eden sınav data.writingWip içinde tutulur: sayfa yenilense de metinler ve süre kaybolmaz.
   Süre zaman damgalarından hesaplanır (elapsedBefore + şimdi − resumedAt). */
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { TASK1, TASK2, WRITING_LEVELS, EXAM_MODES, CRITERIA, DESCRIPTORS, CHECKLIST, chartToText, taskBand, writingBand } from '../../data/writing.js';
import { MIN_WORDS } from '../../lib/roadmap.js';
import { todayStr, uid, fmtDate, fmtBand, wordCount, fmtTime, Ic, Btn, Card, H2, Label, Select, Pill, Empty, copyText } from '../../lib/core.jsx';
import { StudyNotes, SubTabs } from '../StudyNotes.jsx';
import { TaskChart } from './TaskCharts.jsx';
import { AiFeedback } from './AiFeedback.jsx';

const T1_BY_ID = Object.fromEntries(TASK1.map(t => [t.id, t]));
const T2_BY_ID = Object.fromEntries(TASK2.map(t => [t.id, t]));
const MODE_BY_ID = Object.fromEntries(EXAM_MODES.map(m => [m.id, m]));
const TASK_MINUTES = { 1: 20, 2: 40 };
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const promptOf = (task, id) => task === 1 ? T1_BY_ID[id] : T2_BY_ID[id];

/* ---------------- Zaman hesapları ---------------- */
const elapsedOf = (wip, now) => (wip.elapsedBefore || 0) + (wip.resumedAt ? Math.max(0, (now - wip.resumedAt) / 1000) : 0);
const taskTimeOf = (wip, task, now) => (wip.taskTime?.[task] || 0) + (wip.segStart && wip.active === task ? Math.max(0, (now - wip.segStart) / 1000) : 0);
/* Aktif görevin o ana kadarki süresini kalıcı alana yaz */
const closeSegment = (wip, now) => ({ ...wip, taskTime: { ...wip.taskTime, [wip.active]: taskTimeOf(wip, wip.active, now) }, segStart: wip.segStart ? now : null });

/* =========================================================
   KURULUM EKRANI
   ========================================================= */
const ExamSetup = ({ onStart, data }) => {
  const [mode, setMode] = useState('full');
  const [lvl, setLvl] = useState('all');
  const used = useMemo(() => {
    const u = { 1: {}, 2: {} };
    (data.writingExams || []).forEach(e => { [1, 2].forEach(k => { if (e.tasks?.[k]) u[k][e.tasks[k].promptId] = (u[k][e.tasks[k].promptId] || 0) + 1; }); });
    return u;
  }, [data.writingExams]);
  const listOf = (k, l) => { const all = k === 1 ? TASK1 : TASK2; return l === 'all' ? all : all.filter(t => t.level === l); };
  /* Rastgele seçim: önce henüz yazılmamış sorular, mevcut soru hariç */
  const pickFrom = (k, l, except) => {
    const list = listOf(k, l).filter(t => t.id !== except);
    const fresh = list.filter(t => !used[k][t.id]);
    return pick(fresh.length ? fresh : list.length ? list : listOf(k, l)).id;
  };
  const [t1, setT1] = useState(() => pickFrom(1, 'all'));
  const [t2, setT2] = useState(() => pickFrom(2, 'all'));
  const m = MODE_BY_ID[mode];
  const L1 = listOf(1, lvl), L2 = listOf(2, lvl);
  const chooseLevel = (l) => {
    setLvl(l);
    if (!listOf(1, l).some(t => t.id === t1)) setT1(pickFrom(1, l));
    if (!listOf(2, l).some(t => t.id === t2)) setT2(pickFrom(2, l));
  };
  const p1 = T1_BY_ID[t1], p2 = T2_BY_ID[t2];

  return (
    <div className="space-y-4">
      <Card className="p-4 sm:p-5">
        <h3 className="font-display font-extrabold text-[22px] mb-3">1 · Sınav modu</h3>
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-2">
          {EXAM_MODES.map(x => (
            <button key={x.id} onClick={() => setMode(x.id)} aria-pressed={mode === x.id}
              className={`text-left rounded-xl border p-3 min-h-[110px] ${mode === x.id ? 'border-ink bg-ink text-bg' : 'border-line bg-card hover:bg-soft'}`}>
              <div className="font-display font-extrabold text-[20px] leading-tight">{x.name}</div>
              <div className={`text-[13px] mt-1 leading-snug ${mode === x.id ? 'opacity-85' : 'text-mute'}`}>{x.desc}</div>
            </button>
          ))}
        </div>
      </Card>

      <Card className="p-4 sm:p-5">
        <h3 className="font-display font-extrabold text-[22px] mb-1">Soru seviyesi</h3>
        <p className="text-[14px] text-mute mb-3">Her seviyede 10 Task 1 + 10 Task 2 sorusu var. Alt seviyelerde konular ve grafikler daha basit; sınav biçimi ve kelime sınırları aynı. Sayılar: yazdığın / toplam soru.</p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Writing seviye filtresi">
          {['all', ...WRITING_LEVELS].map(l => {
            const on = lvl === l;
            const items = [...listOf(1, l).map(t => used[1][t.id]), ...listOf(2, l).map(t => used[2][t.id])];
            return (
              <button key={l} onClick={() => chooseLevel(l)} aria-pressed={on}
                className={`min-h-[44px] px-3 rounded-lg border ${on ? 'bg-ink text-bg border-ink' : 'bg-card border-line hover:bg-soft'}`}>
                <span className="font-bold">{l === 'all' ? 'Tümü' : l}</span>
                <span className={`ml-1.5 text-[12px] tabular-nums ${on ? 'opacity-80' : 'text-mute'}`}>{items.filter(Boolean).length}/{items.length}</span>
              </button>
            );
          })}
        </div>
      </Card>

      <div className="grid xl:grid-cols-2 gap-4 items-start">
        {m.tasks.includes(1) && (
          <Card className="p-4 sm:p-5">
            <div className="flex flex-wrap items-end gap-2 mb-3">
              <h3 className="font-display font-extrabold text-[22px] flex-1">2 · Task 1 sorusu</h3>
              <Btn onClick={() => setT1(pickFrom(1, lvl, t1))}><Ic n="Shuffle" />Rastgele</Btn>
            </div>
            <Label htmlFor="t1sel">Grafik / veri ({L1.length})</Label>
            <Select id="t1sel" className="w-full" value={t1} onChange={e => setT1(e.target.value)}>
              {L1.map(t => <option key={t.id} value={t.id}>{t.level} · {t.kind} · {t.title}{used[1][t.id] ? ` (${used[1][t.id]}× yazıldı)` : ''}</option>)}
            </Select>
            <p className="serif text-[15px] mt-3 whitespace-pre-line text-mute line-clamp-3">{p1.prompt}</p>
            <div className="mt-3 pointer-events-none opacity-90 max-h-[260px] overflow-hidden"><TaskChart chart={p1.chart} /></div>
          </Card>
        )}
        {m.tasks.includes(2) && (
          <Card className="p-4 sm:p-5">
            <div className="flex flex-wrap items-end gap-2 mb-3">
              <h3 className="font-display font-extrabold text-[22px] flex-1">{m.tasks.includes(1) ? '3' : '2'} · Task 2 sorusu</h3>
              <Btn onClick={() => setT2(pickFrom(2, lvl, t2))}><Ic n="Shuffle" />Rastgele</Btn>
            </div>
            <Label htmlFor="t2sel">Makale sorusu ({L2.length})</Label>
            <Select id="t2sel" className="w-full" value={t2} onChange={e => setT2(e.target.value)}>
              {L2.map(t => <option key={t.id} value={t.id}>{t.level} · {t.kind} · {t.title}{used[2][t.id] ? ` (${used[2][t.id]}× yazıldı)` : ''}</option>)}
            </Select>
            <p className="serif text-[16px] mt-3 whitespace-pre-line">{p2.prompt}</p>
          </Card>
        )}
      </div>

      <Card className="p-4 sm:p-5 border-2 border-ink">
        <h3 className="font-display font-extrabold text-[22px] mb-2">Sınav kuralları</h3>
        <ul className="grid md:grid-cols-2 gap-x-6 gap-y-1.5 text-[15px]">
          <li className="flex gap-2"><Ic n="Timer" size={17} className="text-accent shrink-0 mt-0.5" />Toplam süre: <b>{m.total} dakika</b>{mode === 'full' ? '; tek sayaç, iki görev arasında süreyi sen paylaştırırsın (öneri: 20 + 40).' : mode === 'split' ? '; Task 1 için 20 dk dolunca Task 2’ye otomatik geçilir.' : '.'}</li>
          <li className="flex gap-2"><Ic n="Type" size={17} className="text-accent shrink-0 mt-0.5" />Minimum: {m.tasks.map(t => `Task ${t} → ${MIN_WORDS[t]} kelime`).join(', ')}. Kelime sayacı editörün altında.</li>
          <li className="flex gap-2"><Ic n="Columns" size={17} className="text-accent shrink-0 mt-0.5" />Bölünmüş ekran: solda soru ve veri, sağda editör. Ortadaki çubuğu sürükleyerek genişlikleri ayarlayabilirsin.</li>
          <li className="flex gap-2"><Ic n="SpellCheck2" size={17} className="text-accent shrink-0 mt-0.5" />Gerçek sınavda olduğu gibi yazım denetimi kapalı.</li>
          <li className="flex gap-2"><Ic n="Save" size={17} className="text-accent shrink-0 mt-0.5" />Yazdıkların her tuşta bu tarayıcıya kaydedilir; sayfa yenilense de sınav kaldığı yerden devam eder.</li>
          <li className="flex gap-2"><Ic n="Flag" size={17} className="text-accent shrink-0 mt-0.5" />Süre bitince sınav otomatik teslim edilir; erken bitirmek için “Sınavı bitir”.</li>
        </ul>
        <Btn kind="primary" className="mt-4 !min-h-[52px] !px-6 text-[17px]" onClick={() => onStart({ mode, t1: m.tasks.includes(1) ? t1 : null, t2: m.tasks.includes(2) ? t2 : null })}>
          <Ic n="Play" />Sınavı başlat
        </Btn>
      </Card>
    </div>
  );
};

/* =========================================================
   SINAV EKRANI (Computer-delivered arayüz)
   ========================================================= */
const ExamScreen = ({ wip, setWip, finish, toast }) => {
  const mode = MODE_BY_ID[wip.mode];
  const limit = mode.total * 60;
  const [now, setNow] = useState(Date.now());
  const [left, setLeft] = useState(() => { try { return Number(localStorage.getItem('ielts-exam-split')) || 46; } catch (e) { return 46; } });
  const [showTime, setShowTime] = useState(true);
  const dragging = useRef(false);
  const splitRef = useRef(null);
  const warned = useRef({});
  const editorRef = useRef(null);

  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 500); return () => clearInterval(t); }, []);
  useEffect(() => { const prev = document.body.style.overflow; document.body.style.overflow = 'hidden'; return () => { document.body.style.overflow = prev; }; }, []);
  useEffect(() => { try { localStorage.setItem('ielts-exam-split', String(left)); } catch (e) { } }, [left]);

  const elapsed = elapsedOf(wip, now);
  const remaining = Math.max(0, limit - elapsed);
  const running = !!wip.resumedAt;
  const active = wip.active;
  const prompt = promptOf(active, active === 1 ? wip.t1 : wip.t2);
  const text = wip.texts[active] || '';
  const wc = wordCount(text);

  /* Süre doldu → otomatik teslim; uyarılar; geçişli modda otomatik Task 2 */
  useEffect(() => {
    if (!running) return;
    if (elapsed >= limit) { finish(true); return; }
    const minsLeft = Math.ceil(remaining / 60);
    [10, 5, 1].forEach(m => { if (minsLeft <= m && !warned.current[m] && remaining > 0) { warned.current[m] = true; toast(m === 1 ? 'Son 1 dakika!' : `Son ${m} dakika`); } });
    if (wip.mode === 'split' && !wip.autoSwitched && active === 1 && elapsed >= TASK_MINUTES[1] * 60) {
      const n = Date.now();
      setWip(w => ({ ...closeSegment(w, n), active: 2, autoSwitched: true }));
      toast('Task 1 için ayrılan 20 dakika doldu — Task 2’ye geçildi');
    }
  }, [now]);

  const switchTo = (t) => {
    if (t === active || !mode.tasks.includes(t)) return;
    const n = Date.now();
    setWip(w => ({ ...closeSegment(w, n), active: t }));
    setTimeout(() => editorRef.current?.focus(), 30);
  };
  const pause = () => { const n = Date.now(); setWip(w => ({ ...closeSegment(w, n), elapsedBefore: elapsedOf(w, n), resumedAt: null, segStart: null })); };
  const resume = () => { const n = Date.now(); setWip(w => ({ ...w, resumedAt: n, segStart: n })); };
  const onType = (v) => setWip(w => ({ ...w, texts: { ...w.texts, [w.active]: v } }));

  /* Ayırıcıyı sürükleme */
  const onPointerDown = (e) => { dragging.current = true; e.currentTarget.setPointerCapture?.(e.pointerId); };
  const onPointerMove = (e) => {
    if (!dragging.current || !splitRef.current) return;
    const r = splitRef.current.getBoundingClientRect();
    setLeft(Math.max(25, Math.min(70, ((e.clientX - r.left) / r.width) * 100)));
  };
  const onPointerUp = () => { dragging.current = false; };
  const onDividerKey = (e) => { if (e.key === 'ArrowLeft') setLeft(l => Math.max(25, l - 2)); if (e.key === 'ArrowRight') setLeft(l => Math.min(70, l + 2)); };

  const minsLeft = Math.ceil(remaining / 60);
  const lowTime = remaining <= 300;
  const splitBudget = wip.mode === 'split' && active === 1 ? Math.max(0, TASK_MINUTES[1] * 60 - elapsed) : null;

  return (
    <div className="fixed inset-0 z-50 bg-bg text-ink flex flex-col" role="dialog" aria-modal="true" aria-label="IELTS Writing sınavı">
      {/* Üst bar */}
      <header className="bg-ink text-bg">
        <div className="flex flex-wrap items-center gap-3 px-3 sm:px-5 min-h-[56px]">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-8 h-8 rounded bg-accent text-white grid place-items-center font-display font-extrabold">W</span>
            <div className="leading-tight min-w-0"><div className="font-semibold truncate">IELTS Academic Writing</div><div className="text-[12px] opacity-75 truncate">Simülasyon · {mode.name}</div></div>
          </div>
          <div className="mx-auto flex items-center gap-2" aria-live="polite">
            <Ic n="Clock" size={18} />
            {showTime ? (
              <span className={`font-display font-extrabold text-[24px] tabular-nums ${lowTime ? 'text-[#ff8a80]' : ''}`}>{minsLeft} minute{minsLeft === 1 ? '' : 's'} left <span className="text-[15px] opacity-75 font-sans font-semibold">({fmtTime(Math.floor(remaining))})</span></span>
            ) : <span className="opacity-75">Süre gizlendi</span>}
            <button onClick={() => setShowTime(s => !s)} className="text-[12px] underline opacity-75 ml-1 min-h-[32px]">{showTime ? 'gizle' : 'göster'}</button>
          </div>
          <div className="flex items-center gap-2">
            {running
              ? <Btn onClick={pause} className="!min-h-[38px] !bg-transparent !text-bg !border-white/40"><Ic n="Pause" size={16} />Duraklat</Btn>
              : <Btn onClick={resume} className="!min-h-[38px] !bg-bg !text-ink"><Ic n="Play" size={16} />Devam et</Btn>}
            <Btn kind="primary" className="!min-h-[38px]" onClick={() => { if (window.confirm('Sınavı şimdi bitirip teslim etmek istiyor musun?')) finish(false); }}><Ic n="Flag" size={16} />Sınavı bitir</Btn>
          </div>
        </div>
        {splitBudget != null && <div className="px-5 pb-2 text-[13px] opacity-85">Geçişli mod: Task 1 için kalan süre {fmtTime(Math.floor(splitBudget))} — sonra Task 2’ye otomatik geçilecek.</div>}
      </header>

      {/* Görev başlığı */}
      <div className="border-b border-line bg-soft px-3 sm:px-5 py-2.5">
        <div className="font-display font-extrabold text-[20px]">Part {active}</div>
        <div className="text-[14px] text-mute">You should spend about {TASK_MINUTES[active]} minutes on this task. Write at least {MIN_WORDS[active]} words.</div>
      </div>

      {/* Bölünmüş ekran */}
      {!running && (
        <div className="absolute inset-x-0 top-[150px] bottom-[64px] z-10 bg-bg/95 grid place-items-center p-6 text-center">
          <div>
            <Ic n="PauseCircle" size={42} className="mx-auto text-mute" />
            <p className="font-display font-extrabold text-[28px] mt-2">Sınav duraklatıldı</p>
            <p className="text-mute max-w-md mx-auto">Gerçek sınavda duraklatma yoktur; bu yalnızca pratik içindir. Süre şu an işlemiyor.</p>
            <Btn kind="primary" className="mt-4" onClick={resume}><Ic n="Play" />Devam et</Btn>
          </div>
        </div>
      )}
      <div ref={splitRef} className="exam-split flex-1 min-h-0 overflow-auto lg:overflow-hidden" style={{ '--left': `${left}%` }} onPointerMove={onPointerMove} onPointerUp={onPointerUp}>
        <section className="min-h-0 overflow-auto p-3 sm:p-5" aria-label={`Part ${active} soru metni`}>
          <div className="max-w-[760px]">
            <p className="serif text-[17px] leading-relaxed whitespace-pre-line">{prompt.prompt}</p>
            {active === 1 && prompt.chart && <div className="mt-4"><TaskChart chart={prompt.chart} /></div>}
          </div>
        </section>
        <div role="separator" aria-orientation="vertical" aria-label="Paneller arası ayırıcı" tabIndex={0} onKeyDown={onDividerKey} onPointerDown={onPointerDown}
          className="hidden min-[901px]:flex items-center justify-center cursor-col-resize bg-soft hover:bg-line border-x border-line select-none touch-none">
          <span className="w-1 h-10 rounded-full bg-mute/60" />
        </div>
        <section className="min-h-0 flex flex-col p-3 sm:p-5 gap-2" aria-label={`Part ${active} cevap alanı`}>
          <textarea ref={editorRef} key={active} value={text} onChange={e => onType(e.target.value)} disabled={!running}
            spellCheck={false} autoCorrect="off" autoCapitalize="off" autoComplete="off" aria-label={`Part ${active} cevabın`}
            className="flex-1 min-h-[320px] w-full p-4 rounded-lg border border-line bg-card text-[17px] leading-[1.75] outline-none focus:border-ink resize-none serif" />
          <div className="flex items-center justify-between gap-3 text-[14px]">
            <span className={`font-semibold tabular-nums ${wc >= MIN_WORDS[active] ? 'text-ok' : ''}`}>Words: {wc}</span>
            <span className="text-mute">{wc >= MIN_WORDS[active] ? 'Minimum kelime sayısına ulaşıldı' : `Minimuma ${MIN_WORDS[active] - wc} kelime kaldı`}</span>
          </div>
        </section>
      </div>

      {/* Alt gezinme (Part 1 / Part 2) */}
      <nav className="border-t border-line bg-card px-3 sm:px-5 min-h-[64px] flex items-center gap-2" aria-label="Görevler arası geçiş">
        {mode.tasks.map(t => {
          const w = wordCount(wip.texts[t] || '');
          return (
            <button key={t} onClick={() => switchTo(t)} aria-current={active === t ? 'page' : undefined}
              className={`flex items-center gap-2 min-h-[46px] px-4 rounded-lg border font-semibold ${active === t ? 'bg-ink text-bg border-ink' : 'border-line hover:bg-soft'}`}>
              Part {t}
              <span className={`text-[13px] font-normal tabular-nums ${active === t ? 'opacity-80' : 'text-mute'}`}>{w} words · {fmtTime(Math.floor(taskTimeOf(wip, t, now)))}</span>
              {w >= MIN_WORDS[t] && <Ic n="CheckCircle2" size={16} className={active === t ? '' : 'text-ok'} />}
            </button>
          );
        })}
        {mode.tasks.length > 1 && (
          <div className="ml-auto flex gap-2">
            <Btn onClick={() => switchTo(1)} disabled={active === 1} aria-label="Önceki görev"><Ic n="ChevronLeft" /></Btn>
            <Btn onClick={() => switchTo(2)} disabled={active === 2} aria-label="Sonraki görev"><Ic n="ChevronRight" /></Btn>
          </div>
        )}
      </nav>
    </div>
  );
};

/* =========================================================
   DEĞERLENDİRME EKRANI (öz-puanlama + AI promptu)
   ========================================================= */
const buildAiPrompt = (exam, targetBand) => {
  const tasks = [1, 2].filter(t => exam.tasks[t]);
  const parts = tasks.map(t => {
    const x = exam.tasks[t];
    const p = promptOf(t, x.promptId);
    return `==================== TASK ${t} ====================
QUESTION:
${p ? p.prompt : x.title}${t === 1 && p?.chart ? `\n\nDATA SHOWN IN THE VISUAL:\n${chartToText(p.chart)}` : ''}

CANDIDATE RESPONSE (${x.words} words, minimum ${MIN_WORDS[t]}; time used ${fmtTime(Math.round(x.seconds))}):
${x.text || '(no response)'}`;
  }).join('\n\n');
  return `You are a senior IELTS Academic Writing examiner. Assess the following ${tasks.length > 1 ? 'two responses, written in a single 60-minute computer-delivered exam session' : 'response'}, strictly according to the official public band descriptors.

${parts}

Please provide, for EACH task separately:
1. A band (0–9) for each of the four criteria: ${tasks.includes(1) ? 'Task 1 → Task Achievement' : ''}${tasks.length > 1 ? '; ' : ''}${tasks.includes(2) ? 'Task 2 → Task Response' : ''}; Coherence and Cohesion; Lexical Resource; Grammatical Range and Accuracy — each with 2–3 sentences of justification quoting my text.
2. The band for the task.
3. The 5 most important errors (quote the original sentence, give a corrected version and a one-line explanation).
4. 5 vocabulary upgrades (original word or phrase → more precise / academic alternative).
5. One paragraph rewritten at Band 8–9 level.
${tasks.length > 1 ? `
Then:
6. My overall Writing band, remembering that Task 2 carries twice the weight of Task 1.
7. Comment on time management: I spent ${fmtTime(Math.round(exam.tasks[1].seconds))} on Task 1 and ${fmtTime(Math.round(exam.tasks[2].seconds))} on Task 2${exam.overtime ? ' and the time limit expired before I finished' : ''}.
` : ''}8. Three concrete actions that would take me to Band ${fmtBand(targetBand)}.

Write the feedback in Turkish, but keep quotations, corrections and model sentences in English.`;
};

export const ExamReview = ({ data, exam, update, toast, onClose, targetBand }) => {
  const [openText, setOpenText] = useState({});
  const tasks = [1, 2].filter(t => exam.tasks[t]);
  const setScore = (t, crit, v) => update(d => ({
    ...d, writingExams: d.writingExams.map(e => {
      if (e.id !== exam.id) return e;
      const tasksNew = { ...e.tasks, [t]: { ...e.tasks[t], scores: { ...(e.tasks[t].scores || {}), [crit]: v === '' ? null : Number(v) } } };
      const b1 = tasksNew[1] ? taskBand(tasksNew[1].scores, 1) : null;
      const b2 = tasksNew[2] ? taskBand(tasksNew[2].scores, 2) : null;
      return { ...e, tasks: tasksNew, band: writingBand(b1, b2) };
    })
  }));
  const toggleCheck = (t, i) => update(d => ({ ...d, writingExams: d.writingExams.map(e => e.id !== exam.id ? e : { ...e, tasks: { ...e.tasks, [t]: { ...e.tasks[t], checklist: { ...(e.tasks[t].checklist || {}), [i]: !e.tasks[t].checklist?.[i] } } } }) }));
  const copyAi = async () => toast((await copyText(buildAiPrompt(exam, targetBand))) ? 'Değerlendirme promptu kopyalandı — bir AI sohbetine yapıştır' : 'Kopyalanamadı; metni elle seç');
  const scoreOpts = [9, 8, 7, 6, 5, 4, 3, 2, 1, 0];

  return (
    <div className="space-y-4">
      <Card className="p-4 sm:p-5 bg-ink text-bg border-ink">
        <div className="flex flex-wrap items-center gap-4">
          <div>
            <div className="text-[13px] opacity-75">Tahmini Writing bandı (öz-değerlendirme)</div>
            <div className="font-display font-extrabold text-[56px] leading-none">{fmtBand(exam.band)}</div>
          </div>
          <div className="flex-1 min-w-[220px] text-[14px] opacity-90 leading-snug">
            {fmtDate(exam.date)} · {MODE_BY_ID[exam.mode]?.name} · toplam süre {fmtTime(Math.round(exam.totalSeconds))} / {fmtTime(exam.limitSeconds)}{exam.overtime ? ' · süre doldu, otomatik teslim' : ''}
            <br />{tasks.length > 1 ? 'Writing bandı = (Task 1 + 2 × Task 2) ÷ 3, en yakın 0.5’e yuvarlanır.' : 'Görev bandı = 4 kriterin ortalaması, en yakın 0.5’e yuvarlanır.'} Bant için her görevde 4 kriteri de puanla.
          </div>
          <div className="flex flex-wrap gap-2">
            {onClose && <Btn onClick={onClose} className="!bg-bg !text-ink"><Ic n="Check" />Bitti</Btn>}
          </div>
        </div>
      </Card>

      <AiFeedback data={data} exam={exam} update={update} toast={toast} targetBand={targetBand} onCopyPrompt={copyAi} />

      <div className={`grid gap-4 items-start ${tasks.length > 1 ? 'xl:grid-cols-2' : ''}`}>
        {tasks.map(t => {
          const x = exam.tasks[t];
          const p = promptOf(t, x.promptId);
          const tb = taskBand(x.scores, t);
          const timePct = Math.min(100, x.seconds / (TASK_MINUTES[t] * 60) * 100);
          const checks = CHECKLIST[t];
          return (
            <Card key={t} className="p-4 sm:p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display font-extrabold text-[26px]">Task {t}</h3>
                <span className="text-[14px] text-mute">{p?.kind} · {p?.title || x.title}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 mt-3">
                <div className={`rounded-lg p-2.5 ${x.words >= MIN_WORDS[t] ? 'bg-oksoft' : 'bg-accentsoft'}`}>
                  <div className="text-[12px] text-mute font-semibold">Kelime</div>
                  <div className="font-display font-extrabold text-[26px] leading-none mt-0.5 tabular-nums">{x.words}<span className="text-[14px] text-mute">/{MIN_WORDS[t]}</span></div>
                  <div className="text-[12px] mt-0.5">{x.words >= MIN_WORDS[t] ? 'yeterli' : `${MIN_WORDS[t] - x.words} eksik → TA/TR puanı düşer`}</div>
                </div>
                <div className="rounded-lg p-2.5 bg-soft">
                  <div className="text-[12px] text-mute font-semibold">Harcanan süre</div>
                  <div className="font-display font-extrabold text-[26px] leading-none mt-0.5 tabular-nums">{fmtTime(Math.round(x.seconds))}</div>
                  <div className="h-1.5 rounded-full bg-card mt-1.5 overflow-hidden"><div className={`h-full ${x.seconds > TASK_MINUTES[t] * 60 * 1.15 ? 'bg-accent' : 'bg-ok'}`} style={{ width: `${timePct}%` }} /></div>
                  <div className="text-[12px] mt-0.5">öneri {TASK_MINUTES[t]} dk</div>
                </div>
                <div className="rounded-lg p-2.5 bg-soft">
                  <div className="text-[12px] text-mute font-semibold">Görev bandı</div>
                  <div className="font-display font-extrabold text-[26px] leading-none mt-0.5 text-accent">{fmtBand(tb)}</div>
                  <div className="text-[12px] mt-0.5">{tb == null ? '4 kriteri puanla' : 'öz-değerlendirme'}</div>
                </div>
              </div>

              <h4 className="font-semibold mt-4 mb-1">Resmi 4 kriterle öz-değerlendirme</h4>
              <div className="space-y-2">
                {CRITERIA[t].map(c => {
                  const v = x.scores?.[c.id];
                  return (
                    <div key={c.id} className="border border-line rounded-lg p-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <div className="flex-1 min-w-[180px]"><div className="font-semibold leading-tight">{c.name}</div><div className="text-[13px] text-mute">{c.tr}</div></div>
                        <Select id={`sc-${exam.id}-${t}-${c.id}`} aria-label={`${c.name} bandı`} value={v ?? ''} onChange={e => setScore(t, c.id, e.target.value)}>
                          <option value="">Band seç</option>
                          {scoreOpts.map(b => <option key={b} value={b}>{b}</option>)}
                        </Select>
                      </div>
                      {v != null && <p className="text-[13px] mt-1.5 bg-soft rounded p-2"><b>Band {v}:</b> {DESCRIPTORS[c.id][Math.max(4, Math.min(9, v))]}{v < 4 ? ' (ve daha zayıf)' : ''}</p>}
                      {v == null && <details className="text-[13px] mt-1.5"><summary className="cursor-pointer text-mute">Band açıklamalarını göster</summary><ul className="mt-1 space-y-1">{[9, 8, 7, 6, 5, 4].map(b => <li key={b}><b>{b}:</b> {DESCRIPTORS[c.id][b]}</li>)}</ul></details>}
                    </div>
                  );
                })}
              </div>

              <h4 className="font-semibold mt-4 mb-1">Kontrol listesi ({checks.filter((_, i) => x.checklist?.[i]).length}/{checks.length})</h4>
              <ul className="space-y-0.5">
                {checks.map((r, i) => (
                  <li key={i}><button onClick={() => toggleCheck(t, i)} aria-pressed={!!x.checklist?.[i]} className="w-full flex items-start gap-2 text-left min-h-[36px] py-1 px-2 rounded-lg hover:bg-soft">
                    <Ic n={x.checklist?.[i] ? 'CheckSquare' : 'Square'} size={18} className={`mt-0.5 shrink-0 ${x.checklist?.[i] ? 'text-ok' : 'text-mute'}`} /><span className="text-[14px]">{r}</span></button></li>
                ))}
              </ul>

              <button onClick={() => setOpenText(o => ({ ...o, [t]: !o[t] }))} className="mt-3 flex items-center gap-2 font-semibold min-h-[40px]"><Ic n={openText[t] ? 'ChevronUp' : 'ChevronDown'} />Soruyu ve metnimi göster</button>
              {openText[t] && (
                <div className="mt-1 space-y-3">
                  <p className="serif text-[15px] whitespace-pre-line text-mute">{p?.prompt}</p>
                  {t === 1 && p?.chart && <TaskChart chart={p.chart} />}
                  <div className="serif text-[16px] leading-relaxed whitespace-pre-wrap bg-soft rounded-lg p-3">{x.text || '— boş —'}</div>
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
};

/* =========================================================
   SINAV KAYITLARI
   ========================================================= */
const ExamHistory = ({ data, update, toast }) => {
  const exams = [...(data.writingExams || [])].sort((a, b) => b.ts - a.ts);
  const [openId, setOpenId] = useState(null);
  const open = exams.find(e => e.id === openId);
  if (open) return (
    <div className="space-y-3">
      <button onClick={() => setOpenId(null)} className="flex items-center gap-1 text-mute hover:text-ink font-semibold min-h-[40px]"><Ic n="ChevronLeft" size={18} />Tüm kayıtlar</button>
      <ExamReview data={data} exam={open} update={update} toast={toast} targetBand={data.profile.targetBand} />
    </div>
  );
  const banded = exams.filter(e => e.band != null);
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card className="p-4"><div className="text-[13px] text-mute font-semibold">Teslim edilen sınav</div><div className="font-display font-extrabold text-[36px] leading-none mt-1">{exams.length}</div></Card>
        <Card className="p-4"><div className="text-[13px] text-mute font-semibold">Tam sınav (60 dk)</div><div className="font-display font-extrabold text-[36px] leading-none mt-1">{exams.filter(e => e.mode === 'full' || e.mode === 'split').length}</div></Card>
        <Card className="p-4"><div className="text-[13px] text-mute font-semibold">Ortalama öz-band</div><div className="font-display font-extrabold text-[36px] leading-none mt-1 text-accent">{banded.length ? fmtBand(Math.round(banded.reduce((a, e) => a + e.band, 0) / banded.length * 2) / 2) : '–'}</div></Card>
        <Card className="p-4"><div className="text-[13px] text-mute font-semibold">En iyi öz-band</div><div className="font-display font-extrabold text-[36px] leading-none mt-1">{banded.length ? fmtBand(Math.max(...banded.map(e => e.band))) : '–'}</div></Card>
      </div>
      <Card className="overflow-hidden">
        {exams.length ? (
          <ul className="divide-y divide-line">
            {exams.map(e => (
              <li key={e.id} className="flex flex-wrap items-center gap-3 p-3 sm:p-4">
                <div className="flex-1 min-w-[220px]">
                  <div className="font-semibold">{MODE_BY_ID[e.mode]?.name}{e.overtime && <span className="text-mute font-normal"> · süre doldu</span>}</div>
                  <div className="text-[13px] text-mute">{fmtDate(e.date)} · {[1, 2].filter(t => e.tasks[t]).map(t => `T${t}: ${e.tasks[t].words} kelime, ${fmtTime(Math.round(e.tasks[t].seconds))}`).join(' · ')}</div>
                  <div className="text-[13px] text-mute truncate">{[1, 2].filter(t => e.tasks[t]).map(t => promptOf(t, e.tasks[t].promptId)?.title || e.tasks[t].title).join(' + ')}</div>
                </div>
                <Pill tone={e.band == null ? 'soft' : e.band >= 7 ? 'ok' : e.band >= 6 ? 'hl' : 'accent'}>{e.band == null ? 'puanlanmadı' : `band ${fmtBand(e.band)}`}</Pill>
                <Btn onClick={() => setOpenId(e.id)} className="!min-h-[38px]"><Ic n="FileSearch" size={16} />Aç</Btn>
                <button aria-label="Kaydı sil" className="p-2 text-mute hover:text-bad" onClick={() => { if (window.confirm('Bu sınav kaydı silinsin mi?')) { update(d => ({ ...d, writingExams: d.writingExams.filter(x => x.id !== e.id) })); toast('Kayıt silindi'); } }}><Ic n="Trash2" size={17} /></button>
              </li>
            ))}
          </ul>
        ) : <Empty icon="Archive">Henüz teslim edilmiş sınav yok. “Sınav simülatörü” sekmesinden ilk sınavını başlat.</Empty>}
      </Card>
    </div>
  );
};

/* =========================================================
   WRITING MODÜLÜ KABUĞU
   ========================================================= */
export const WritingLab = ({ data, update, toast, wsub, setWsub }) => {
  const wip = data.writingWip;
  const tab = ['exam', 'history', 'notes'].includes(wsub) ? wsub : 'exam';
  const setWip = (fn) => update(d => ({ ...d, writingWip: typeof fn === 'function' ? fn(d.writingWip) : fn }));

  const start = ({ mode, t1, t2 }) => {
    const n = Date.now();
    const m = MODE_BY_ID[mode];
    setWip({ id: uid(), mode, t1, t2, texts: { 1: '', 2: '' }, active: m.tasks[0], status: 'running', startedAt: n, elapsedBefore: 0, resumedAt: n, segStart: n, taskTime: { 1: 0, 2: 0 }, autoSwitched: false });
  };

  /* Teslim: kaydı writingExams'e ekle, değerlendirme ekranına geç */
  const finish = (timeUp) => {
    update(d => {
      const w = d.writingWip; if (!w || w.status !== 'running') return d;
      const n = Date.now();
      const closed = closeSegment(w, n);
      const m = MODE_BY_ID[w.mode];
      const limitSeconds = m.total * 60;
      const total = Math.min(limitSeconds, elapsedOf(w, n));
      const tasks = {};
      m.tasks.forEach(t => {
        const p = promptOf(t, t === 1 ? w.t1 : w.t2);
        tasks[t] = { promptId: p.id, title: p.title, kind: p.kind, text: w.texts[t] || '', words: wordCount(w.texts[t] || ''), seconds: Math.min(limitSeconds, closed.taskTime[t] || 0), scores: {}, checklist: {} };
      });
      const exam = { id: w.id, ts: n, date: todayStr(), mode: w.mode, overtime: !!timeUp, totalSeconds: total, limitSeconds, tasks, band: null };
      return { ...d, writingExams: [...(d.writingExams || []).filter(e => e.id !== exam.id), exam], writingWip: { id: w.id, status: 'review' } };
    });
    toast(timeUp ? 'Süre doldu — sınav otomatik teslim edildi' : 'Sınav teslim edildi');
  };

  /* Sayfa yenilendiğinde süre zaten dolmuşsa teslim et */
  useEffect(() => {
    if (wip?.status === 'running') {
      const m = MODE_BY_ID[wip.mode];
      if (elapsedOf(wip, Date.now()) >= m.total * 60) finish(true);
    }
  }, []);

  const reviewExam = wip?.status === 'review' ? (data.writingExams || []).find(e => e.id === wip.id) : null;
  const tabs = [
    { id: 'exam', name: wip?.status === 'running' ? 'Sınav (devam ediyor)' : 'Sınav simülatörü', icon: 'Timer' },
    { id: 'history', name: `Sınav kayıtları (${(data.writingExams || []).length})`, icon: 'Archive' },
    { id: 'notes', name: 'Strateji notları', icon: 'Lightbulb' }
  ];

  return (
    <div className="space-y-4">
      <div><H2>IELTS Writing Sınav Simülatörü</H2><p className="text-mute max-w-[85ch]">Bilgisayar tabanlı (computer-delivered) IELTS Academic Writing arayüzü: bölünmüş ekran, tek 60 dakikalık sayaç, Part 1 ↔ Part 2 geçişi, Task 1’de gerçek grafikler. Sınav sonunda metnini yapay zekâya puanlatabilir ya da 4 resmi kriterle kendin değerlendirebilirsin.</p></div>
      <SubTabs tabs={tabs} value={tab} onChange={setWsub} />
      {tab === 'exam' && (
        wip?.status === 'running' ? (
          <>
            <Card className="p-4 sm:p-5 flex flex-wrap items-center gap-3">
              <Ic n="Timer" className="text-accent" />
              <div className="flex-1 min-w-[200px]"><b>Devam eden bir sınavın var.</b> <span className="text-mute">{MODE_BY_ID[wip.mode].name}</span></div>
              <Btn kind="danger" onClick={() => { if (window.confirm('Devam eden sınav kaydedilmeden silinsin mi?')) setWip(null); }}><Ic n="Trash2" />Vazgeç</Btn>
            </Card>
            <ExamScreen wip={wip} setWip={setWip} finish={finish} toast={toast} />
          </>
        ) : reviewExam ? (
          <ExamReview data={data} exam={reviewExam} update={update} toast={toast} targetBand={data.profile.targetBand} onClose={() => { setWip(null); setWsub('history'); }} />
        ) : <ExamSetup onStart={start} data={data} />
      )}
      {tab === 'history' && <ExamHistory data={data} update={update} toast={toast} />}
      {tab === 'notes' && <StudyNotes data={data} update={update} sections={['writing', 'grammar']} />}
    </div>
  );
};
