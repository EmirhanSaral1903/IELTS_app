/* GrammarTest.jsx — özelleştirilebilir test oluşturucu, soru çözücü ve sonuç ekranı */
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Ic, Btn, Card, Label, Input, Select, Pill, Empty, uid, todayStr } from '../../lib/core.jsx';
import { LEVELS, MODES, TOPIC_BY_ID, buildPool, shuffle, checkAnswer, correctText, answerLabel, recordAnswer } from '../../lib/grammar.js';

const COUNTS = [5, 10, 15, 20, 30, 'all'];

/* Yeni test nesnesi: seçenek sıraları her test için karıştırılır */
export const makeQuiz = (questions, meta) => ({
  id: uid(), questions, meta, idx: 0, answers: {}, done: false, startedAt: Date.now(),
  perm: Object.fromEntries(questions.filter(q => q.type === 'mcq').map(q => [q.id, shuffle(q.options.map((_, i) => i))]))
});

/* ---------------- Test oluşturucu ---------------- */
export const TestBuilder = ({ data, update, startQuiz }) => {
  const prefs = data.grammarPrefs || {};
  const [levels, setLevels] = useState(() => new Set(prefs.levels || ['A1', 'A2', 'B1']));
  const [topics, setTopics] = useState(() => new Set(prefs.topics || LEVELS.filter(l => (prefs.levels || ['A1', 'A2', 'B1']).includes(l.id)).flatMap(l => l.topics.map(t => t.id))));
  const [mode, setMode] = useState(prefs.mode || 'all');
  const [count, setCount] = useState(prefs.count || 10);
  const [openLv, setOpenLv] = useState(null);

  const pool = useMemo(() => buildPool(data.grammarStats, [...topics], mode), [data.grammarStats, topics, mode]);
  const n = count === 'all' ? pool.length : Math.min(Number(count), pool.length);

  const toggleLevel = (id) => {
    const lv = LEVELS.find(l => l.id === id);
    const nl = new Set(levels), nt = new Set(topics);
    if (nl.has(id)) { nl.delete(id); lv.topics.forEach(t => nt.delete(t.id)); }
    else { nl.add(id); lv.topics.forEach(t => nt.add(t.id)); }
    setLevels(nl); setTopics(nt);
  };
  const toggleTopic = (id) => { const nt = new Set(topics); nt.has(id) ? nt.delete(id) : nt.add(id); setTopics(nt); };
  const setLevelTopics = (lv, on) => { const nt = new Set(topics); lv.topics.forEach(t => on ? nt.add(t.id) : nt.delete(t.id)); setTopics(nt); };
  const start = () => {
    update(d => ({ ...d, grammarPrefs: { levels: [...levels], topics: [...topics], mode, count } }));
    startQuiz(shuffle(pool).slice(0, n), { levels: [...levels], topics: [...topics], mode });
  };

  return (
    <div className="grid xl:grid-cols-[minmax(0,1fr)_340px] gap-4 items-start">
      <Card className="p-4 sm:p-5">
        <h3 className="font-display font-extrabold text-[22px] mb-1">1. Seviyeleri seç</h3>
        <p className="text-[14px] text-mute mb-3">Bir seviye seçildiğinde tüm konuları eklenir; aşağıdan konu konu daraltabilirsin.</p>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-5">
          {LEVELS.map(l => {
            const on = levels.has(l.id);
            const sel = l.topics.filter(t => topics.has(t.id)).length;
            return (
              <button key={l.id} onClick={() => toggleLevel(l.id)} aria-pressed={on} className={`rounded-xl border p-3 text-left ${on ? 'bg-ink text-bg border-ink' : 'bg-card border-line hover:bg-soft'}`}>
                <div className="flex items-center justify-between"><span className="font-display font-extrabold text-[24px]">{l.id}</span><Ic n={on ? 'CheckSquare' : 'Square'} size={18} /></div>
                <div className={`text-[13px] ${on ? 'opacity-80' : 'text-mute'}`}>{sel}/{l.topics.length} konu</div>
              </button>
            );
          })}
        </div>
        <h3 className="font-display font-extrabold text-[22px] mb-2">2. Konuları seç</h3>
        {!levels.size && <p className="text-mute text-[15px]">Önce en az bir seviye seç.</p>}
        <div className="space-y-2">
          {LEVELS.filter(l => levels.has(l.id)).map(l => {
            const sel = l.topics.filter(t => topics.has(t.id)).length;
            const open = openLv === l.id;
            return (
              <div key={l.id} className="border border-line rounded-lg">
                <div className="flex flex-wrap items-center gap-2 p-2">
                  <button onClick={() => setOpenLv(open ? null : l.id)} className="flex-1 flex items-center gap-2 text-left min-h-[40px] px-1 font-semibold">
                    <Ic n={open ? 'ChevronDown' : 'ChevronRight'} size={18} />{l.name}<span className="text-mute font-normal text-[14px]">· {sel}/{l.topics.length} seçili</span>
                  </button>
                  <button className="text-[14px] underline px-2 min-h-[36px]" onClick={() => setLevelTopics(l, true)}>Tümü</button>
                  <button className="text-[14px] underline px-2 min-h-[36px]" onClick={() => setLevelTopics(l, false)}>Hiçbiri</button>
                </div>
                {open && (
                  <ul className="grid md:grid-cols-2 gap-x-3 px-2 pb-2">
                    {l.topics.map(t => (
                      <li key={t.id}>
                        <label className="flex items-start gap-2 py-1.5 px-1 rounded hover:bg-soft cursor-pointer min-h-[40px]">
                          <input type="checkbox" checked={topics.has(t.id)} onChange={() => toggleTopic(t.id)} className="w-5 h-5 mt-0.5 accent-[var(--accent)] shrink-0" />
                          <span className="text-[15px] leading-snug">{t.t}<span className="text-mute text-[13px]"> · {t.qs.length} soru</span></span>
                        </label>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </Card>

      <Card className="p-4 sm:p-5 xl:sticky xl:top-[84px] space-y-4">
        <div>
          <h3 className="font-display font-extrabold text-[22px] mb-2">3. Soru türü</h3>
          <div className="space-y-1">
            {MODES.map(m => (
              <label key={m.id} className="flex items-center gap-2 min-h-[40px] px-2 rounded-lg hover:bg-soft cursor-pointer">
                <input type="radio" name="gmode" value={m.id} checked={mode === m.id} onChange={() => setMode(m.id)} className="w-5 h-5 accent-[var(--accent)]" />
                <span className="text-[15px]">{m.name}</span>
              </label>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-display font-extrabold text-[22px] mb-2">4. Soru sayısı</h3>
          <div className="grid grid-cols-3 gap-2">
            {COUNTS.map(c => (
              <button key={c} onClick={() => setCount(c)} aria-pressed={count === c} className={`min-h-[44px] rounded-lg border font-semibold ${count === c ? 'bg-ink text-bg border-ink' : 'border-line bg-card hover:bg-soft'}`}>{c === 'all' ? 'Tümü' : c}</button>
            ))}
          </div>
        </div>
        <div className="bg-soft rounded-lg p-3 text-[15px]">
          <div className="flex justify-between"><span>Seçili konu</span><b className="tabular-nums">{topics.size}</b></div>
          <div className="flex justify-between"><span>Havuzdaki soru</span><b className="tabular-nums">{pool.length}</b></div>
          <div className="flex justify-between"><span>Testteki soru</span><b className="tabular-nums">{n}</b></div>
          {count !== 'all' && pool.length > 0 && pool.length < Number(count) && <div className="text-[13px] text-mute mt-1">Havuzda {count} soru yok; tüm {pool.length} soru sorulacak.</div>}
        </div>
        <Btn kind="primary" className="w-full" disabled={!n} onClick={start}><Ic n="Play" />Testi başlat</Btn>
        {!pool.length && topics.size > 0 && <p className="text-[13px] text-mute">Bu filtrede soru kalmadı. Soru türünü “Karışık” yapmayı dene.</p>}
      </Card>
    </div>
  );
};

/* ---------------- Soru çözücü ---------------- */
export const QuizRunner = ({ quiz, setQuiz, update, startQuiz, openTopic, goStats }) => {
  const q = quiz.questions[quiz.idx];
  const rec = q ? quiz.answers[q.id] : null;
  const [sel, setSel] = useState(null);
  const inputRef = useRef(null);
  useEffect(() => { setSel(null); if (q?.type === 'gap') setTimeout(() => inputRef.current?.focus(), 30); }, [quiz.idx, quiz.done]);

  const answeredCount = Object.keys(quiz.answers).length;
  const correctCount = Object.values(quiz.answers).filter(a => a.ok).length;

  const check = () => {
    if (!q || rec || sel == null || sel === '') return;
    const ok = checkAnswer(q, sel);
    update(d => recordAnswer(d, q, ok, sel));
    setQuiz(z => ({ ...z, answers: { ...z.answers, [q.id]: { given: sel, ok } } }));
  };
  const finish = () => {
    const answered = Object.keys(quiz.answers).length;
    if (answered) {
      const correct = Object.values(quiz.answers).filter(a => a.ok).length;
      const session = { id: quiz.id, ts: Date.now(), date: todayStr(), levels: quiz.meta.levels || [], topics: quiz.meta.topics || [], mode: quiz.meta.mode, total: answered, correct };
      update(d => ({ ...d, grammarSessions: [...(d.grammarSessions || []).filter(s => s.id !== session.id), session].slice(-100) }));
    }
    setQuiz(z => ({ ...z, done: true }));
  };
  const next = () => { if (quiz.idx >= quiz.questions.length - 1) finish(); else setQuiz(z => ({ ...z, idx: z.idx + 1 })); };

  useEffect(() => {
    if (quiz.done || !q) return;
    const h = (e) => {
      if (e.key === 'Enter') { e.preventDefault(); rec ? next() : check(); }
      else if (q.type === 'mcq' && !rec && /^[1-9]$/.test(e.key) && e.target.tagName !== 'INPUT') {
        const k = Number(e.key) - 1; const order = quiz.perm[q.id] || q.options.map((_, i) => i);
        if (k < order.length) setSel(order[k]);
      }
    };
    window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h);
  });

  if (quiz.done) return <QuizResults quiz={quiz} setQuiz={setQuiz} startQuiz={startQuiz} openTopic={openTopic} goStats={goStats} />;
  if (!q) return <Empty>Soru yok.</Empty>;
  const order = q.type === 'mcq' ? (quiz.perm[q.id] || q.options.map((_, i) => i)) : [];
  const topic = TOPIC_BY_ID[q.topicId];

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex-1 min-w-[180px]">
          <div className="flex justify-between text-[14px] mb-1"><span className="font-semibold">Soru {quiz.idx + 1} / {quiz.questions.length}</span><span className="tabular-nums text-mute">{correctCount} doğru · {answeredCount - correctCount} yanlış</span></div>
          <div className="h-2 rounded-full bg-soft overflow-hidden"><div className="h-full bg-accent" style={{ width: `${(quiz.idx + (rec ? 1 : 0)) / quiz.questions.length * 100}%` }} /></div>
        </div>
        <Btn onClick={finish}><Ic n="Flag" />Testi bitir</Btn>
      </div>
      <Card className="p-4 sm:p-6">
        <div className="flex flex-wrap items-center gap-2 mb-3"><Pill tone="accent">{q.level}</Pill><span className="text-[14px] text-mute">{topic?.t}</span></div>
        <p className="serif text-[22px] sm:text-[24px] leading-snug mb-5">{q.prompt}</p>
        {q.type === 'mcq' ? (
          <div className="space-y-2">
            {order.map((oi, k) => {
              const isSel = sel === oi || rec?.given === oi;
              const isRight = rec && oi === q.answer;
              const isWrongSel = rec && isSel && !rec.ok;
              return (
                <button key={oi} disabled={!!rec} onClick={() => setSel(oi)} aria-pressed={isSel}
                  className={`w-full flex items-center gap-3 text-left px-4 py-3 rounded-xl border-2 min-h-[52px] text-[17px] transition ${isRight ? 'border-ok bg-oksoft' : isWrongSel ? 'border-bad bg-badsoft' : isSel ? 'border-ink bg-soft' : 'border-line hover:bg-soft'}`}>
                  <span className="w-7 h-7 rounded-full border border-current grid place-items-center text-[13px] font-bold shrink-0">{k + 1}</span>
                  <span className="flex-1">{q.options[oi]}</span>
                  {isRight && <Ic n="Check" className="text-ok" />}{isWrongSel && <Ic n="X" className="text-bad" />}
                </button>
              );
            })}
          </div>
        ) : (
          <div>
            <Label htmlFor="gapans">Cevabını yaz</Label>
            <input id="gapans" ref={inputRef} autoComplete="off" autoCapitalize="off" spellCheck={false} disabled={!!rec} value={rec ? rec.given : (sel ?? '')} onChange={e => setSel(e.target.value)}
              className={`w-full max-w-md min-h-[48px] px-3 rounded-lg border-2 text-[18px] text-ink ${rec ? (rec.ok ? 'border-ok bg-oksoft' : 'border-bad bg-badsoft') : 'border-line bg-card'}`} />
          </div>
        )}

        {rec && (
          <div className={`mt-5 rounded-xl p-4 ${rec.ok ? 'bg-oksoft' : 'bg-badsoft'}`}>
            <div className="flex items-center gap-2 font-display font-extrabold text-[22px]"><Ic n={rec.ok ? 'CheckCircle2' : 'XCircle'} className={rec.ok ? 'text-ok' : 'text-bad'} />{rec.ok ? 'Doğru!' : 'Yanlış'}</div>
            {!rec.ok && <div className="mt-1">Senin cevabın: <s className="opacity-80">{answerLabel(q, rec.given)}</s></div>}
            {!rec.ok && <div className="mt-0.5">Doğru cevap: <b>{correctText(q)}</b>{q.type === 'gap' && q.answer.includes('|') && <span className="text-mute"> (kabul edilenler: {q.answer.split('|').join(', ')})</span>}</div>}
            {q.explanation && <div className="mt-3 pt-3 border-t border-line leading-relaxed"><b className="mr-1">Neden?</b>{q.explanation}</div>}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 mt-5">
          <span className="text-[13px] text-mute">{q.type === 'mcq' ? 'Klavye: 1–4 seç, Enter kontrol et' : 'Enter ile kontrol et'}</span>
          {rec
            ? <Btn kind="ink" onClick={next}>{quiz.idx >= quiz.questions.length - 1 ? 'Sonuçları gör' : 'Sonraki soru'}<Ic n="ChevronRight" /></Btn>
            : <Btn kind="primary" disabled={sel == null || sel === ''} onClick={check}><Ic n="Check" />Kontrol et</Btn>}
        </div>
      </Card>
    </div>
  );
};

/* ---------------- Sonuç ekranı ---------------- */
const QuizResults = ({ quiz, setQuiz, startQuiz, openTopic, goStats }) => {
  const answered = quiz.questions.filter(q => quiz.answers[q.id]);
  const correct = answered.filter(q => quiz.answers[q.id].ok);
  const wrong = answered.filter(q => !quiz.answers[q.id].ok);
  const pct = answered.length ? Math.round(correct.length / answered.length * 100) : 0;
  const byTopic = {};
  answered.forEach(q => { const b = byTopic[q.topicId] || (byTopic[q.topicId] = { c: 0, t: 0 }); b.t += 1; if (quiz.answers[q.id].ok) b.c += 1; });
  const rows = Object.entries(byTopic).sort((a, b) => (a[1].c / a[1].t) - (b[1].c / b[1].t));
  const verdict = pct >= 90 ? 'Mükemmel' : pct >= 75 ? 'Çok iyi' : pct >= 50 ? 'Gelişiyor' : 'Tekrar gerekli';

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <Card className="p-0 overflow-hidden">
        <div className="bg-ink text-bg p-5 sm:p-6 flex flex-wrap items-center gap-5">
          <div className="font-display font-extrabold text-[64px] leading-none tabular-nums">%{pct}</div>
          <div className="flex-1 min-w-[180px]">
            <div className="font-display font-extrabold text-[28px]">{verdict}</div>
            <div className="opacity-80">{correct.length} doğru · {wrong.length} yanlış · {quiz.questions.length - answered.length} boş</div>
          </div>
        </div>
        <div className="p-4 sm:p-5 flex flex-wrap gap-2">
          {wrong.length > 0 && <Btn kind="primary" onClick={() => startQuiz(shuffle(wrong), { ...quiz.meta, mode: 'retry' })}><Ic n="RotateCcw" />Yanlışları tekrar çöz ({wrong.length})</Btn>}
          <Btn kind="ink" onClick={() => setQuiz(null)}><Ic n="Plus" />Yeni test</Btn>
          <Btn onClick={goStats}><Ic n="BarChart3" />İstatistikler</Btn>
        </div>
      </Card>

      {rows.length > 0 && (
        <Card className="p-4 sm:p-5">
          <h3 className="font-display font-extrabold text-[22px] mb-3">Konu bazlı sonuç</h3>
          <div className="space-y-2">
            {rows.map(([tid, b]) => (
              <button key={tid} onClick={() => openTopic(tid)} className="w-full grid grid-cols-[minmax(0,1fr)_120px_auto] items-center gap-3 text-left min-h-[40px] hover:opacity-80">
                <span className="truncate"><span className="text-mute text-[13px] mr-1">{TOPIC_BY_ID[tid]?.level}</span>{TOPIC_BY_ID[tid]?.t}</span>
                <span className="h-2.5 rounded-full bg-soft overflow-hidden"><span className={`block h-full ${b.c / b.t >= 0.75 ? 'bg-ok' : b.c / b.t >= 0.5 ? 'bg-ink' : 'bg-bad'}`} style={{ width: `${b.c / b.t * 100}%` }} /></span>
                <span className="tabular-nums text-[14px] whitespace-nowrap">{b.c}/{b.t}</span>
              </button>
            ))}
          </div>
        </Card>
      )}

      <Card className="p-4 sm:p-5">
        <h3 className="font-display font-extrabold text-[22px] mb-3">Cevap anahtarı</h3>
        <ol className="space-y-3">
          {quiz.questions.map((q, i) => {
            const a = quiz.answers[q.id];
            return (
              <li key={q.id} className={`rounded-lg border p-3 ${!a ? 'border-line' : a.ok ? 'border-ok' : 'border-bad'}`}>
                <div className="flex gap-2">
                  <span className="font-display font-extrabold w-6 shrink-0">{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <div className="serif text-[17px]">{q.prompt}</div>
                    <div className="text-[14px] mt-1 flex flex-wrap gap-x-4">
                      <span>Senin cevabın: <b className={!a ? 'text-mute' : a.ok ? 'text-ok' : 'text-bad'}>{a ? answerLabel(q, a.given) : 'boş'}</b></span>
                      {(!a || !a.ok) && <span>Doğru: <b>{correctText(q)}</b></span>}
                    </div>
                    {q.explanation && <div className="text-[14px] text-mute mt-1">{q.explanation}</div>}
                  </div>
                  <Ic n={!a ? 'MinusCircle' : a.ok ? 'CheckCircle2' : 'XCircle'} className={`shrink-0 ${!a ? 'text-mute' : a.ok ? 'text-ok' : 'text-bad'}`} />
                </div>
              </li>
            );
          })}
        </ol>
      </Card>
    </div>
  );
};
