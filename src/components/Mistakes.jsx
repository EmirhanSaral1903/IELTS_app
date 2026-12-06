/* Mistakes.jsx — Hata Defteri: Grammar testlerinde, Reading'de ve Listening'de yanlış yapılan sorular ile AI'ın Writing/Speaking
   metinlerinde bulduğu hatalı cümleler aralıklı tekrarla (1 → 3 → 7 → 14 gün) yeniden sorulur; art arda 4 doğruda "öğrenildi" sayılır. */
import React, { useState, useEffect, useRef } from 'react';
import { QUESTION_BY_ID, TOPIC_BY_ID, checkAnswer, correctText, recordAnswer } from '../lib/grammar.js';
import { READING_BY_ID } from '../data/reading/index.js';
import { PART_BY_ID } from '../data/listening.js';
import { fmtDate, isCorrect, norm, Ic, Btn, Card, H2, Label, Pill, Empty } from '../lib/core.jsx';
import { dueMistakes, reviewMistake, addActivity, today, MISTAKE_DONE_BOX, MISTAKE_INTERVALS } from '../lib/srs.js';
import { QuestionSet } from './ReadingLab.jsx';

/* Kayıtla ilişkili soruyu bul (silinmiş içerik → null) */
const readingSetOf = (data, id) => READING_BY_ID[id] || (data.custom || []).find(c => c.type === 'reading' && c.id === id) || null;
export const KIND = { grammar: { name: 'Grammar', tone: 'accent' }, reading: { name: 'Reading', tone: 'hl' }, listening: { name: 'Listening', tone: 'hl' }, sentence: { name: 'Writing/Speaking', tone: 'ok' } };
export const resolveMistake = (data, m) => {
  if (m.kind === 'sentence') return m.original && m.corrected ? { q: { id: m.qid, prompt: m.original }, label: `AI geri bildirimi${m.src === 'writing' && m.srcLabel ? ` · ${m.srcLabel.replace(/^Writing\s*/, '')}` : ''}`, level: m.src === 'speaking' ? 'Speaking' : 'Writing' } : null;
  if (m.kind === 'grammar') {
    const q = QUESTION_BY_ID[m.qid];
    return q ? { q, label: TOPIC_BY_ID[q.topicId]?.t || 'Grammar', level: q.level } : null;
  }
  if (m.kind === 'listening') {
    const part = PART_BY_ID[m.setId];
    const q = part?.questions.find(x => x.id === m.qid);
    return q ? { q, set: part, label: part.fullTitle, level: `Part ${part.n}` } : null;
  }
  const set = readingSetOf(data, m.setId);
  const q = set?.questions.find(x => x.id === m.qid);
  return q ? { q, set, label: set.title, level: set.lv || 'Eklenen' } : null;
};
export const activeMistakes = (data) => (data.mistakes || []).filter(m => !m.resolved && resolveMistake(data, m));

/* ---------------- Grammar sorusu ---------------- */
const GrammarItem = ({ q, onAnswer, answered }) => {
  const [sel, setSel] = useState(null);
  const inputRef = useRef(null);
  useEffect(() => { setSel(null); if (q.type === 'gap') setTimeout(() => inputRef.current?.focus(), 30); }, [q.id]);
  const ok = answered ? answered.ok : null;
  return (
    <div>
      <p className="serif text-[21px] leading-snug mb-4">{q.prompt}</p>
      {q.type === 'mcq' ? (
        <div className="space-y-2">
          {q.options.map((o, oi) => {
            const isSel = answered ? answered.given === oi : sel === oi;
            const right = answered && oi === q.answer;
            const wrongSel = answered && isSel && !ok;
            return (
              <button key={oi} disabled={!!answered} onClick={() => setSel(oi)} aria-pressed={isSel}
                className={`w-full flex items-center gap-3 text-left px-4 py-3 rounded-xl border-2 min-h-[52px] text-[17px] ${right ? 'border-ok bg-oksoft' : wrongSel ? 'border-bad bg-badsoft' : isSel ? 'border-ink bg-soft' : 'border-line hover:bg-soft'}`}>
                <span className="flex-1">{o}</span>{right && <Ic n="Check" className="text-ok" />}{wrongSel && <Ic n="X" className="text-bad" />}
              </button>
            );
          })}
        </div>
      ) : (
        <div><Label htmlFor="mgap">Cevabını yaz</Label>
          <input id="mgap" ref={inputRef} autoComplete="off" autoCapitalize="off" spellCheck={false} disabled={!!answered} value={answered ? answered.given : (sel ?? '')} onChange={e => setSel(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !answered && sel) onAnswer(sel, checkAnswer(q, sel)); }}
            className={`w-full max-w-md min-h-[48px] px-3 rounded-lg border-2 text-[18px] text-ink ${answered ? (ok ? 'border-ok bg-oksoft' : 'border-bad bg-badsoft') : 'border-line bg-card'}`} />
        </div>
      )}
      {answered && (
        <div className={`mt-4 rounded-xl p-3 ${ok ? 'bg-oksoft' : 'bg-badsoft'}`}>
          <div className="font-semibold">{ok ? 'Doğru!' : <>Doğru cevap: <b>{correctText(q)}</b></>}</div>
          {q.explanation && <div className="mt-1 text-[15px]">{q.explanation}</div>}
        </div>
      )}
      {!answered && <Btn kind="primary" className="mt-4" disabled={sel == null || sel === ''} onClick={() => onAnswer(sel, checkAnswer(q, sel))}><Ic n="Check" />Kontrol et</Btn>}
    </div>
  );
};

/* ---------------- Reading sorusu (tek soruluk küçük set) ---------------- */
const ReadingItem = ({ q, set, onAnswer, answered }) => {
  const [ans, setAns] = useState({});
  const [showText, setShowText] = useState(false);
  useEffect(() => { setAns({}); setShowText(false); }, [q.id, set.id]);
  const mini = { ...set, id: `${set.id}-m`, questions: [{ ...q, group: undefined, boxInherited: false }], answerKey: { [q.id]: set.answerKey?.[q.id] }, explanations: { [q.id]: set.explanations?.[q.id] } };
  const shown = answered ? { [q.id]: answered.given } : ans;
  return (
    <div>
      {q.group && <div className="text-[14px] text-mute mb-2">{q.group}</div>}
      <QuestionSet set={mini} answers={shown} setAnswers={setAns} checked={!!answered} />
      <button className="mt-3 flex items-center gap-2 font-semibold min-h-[40px] text-[15px]" onClick={() => setShowText(v => !v)}><Ic n={showText ? 'ChevronUp' : 'ChevronDown'} />{showText ? 'Metni gizle' : set.script ? 'Konuşma metnini göster' : 'Metni göster'} ({set.title})</button>
      {showText && <div className="passage serif text-[16px] leading-[1.7] bg-soft rounded-lg p-3 mt-1 max-h-[420px] overflow-auto">{String(set.content || '').split(/\n\s*\n/).map((p, i) => <p key={i}>{p}</p>)}</div>}
      {!answered && <Btn kind="primary" className="mt-4" disabled={!ans[q.id]} onClick={() => onAnswer(ans[q.id], isCorrect(ans[q.id], set.answerKey?.[q.id]))}><Ic n="Check" />Kontrol et</Btn>}
    </div>
  );
};

/* ---------------- AI'ın bulduğu hatalı cümle ----------------
   Kullanıcı cümleyi düzeltir → doğru hâli ve açıklama gösterilir → kendini değerlendirir (birebir aynıysa otomatik doğru). */
const SentenceItem = ({ m, onAnswer, answered }) => {
  const [txt, setTxt] = useState('');
  const [shown, setShown] = useState(false);
  const ref = useRef(null);
  useEffect(() => { setTxt(''); setShown(false); setTimeout(() => ref.current?.focus(), 30); }, [m.key]);
  const given = answered ? answered.given : txt;
  const exact = !!given && norm(given) === norm(m.corrected);
  return (
    <div>
      <p className="text-[14px] text-mute mb-1">Bu cümlede hata var. Doğru hâlini yaz (ya da aklından söyle), sonra cevabı gör.</p>
      <p className="serif text-[21px] leading-snug mb-4">{m.original}</p>
      <Label htmlFor="mfix">Düzeltilmiş cümle</Label>
      <textarea id="mfix" ref={ref} rows={2} spellCheck={false} disabled={shown || !!answered} value={given} onChange={e => setTxt(e.target.value)}
        className="w-full rounded-lg border-2 border-line bg-card text-ink text-[17px] serif p-2.5" />
      {(shown || answered) ? (
        <div className={`mt-3 rounded-xl p-3 ${answered ? (answered.ok ? 'bg-oksoft' : 'bg-badsoft') : 'bg-soft'}`}>
          <div className="text-[13px] font-semibold text-mute">Doğru hâli</div>
          <div className="serif text-[18px] font-semibold">{m.corrected}</div>
          {m.explanation && <div className="mt-1 text-[15px]">{m.explanation}</div>}
          {exact && <div className="mt-1 text-[14px] font-semibold text-ok">Birebir aynı yazdın ✓</div>}
        </div>
      ) : null}
      {!shown && !answered && <Btn kind="primary" className="mt-4" onClick={() => { if (norm(txt) === norm(m.corrected)) onAnswer(txt, true); else setShown(true); }}><Ic n="Eye" />{txt.trim() ? 'Kontrol et' : 'Cevabı göster'}</Btn>}
      {shown && !answered && (
        <div className="mt-4">
          <div className="text-[14px] font-semibold mb-2">Doğru düzeltebildin mi?</div>
          <div className="flex flex-wrap gap-2">
            <Btn kind="ink" onClick={() => onAnswer(txt, true)}><Ic n="Check" />Evet, doğruydu</Btn>
            <Btn onClick={() => onAnswer(txt, false)}><Ic n="X" />Hayır / eksik</Btn>
          </div>
        </div>
      )}
    </div>
  );
};

/* ---------------- Tekrar oturumu ---------------- */
const Session = ({ data, update, keys, onDone }) => {
  const [pos, setPos] = useState(0);
  const [answered, setAnswered] = useState(null);
  const [score, setScore] = useState({ n: 0, ok: 0 });
  const m = (data.mistakes || []).find(x => x.key === keys[pos]);
  const r = m && resolveMistake(data, m);

  const answer = (given, ok) => {
    setAnswered({ given, ok, after: reviewMistake(m, ok) });
    setScore(s => ({ n: s.n + 1, ok: s.ok + (ok ? 1 : 0) }));
    update(d => {
      let nd = { ...d, mistakes: (d.mistakes || []).map(x => x.key === m.key ? reviewMistake(x, ok) : x), activity: addActivity(d.activity, { mist: 1 }) };
      if (m.kind === 'grammar') nd = recordAnswer(nd, r.q, ok, given, { noMistake: true });
      return nd;
    });
  };
  const next = () => { setAnswered(null); setPos(p => p + 1); window.scrollTo({ top: 0 }); };

  if (pos >= keys.length || !m || !r) {
    return (
      <Card className="max-w-xl mx-auto p-6 text-center space-y-3">
        <div className="w-14 h-14 rounded-full bg-oksoft mx-auto flex items-center justify-center"><Ic n="PartyPopper" size={28} /></div>
        <h3 className="font-display font-extrabold text-[26px]">Tekrar bitti</h3>
        <p className="text-mute">{score.n} soru · {score.ok} doğru · {score.n - score.ok} yanlış. Doğru bildiklerin ileri bir tarihe, yanlışların yarına planlandı.</p>
        <Btn kind="ink" onClick={onDone}><Ic n="List" />Deftere dön</Btn>
      </Card>
    );
  }
  const after = answered?.after;
  return (
    <div className="max-w-3xl mx-auto space-y-3">
      <div className="flex items-center gap-3">
        <div className="flex-1">
          <div className="flex justify-between text-[14px] mb-1"><span className="font-semibold">Soru {pos + 1} / {keys.length}</span><span className="text-mute tabular-nums">{score.ok} doğru · {score.n - score.ok} yanlış</span></div>
          <div className="h-2 rounded-full bg-soft overflow-hidden"><div className="h-full bg-accent" style={{ width: `${(pos + (answered ? 1 : 0)) / keys.length * 100}%` }} /></div>
        </div>
        <Btn onClick={onDone}><Ic n="X" />Bitir</Btn>
      </div>
      <Card className="p-4 sm:p-6">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <Pill tone={KIND[m.kind]?.tone}>{KIND[m.kind]?.name}</Pill>
          <Pill>{r.level}</Pill><span className="text-[14px] text-mute truncate">{r.label}</span>
          <span className="text-[13px] text-mute ml-auto">{m.wrong > 1 ? `${m.wrong} kez yanlış` : 'ilk tekrar'}</span>
        </div>
        {m.kind === 'grammar' ? <GrammarItem q={r.q} onAnswer={answer} answered={answered} /> : m.kind === 'sentence' ? <SentenceItem m={m} onAnswer={answer} answered={answered} /> : <ReadingItem q={r.q} set={r.set} onAnswer={answer} answered={answered} />}
        {answered && (
          <div className="flex flex-wrap items-center justify-between gap-3 mt-5">
            <span className="text-[14px] text-mute">{after.resolved ? 'Art arda doğru: bu soru öğrenildi ✓' : answered.ok ? `Sonraki tekrar ${MISTAKE_INTERVALS[after.box]} gün sonra` : 'Yarın yeniden sorulacak'}</span>
            <Btn kind="ink" onClick={next}>{pos >= keys.length - 1 ? 'Bitir' : 'Sonraki'}<Ic n="ChevronRight" /></Btn>
          </div>
        )}
      </Card>
    </div>
  );
};

/* ---------------- Sayfa ---------------- */
export const MistakesPage = ({ data, update, toast, startReview = false }) => {
  const [session, setSession] = useState(null);
  const [filter, setFilter] = useState('all');
  const active = activeMistakes(data);
  const due = dueMistakes(active);
  const resolved = (data.mistakes || []).filter(m => m.resolved).length;
  useEffect(() => { if (startReview && due.length) setSession(due.map(m => m.key)); }, []);
  const t = today();
  const list = active.filter(m => filter === 'all' || m.kind === filter).sort((a, b) => a.due.localeCompare(b.due));
  const del = (key) => update(d => ({ ...d, mistakes: (d.mistakes || []).filter(m => m.key !== key) }));

  if (session) return (
    <div className="space-y-4">
      <div><H2>Hata Defteri · tekrar</H2></div>
      <Session data={data} update={update} keys={session} onDone={() => setSession(null)} />
    </div>
  );

  return (
    <div className="space-y-4">
      <div><H2>Hata Defteri</H2><p className="text-mute max-w-[85ch]">Grammar testlerinde, Reading’de ve Listening’de yanlış yaptığın sorular ile AI değerlendirmesinden eklediğin Writing/Speaking hataları burada toplanır ve aralıklı tekrarla yeniden sorulur: doğru bildikçe 1 → 3 → 7 → 14 gün arayla gelir; art arda {MISTAKE_DONE_BOX} kez doğru bilince <b className="text-ink">öğrenildi</b> sayılır ve listeden düşer. Yanlış yaparsan ertesi gün tekrar gelir.</p></div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {[['Bugün tekrar', due.length], ['Defterde', active.length], ['Writing/Speaking', active.filter(m => m.kind === 'sentence').length], ['Öğrenildi', resolved]].map(([n, v]) => (
          <Card key={n} className="p-3"><div className="text-[13px] text-mute font-semibold">{n}</div><div className="font-display font-extrabold text-[30px] leading-none mt-1">{v}</div></Card>
        ))}
      </div>

      <Card className="p-4 sm:p-5 flex flex-wrap items-center gap-3 border-ink">
        <div className="w-12 h-12 rounded-xl bg-hl flex items-center justify-center shrink-0"><Ic n="RotateCcw" size={24} /></div>
        <div className="flex-1 min-w-[220px]">
          <h3 className="font-display font-extrabold text-[22px] leading-tight">Bugünkü hata tekrarı</h3>
          <p className="text-[14px] text-mute">{due.length ? `${due.length} sorunun tekrar zamanı geldi.` : active.length ? 'Bugünlük tekrar yok; sıradaki sorular ileri tarihlerde.' : 'Defter boş. Grammar, Reading ya da Listening çözdükçe yanlışların buraya gelir; AI değerlendirmesindeki hataları da ekleyebilirsin.'}</p>
        </div>
        <Btn kind="primary" disabled={!due.length} onClick={() => setSession(due.map(m => m.key))}><Ic n="Play" />{due.length ? `Tekrara başla (${due.length})` : 'Tamamlandı'}</Btn>
        {!due.length && active.length > 0 && <Btn onClick={() => setSession(active.slice(0, 20).map(m => m.key))}><Ic n="Zap" />Yine de çalış (20)</Btn>}
      </Card>

      {active.length > 0 && (
        <Card className="overflow-hidden">
          <div className="flex flex-wrap gap-2 p-3 border-b border-line" role="group" aria-label="Tür filtresi">
            {[['all', 'Tümü'], ['grammar', 'Grammar'], ['reading', 'Reading'], ['listening', 'Listening'], ['sentence', 'Writing/Speaking']].map(([k, n]) => (
              <button key={k} onClick={() => setFilter(k)} aria-pressed={filter === k} className={`rounded-lg border px-3 min-h-[40px] font-semibold text-[14px] ${filter === k ? 'border-ink bg-ink text-bg' : 'border-line hover:bg-soft'}`}>{n}</button>
            ))}
          </div>
          <ul className="divide-y divide-line">
            {list.map(m => {
              const r = resolveMistake(data, m);
              return (
                <li key={m.key} className="p-3 sm:p-4 flex flex-wrap items-start gap-3">
                  <div className="flex-1 min-w-[220px]">
                    <div className="flex flex-wrap items-center gap-2 text-[13px] text-mute">
                      <Pill tone={KIND[m.kind]?.tone}>{KIND[m.kind]?.name}</Pill>
                      <span>{r.level} · {r.label}</span>
                    </div>
                    <div className="mt-1 leading-snug line-clamp-2">{r.q.prompt}</div>
                    <div className="text-[13px] text-mute mt-1">{m.wrong} kez yanlış · eklendi {fmtDate(m.added)} · {m.due <= t ? <b className="text-accent">tekrar bugün</b> : `tekrar ${fmtDate(m.due)}`} · {Math.max(0, MISTAKE_DONE_BOX - m.box)} doğru kaldı</div>
                  </div>
                  <button aria-label="Defterden çıkar" title="Defterden çıkar" onClick={() => { del(m.key); toast('Defterden çıkarıldı'); }} className="p-2 text-mute hover:text-bad"><Ic n="Trash2" size={16} /></button>
                </li>
              );
            })}
          </ul>
        </Card>
      )}
    </div>
  );
};
