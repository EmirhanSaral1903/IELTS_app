/* ReadingMock.jsx — Tam Reading denemesi: 3 metin, tek sayaç (gerçek sınavda 60 dk), sonunda resmi tabloyla band
   Devam eden deneme data.readingMockWip içinde tutulur: sayfa yenilense de cevaplar kaybolmaz,
   süre gerçek saatle akar (bitiş zamanı kaydedilir). Süre dolunca otomatik teslim edilir.
   Sonuç data.readingMocks'a, her metin ayrıca practiceLog'a, yanlışlar hata defterine yazılır. */
import React, { useState, useEffect, useRef } from 'react';
import { READING_BANDS, toBand, scaleTo40 } from '../data/practice.js';
import { ALL_READING, READING_BY_ID } from '../data/reading/index.js';
import { todayStr, uid, fmtDate, fmtBand, isCorrect, Ic, Btn, Card, Label, Select, Pill, Empty } from '../lib/core.jsx';
import { addMistake } from '../lib/srs.js';
import { QuestionSet } from './ReadingLab.jsx';

/* Deneme türleri: kademeli (gerçek sınav gibi kolaydan zora) veya tek seviye */
export const MOCK_MODES = [
  { id: 'mix', name: 'Kademeli · B2 → C1 → C2', levels: ['B2', 'C1', 'C2'], desc: 'Gerçek sınav gibi: metinler giderek zorlaşır (~35 soru).' },
  { id: 'C2', name: 'C2 · 3 ileri akademik metin', levels: ['C2', 'C2', 'C2'], desc: 'En zor seviye, 39 soru (Band 8+ hedefi).' },
  { id: 'C1', name: 'C1 · 3 akademik metin', levels: ['C1', 'C1', 'C1'], desc: '~36 soru (Band 6.5–7.5 hedefi).' },
  { id: 'B2', name: 'B2 · 3 orta-üstü metin', levels: ['B2', 'B2', 'B2'], desc: '~30 soru, süre orantılı kısaltılır.' },
  { id: 'B1', name: 'B1 · 3 orta seviye metin', levels: ['B1', 'B1', 'B1'], desc: '24 soru, süre orantılı kısaltılır.' }
];
const MODE_BY_ID = Object.fromEntries(MOCK_MODES.map(m => [m.id, m]));
const defaultMode = (level) => (['C1', 'C2'].includes(level) ? 'mix' : level === 'B2' ? 'B2' : 'B1');

/* 40 soruya yakın denemelerde gerçek süre (60 dk); daha az soruda soru başına 1.5 dk */
export const mockMinutes = (totalQ) => (totalQ >= 34 ? 60 : Math.max(20, Math.round(totalQ * 1.5)));

/* Seviye başına: önce hiç çözülmemiş ve daha önce denemede kullanılmamış metinler, rastgele */
const pickSets = (levels, data) => {
  const solved = new Set((data.practiceLog || []).filter(p => p.kind === 'reading').map(p => p.setId));
  const inMocks = new Set((data.readingMocks || []).flatMap(m => m.setIds || []));
  const chosen = [];
  for (const lv of levels) {
    const pool = ALL_READING.filter(s => s.lv === lv && !chosen.includes(s.id));
    const fresh = pool.filter(s => !solved.has(s.id) && !inMocks.has(s.id));
    const notMock = pool.filter(s => !inMocks.has(s.id));
    const from = fresh.length ? fresh : notMock.length ? notMock : pool;
    if (from.length) chosen.push(from[Math.floor(Math.random() * from.length)].id);
  }
  return chosen;
};

const scoreOf = (setIds, answers) => {
  const perSet = setIds.map(id => {
    const s = READING_BY_ID[id];
    const correct = s.questions.filter(q => isCorrect(answers?.[id]?.[q.id], s.answerKey?.[q.id])).length;
    return { setId: id, title: s.title, lv: s.lv, correct, total: s.questions.length };
  });
  const correct = perSet.reduce((a, x) => a + x.correct, 0);
  const total = perSet.reduce((a, x) => a + x.total, 0);
  const raw40 = scaleTo40(correct, total);
  return { perSet, correct, total, raw40, band: toBand(raw40, READING_BANDS) };
};

const fmtClock = (sec) => { const s = Math.max(0, Math.ceil(sec)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const startNos = (setIds) => { let n = 1; return setIds.map(id => { const k = n; n += READING_BY_ID[id].questions.length; return k; }); };

/* =========================================================
   KURULUM + GEÇMİŞ
   ========================================================= */
const MockSetup = ({ data, onStart, openReview }) => {
  const [mode, setMode] = useState(defaultMode(data.profile?.level));
  const m = MODE_BY_ID[mode];
  const qEstimate = m.levels.reduce((a, lv) => a + (ALL_READING.find(s => s.lv === lv)?.questions.length || 0), 0);
  const mocks = [...(data.readingMocks || [])].sort((a, b) => b.ts - a.ts);
  return (
    <div className="space-y-4">
      <Card className="p-4 sm:p-6">
        <h3 className="font-display font-extrabold text-[24px] mb-1">Tam Reading denemesi</h3>
        <p className="text-[15px] text-mute mb-4 max-w-[80ch]">Gerçek IELTS Academic Reading gibi: <b className="text-ink">3 metin, tek sayaç</b>, metinler arasında serbestçe gezinirsin. Cevaplar sınav bitene kadar gösterilmez; sonunda doğru sayın 40 soruya ölçeklenir ve resmi dönüşüm tablosuyla band hesaplanır. Sayfa yenilense de kaldığın yerden devam edersin; süre dolunca otomatik teslim edilir.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2" role="radiogroup" aria-label="Deneme türü">
          {MOCK_MODES.map(x => {
            const on = x.id === mode;
            return (
              <button key={x.id} type="button" role="radio" aria-checked={on} onClick={() => setMode(x.id)}
                className={`text-left rounded-xl border p-3 min-h-[76px] ${on ? 'border-ink bg-ink text-bg' : 'border-line bg-card hover:bg-soft'}`}>
                <div className="font-display font-extrabold text-[18px] leading-tight">{x.name}</div>
                <div className={`text-[13px] mt-1 leading-snug ${on ? 'opacity-85' : 'text-mute'}`}>{x.desc}</div>
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap items-center gap-3 mt-5">
          <Btn kind="primary" className="!min-h-[52px] !px-6 text-[17px]" onClick={() => onStart(mode)}><Ic n="Play" />Denemeyi başlat</Btn>
          <span className="text-[14px] text-mute">≈{qEstimate} soru · {mockMinutes(qEstimate)} dakika · önce çözmediğin metinler seçilir</span>
        </div>
      </Card>

      <Card className="p-4 sm:p-5">
        <h3 className="font-display font-extrabold text-[22px] mb-2">Deneme geçmişi</h3>
        {mocks.length ? (
          <ul className="divide-y divide-line">
            {mocks.map(x => (
              <li key={x.id} className="flex flex-wrap items-center gap-3 py-2.5">
                <div className="font-display font-extrabold text-[30px] w-14 text-accent">{fmtBand(x.band)}</div>
                <div className="flex-1 min-w-[200px]">
                  <div className="font-semibold">{MODE_BY_ID[x.mode]?.name || x.mode}</div>
                  <div className="text-[13px] text-mute">{fmtDate(x.date)} · {x.correct}/{x.total} doğru ({x.raw40}/40) · {fmtClock(x.seconds)} dk</div>
                </div>
                <Btn className="!min-h-[38px]" onClick={() => openReview(x.id)}><Ic n="Eye" size={16} />İncele</Btn>
              </li>
            ))}
          </ul>
        ) : <Empty icon="ClipboardList">Henüz tam deneme yapmadın. İlk denemen başlangıç seviyeni gösterir.</Empty>}
      </Card>
    </div>
  );
};

/* =========================================================
   SINAV EKRANI
   ========================================================= */
const MockExam = ({ wip, setWip, submit }) => {
  const [now, setNow] = useState(Date.now());
  const submitted = useRef(false);
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const left = (wip.deadline - now) / 1000;
  useEffect(() => { if (left <= 0 && !submitted.current) { submitted.current = true; submit(true); } }, [left <= 0]);

  const cur = Math.min(wip.cur || 0, wip.setIds.length - 1);
  const set = READING_BY_ID[wip.setIds[cur]];
  const starts = startNos(wip.setIds);
  const answers = wip.answers?.[set.id] || {};
  const setAnswers = (fn) => setWip(w => ({ ...w, answers: { ...w.answers, [set.id]: typeof fn === 'function' ? fn(w.answers?.[set.id] || {}) : fn } }));
  const answeredOf = (id) => READING_BY_ID[id].questions.filter(q => (wip.answers?.[id] || {})[q.id]).length;
  const totalQ = wip.setIds.reduce((a, id) => a + READING_BY_ID[id].questions.length, 0);
  const answeredAll = wip.setIds.reduce((a, id) => a + answeredOf(id), 0);
  const go = (i) => { setWip(w => ({ ...w, cur: i })); window.scrollTo({ top: 0 }); };
  const paras = String(set.content || '').split(/\n\s*\n/);

  return (
    <div className="space-y-3">
      <Card className="p-2.5 sm:p-3 sticky top-[64px] z-20 flex flex-wrap items-center gap-2">
        <div className="flex flex-wrap gap-1.5 flex-1">
          {wip.setIds.map((id, i) => {
            const s = READING_BY_ID[id];
            const n = answeredOf(id);
            return (
              <button key={id} onClick={() => go(i)} aria-current={i === cur ? 'step' : undefined}
                className={`rounded-lg border px-3 min-h-[44px] text-left ${i === cur ? 'border-ink bg-ink text-bg' : 'border-line bg-card hover:bg-soft'}`}>
                <div className="font-bold text-[14px] leading-tight">Bölüm {i + 1}</div>
                <div className={`text-[12px] tabular-nums ${i === cur ? 'opacity-80' : 'text-mute'}`}>{starts[i]}–{starts[i] + s.questions.length - 1} · {n}/{s.questions.length}</div>
              </button>
            );
          })}
        </div>
        <div className={`font-display font-extrabold text-[28px] tabular-nums px-2 ${left < 300 ? 'text-accent' : ''}`} role="timer" aria-label="Kalan süre">{fmtClock(left)}</div>
        <Btn kind="primary" onClick={() => { if (window.confirm(`${answeredAll}/${totalQ} soru cevaplandı. Denemeyi teslim etmek istiyor musun?`)) { submitted.current = true; submit(false); } }}><Ic n="Send" />Teslim et</Btn>
      </Card>

      <div className="grid lg:grid-cols-2 gap-4 items-start">
        <Card className="p-4 sm:p-5 lg:sticky lg:top-[150px] lg:max-h-[calc(100vh-170px)] overflow-auto">
          <div className="text-[13px] text-mute font-semibold">Reading Passage {cur + 1}</div>
          <h3 className="font-display font-extrabold text-[26px] mb-3">{set.title}</h3>
          <div className="passage text-[17px] leading-[1.7] serif">{paras.map((p, i) => <p key={i}>{p}</p>)}</div>
        </Card>
        <Card className="p-4 sm:p-5">
          <div className="text-[14px] text-mute mb-3">Sorular {starts[cur]}–{starts[cur] + set.questions.length - 1}</div>
          <QuestionSet set={set} answers={answers} setAnswers={setAnswers} checked={false} startNo={starts[cur]} />
          <div className="flex flex-wrap justify-between gap-2 mt-5 pt-4 border-t border-line">
            <Btn onClick={() => go(cur - 1)} disabled={cur === 0}><Ic n="ChevronLeft" />Önceki bölüm</Btn>
            {cur < wip.setIds.length - 1
              ? <Btn kind="ink" onClick={() => go(cur + 1)}>Sonraki bölüm<Ic n="ChevronRight" /></Btn>
              : <span className="text-[14px] text-mute self-center">Son bölüm · {answeredAll}/{totalQ} cevaplandı</span>}
          </div>
        </Card>
      </div>
    </div>
  );
};

/* =========================================================
   SONUÇ / İNCELEME
   ========================================================= */
const MockReview = ({ mock, data, update, toast, onClose }) => {
  const [open, setOpen] = useState(0);
  const [showText, setShowText] = useState(false);
  const starts = startNos(mock.setIds);
  const lastW = [...(data.writingExams || [])].sort((a, b) => b.ts - a.ts).map(e => e.band ?? e.ai?.band).find(b => b != null);
  const [w, setW] = useState(lastW ?? 6);
  const added = (data.mocks || []).some(m => m.readingMockId === mock.id);
  const bandOpts = []; for (let b = 9; b >= 1; b -= 0.5) bandOpts.push(b);
  const addToScores = () => {
    update(d => ({ ...d, mocks: [...d.mocks, { id: uid(), date: mock.date, R: mock.band, W: Number(w), readingMockId: mock.id }] }));
    toast('Deneme skorlarına eklendi (Dashboard grafiği)');
  };
  const set = READING_BY_ID[mock.setIds[open]];

  return (
    <div className="space-y-4">
      <Card className="p-4 sm:p-5 bg-ink text-bg border-ink">
        <div className="flex flex-wrap items-center gap-5">
          <div><div className="text-[13px] opacity-75">Reading bandı</div><div className="font-display font-extrabold text-[60px] leading-none">{fmtBand(mock.band)}</div></div>
          <div className="flex-1 min-w-[220px] text-[15px] leading-snug">
            <b>{mock.correct}/{mock.total} doğru</b> → 40 soruda {mock.raw40} · {MODE_BY_ID[mock.mode]?.name}<br />
            <span className="opacity-80">{fmtDate(mock.date)} · süre {fmtClock(mock.seconds)} / {mock.minutes}:00{mock.timeUp ? ' · süre doldu, otomatik teslim' : ''}</span>
          </div>
          <Btn onClick={onClose} className="!bg-bg !text-ink"><Ic n="Check" />Bitti</Btn>
        </div>
        <div className="grid sm:grid-cols-3 gap-2 mt-4">
          {mock.perSet.map((p, i) => (
            <div key={p.setId} className="rounded-lg bg-bg/10 p-2.5">
              <div className="text-[12px] opacity-75">Bölüm {i + 1} · {p.lv}</div>
              <div className="font-semibold leading-tight truncate">{p.title}</div>
              <div className="font-display font-extrabold text-[22px] tabular-nums">{p.correct}/{p.total}</div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-4 flex flex-wrap items-end gap-3">
        <div className="flex-1 min-w-[220px]">
          <div className="font-semibold">Dashboard’daki deneme skorlarına ekle</div>
          <div className="text-[13px] text-mute">Grafik Reading + Writing ortalamasını gösterir; Writing için son sınav bandın önerildi.</div>
        </div>
        <div><Label htmlFor="mw">Writing</Label><Select id="mw" value={w} onChange={e => setW(Number(e.target.value))} disabled={added}>{bandOpts.map(b => <option key={b} value={b}>{fmtBand(b)}</option>)}</Select></div>
        <Btn kind={added ? undefined : 'ink'} disabled={added} onClick={addToScores}><Ic n={added ? 'Check' : 'Plus'} />{added ? 'Eklendi' : `R ${fmtBand(mock.band)} ekle`}</Btn>
      </Card>

      <div className="flex flex-wrap gap-2">
        {mock.setIds.map((id, i) => (
          <button key={id} onClick={() => { setOpen(i); setShowText(false); }} aria-pressed={i === open} className={`rounded-lg border px-3 min-h-[44px] font-semibold ${i === open ? 'border-ink bg-ink text-bg' : 'border-line bg-card hover:bg-soft'}`}>Bölüm {i + 1} · {mock.perSet[i].correct}/{mock.perSet[i].total}</button>
        ))}
      </div>
      {set ? (
        <Card className="p-4 sm:p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
            <h3 className="font-display font-extrabold text-[24px]">{set.title}</h3>
            <button className="underline text-mute hover:text-ink min-h-[40px] text-[14px]" onClick={() => setShowText(v => !v)}>{showText ? 'Metni gizle' : 'Metni göster'}</button>
          </div>
          {showText && <div className="passage text-[16px] leading-[1.7] serif bg-soft rounded-lg p-3 mb-4">{String(set.content || '').split(/\n\s*\n/).map((p, i) => <p key={i}>{p}</p>)}</div>}
          <QuestionSet set={set} answers={mock.answers?.[set.id] || {}} setAnswers={() => {}} checked startNo={starts[open]} />
        </Card>
      ) : <Empty>Bu metin artık bulunamıyor.</Empty>}
      <p className="text-[13px] text-mute">Yanlış yaptığın sorular <b>Hata Defteri</b>’ne eklendi; birkaç gün arayla yeniden sorulacak.</p>
    </div>
  );
};

/* =========================================================
   KABUK
   ========================================================= */
export const ReadingMock = ({ data, update, toast }) => {
  const wip = data.readingMockWip;
  const [reviewId, setReviewId] = useState(null);
  const setWip = (fn) => update(d => ({ ...d, readingMockWip: typeof fn === 'function' ? (d.readingMockWip ? fn(d.readingMockWip) : null) : fn }));

  const start = (mode) => {
    const setIds = pickSets(MODE_BY_ID[mode].levels, data);
    if (setIds.length < 3) { toast('Bu seviyede yeterli metin yok'); return; }
    const totalQ = setIds.reduce((a, id) => a + READING_BY_ID[id].questions.length, 0);
    const minutes = mockMinutes(totalQ);
    const now = Date.now();
    setWip({ id: uid(), mode, setIds, answers: {}, cur: 0, startedAt: now, deadline: now + minutes * 60000, minutes });
    setReviewId(null);
    window.scrollTo({ top: 0 });
  };

  const submit = (timeUp) => {
    const w = data.readingMockWip;
    if (!w) return;
    const sc = scoreOf(w.setIds, w.answers);
    const seconds = Math.min(w.minutes * 60, Math.round((Date.now() - w.startedAt) / 1000));
    const mock = { id: w.id, ts: Date.now(), date: todayStr(), mode: w.mode, setIds: w.setIds, answers: w.answers, minutes: w.minutes, seconds, timeUp: !!timeUp, ...sc };
    update(d => {
      let mistakes = d.mistakes || [];
      w.setIds.forEach(id => {
        const s = READING_BY_ID[id];
        s.questions.forEach(q => { if (!isCorrect(w.answers?.[id]?.[q.id], s.answerKey?.[q.id])) mistakes = addMistake(mistakes, { kind: 'reading', qid: q.id, setId: id }); });
      });
      const logs = sc.perSet.map(p => ({ id: uid(), kind: 'reading', setId: p.setId, level: READING_BY_ID[p.setId].level, title: p.title, correct: p.correct, total: p.total, pct: Math.round(p.correct / p.total * 100), band: toBand(scaleTo40(p.correct, p.total), READING_BANDS), date: mock.date, mock: mock.id }));
      return { ...d, readingMocks: [...(d.readingMocks || []), mock].slice(-50), readingMockWip: null, practiceLog: [...d.practiceLog, ...logs].slice(-100), mistakes };
    });
    setReviewId(mock.id);
    toast(timeUp ? `Süre doldu · Reading bandı ${fmtBand(sc.band)}` : `Deneme teslim edildi · Reading bandı ${fmtBand(sc.band)}`);
    window.scrollTo({ top: 0 });
  };

  if (wip) return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[14px]">
        <span className="text-mute">{MODE_BY_ID[wip.mode]?.name} · süre gerçek saatle akar; sayfadan çıksan da devam eder</span>
        <button className="underline text-mute hover:text-bad min-h-[40px]" onClick={() => { if (window.confirm('Deneme kaydedilmeden silinsin mi?')) setWip(null); }}>Denemeden vazgeç</button>
      </div>
      <MockExam wip={wip} setWip={setWip} submit={submit} />
    </div>
  );
  const review = reviewId && (data.readingMocks || []).find(m => m.id === reviewId);
  if (review) return <MockReview mock={review} data={data} update={update} toast={toast} onClose={() => setReviewId(null)} />;
  return <MockSetup data={data} onStart={start} openReview={setReviewId} />;
};
