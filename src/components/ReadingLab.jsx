/* ReadingLab.jsx — Reading Lab: kademeli kısa okumalar, akademik pasajlar, sonuç geçmişi, band hesaplayıcı ve strateji notları */
import React, { useState, useEffect, useMemo } from 'react';
import { READING_BANDS, toBand, scaleTo40 } from '../data/practice.js';
import { ALL_READING, READING_LEVELS } from '../data/reading/index.js';
import { todayStr, uid, fmtDate, fmtBand, isCorrect, Ic, Btn, Card, H2, Label, Input, Select, Pill, Empty, useTimer, TimerBar } from '../lib/core.jsx';
import { StudyNotes, SubTabs } from './StudyNotes.jsx';
import { ReadingMock } from './ReadingMock.jsx';
import { addMistake, normalizeCard } from '../lib/srs.js';

/* =========================================================
   ORTAK SORU SETİ BİLEŞENİ
   ========================================================= */
export const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

/* Seviye filtresi: hazır metinler A1–C2, kullanıcının eklediği metinler "Eklenen" */
const lvOf = (s) => (s.builtin ? s.lv : 'custom');
const allSets = (data) => [...ALL_READING, ...data.custom.filter(c => c.type === 'reading')];
const bestPct = (log, id) => log.reduce((m, p) => (p.setId === id ? Math.max(m ?? 0, p.pct ?? Math.round(p.correct / p.total * 100)) : m), null);

const LevelChips = ({ sets, value, onChange, log }) => {
  const opts = ['all', ...READING_LEVELS, ...(sets.some(s => !s.builtin) ? ['custom'] : [])];
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Seviye filtresi">
      {opts.map(o => {
        const list = o === 'all' ? sets : sets.filter(s => lvOf(s) === o);
        const done = list.filter(s => bestPct(log, s.id) != null).length;
        const on = value === o;
        return (
          <button key={o} onClick={() => onChange(o)} aria-pressed={on}
            className={`min-h-[44px] px-3 rounded-lg border text-left ${on ? 'bg-ink text-bg border-ink' : 'bg-card border-line hover:bg-soft'}`}>
            <span className="font-bold">{o === 'all' ? 'Tümü' : o === 'custom' ? 'Eklenen' : o}</span>
            <span className={`ml-1.5 text-[12px] tabular-nums ${on ? 'opacity-80' : 'text-mute'}`}>{done}/{list.length}</span>
          </button>
        );
      })}
    </div>
  );
};

export const QuestionSet = ({ set, answers, setAnswers, checked, startNo = 1 }) => {
  const setA = (id, v) => !checked && setAnswers(a => ({ ...a, [id]: v }));
  return (
    <div className="space-y-4">
      {set.questions.map((q, i) => {
        const key = set.answerKey?.[q.id];
        const ok = checked && isCorrect(answers[q.id], key);
        const choice = (vals) => (
          <div className="flex flex-wrap gap-2 mt-2">
            {vals.map(v => (
              <button key={v} onClick={() => setA(q.id, v)} aria-pressed={answers[q.id] === v}
                className={`min-h-[40px] px-3 rounded-lg border text-[14px] font-semibold ${answers[q.id] === v ? 'bg-ink text-bg border-ink' : 'border-line bg-card hover:bg-soft'}`}>{v}</button>
            ))}
          </div>
        );
        return (
          <div key={q.id}>
            {q.group && <div className="font-semibold text-[14px] text-mute mb-2 mt-1">{q.group}</div>}
            {q.box && !q.boxInherited && (
              <ul className="mb-3 rounded-lg border border-line bg-soft px-3 py-2 text-[15px] space-y-0.5">
                {q.box.map(b => <li key={b} className="whitespace-pre-wrap">{b}</li>)}
              </ul>
            )}
            <div className={`rounded-lg border p-3 ${checked ? (ok ? 'border-ok bg-oksoft' : 'border-bad bg-badsoft') : 'border-line'}`}>
              <div className="flex gap-2">
                <span className="font-display font-extrabold text-[18px] w-7 shrink-0">{startNo + i}</span>
                <div className="flex-1">
                  <div className="leading-snug">{q.prompt}</div>
                  {q.type === 'tfng' && choice(['TRUE', 'FALSE', 'NOT GIVEN'])}
                  {q.type === 'ynng' && choice(['YES', 'NO', 'NOT GIVEN'])}
                  {q.type === 'mcq' && (
                    <div className="mt-2 space-y-1">
                      {(q.options || []).map((o, k) => (
                        <button key={k} onClick={() => setA(q.id, LETTERS[k])} aria-pressed={answers[q.id] === LETTERS[k]}
                          className={`w-full flex items-start gap-2 text-left px-3 py-2 rounded-lg border min-h-[44px] ${answers[q.id] === LETTERS[k] ? 'border-ink bg-soft font-semibold' : 'border-transparent hover:bg-soft'}`}>
                          <span className="font-bold w-5">{LETTERS[k]}</span><span>{o}</span>
                        </button>
                      ))}
                    </div>
                  )}
                  {q.type === 'match' && (
                    <Select id={`ans-${set.id}-${q.id}`} className="mt-2" value={answers[q.id] || ''} disabled={checked} onChange={e => setA(q.id, e.target.value)}>
                      <option value="">Seç…</option>
                      {(q.options || []).map(o => <option key={o} value={o}>{o}</option>)}
                    </Select>
                  )}
                  {q.type === 'gap' && (
                    <Input id={`ans-${set.id}-${q.id}`} className="mt-2 max-w-xs" autoComplete="off" spellCheck={false} placeholder="Cevabın" value={answers[q.id] || ''} disabled={checked} onChange={e => setA(q.id, e.target.value)} />
                  )}
                  {checked && (
                    <div className="mt-2 text-[15px]">
                      <div className="flex items-center gap-2 font-semibold">
                        <Ic n={ok ? 'Check' : 'X'} size={16} className={ok ? 'text-ok' : 'text-bad'} />
                        {ok ? 'Doğru' : <>Doğru cevap: <span className="whitespace-nowrap">{String(key ?? '—').split('|').join(' / ')}</span>{answers[q.id] ? <span className="text-mute font-normal">· senin: {answers[q.id]}</span> : <span className="text-mute font-normal">· boş</span>}</>}
                      </div>
                      {set.explanations?.[q.id] && <div className="text-mute mt-1">{set.explanations[q.id]}</div>}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const ResultBanner = ({ correct, total, band, onRetry }) => (
  <div className="flex flex-wrap items-center gap-4 bg-ink text-bg rounded-xl p-4">
    <div className="font-display font-extrabold text-[44px] leading-none">{fmtBand(band)}</div>
    <div className="flex-1 min-w-[160px]">
      <div className="font-semibold">{correct}/{total} doğru</div>
      <div className="text-[14px] opacity-80">40 soruya ölçeklenmiş tahmini band ({scaleTo40(correct, total)}/40)</div>
    </div>
    <Btn onClick={onRetry} className="!bg-bg !text-ink"><Ic n="RotateCcw" />Tekrar çöz</Btn>
  </div>
);

/* ---------------- READING ---------------- */
export const ReadingPractice = ({ data, update, toast, initialId }) => {
  const sets = allSets(data);
  const log = data.practiceLog.filter(p => p.kind === 'reading');
  const [id, setId] = useState(initialId && sets.some(s => s.id === initialId) ? initialId : sets[0]?.id);
  const set = sets.find(s => s.id === id) || sets[0];
  const [lvl, setLvl] = useState(() => (set ? lvOf(set) : 'all'));
  const shown = lvl === 'all' ? sets : sets.filter(s => lvOf(s) === lvl);
  const chooseLevel = (l) => {
    setLvl(l);
    const list = l === 'all' ? sets : sets.filter(s => lvOf(s) === l);
    if (list.length && !list.some(s => s.id === id)) setId((list.find(s => bestPct(log, s.id) == null) || list[0]).id);
  };
  const randomSet = () => {
    const pool = shown.filter(s => s.id !== id && bestPct(log, s.id) == null);
    const from = pool.length ? pool : shown.filter(s => s.id !== id);
    if (from.length) setId(from[Math.floor(Math.random() * from.length)].id);
  };
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState(false);
  const minutesOf = (s) => s?.minutes || 20;
  const timer = useTimer(minutesOf(set) * 60);
  const [sel, setSel] = useState('');
  const [selDef, setSelDef] = useState('');
  useEffect(() => { setAnswers({}); setChecked(false); timer.reset(minutesOf(set) * 60); setSel(''); }, [id]);
  if (!set) return <Empty>Pasaj yok.</Empty>;

  const onSelect = () => {
    const s = (window.getSelection()?.toString() || '').trim().replace(/\s+/g, ' ');
    if (s && s.length <= 60 && s.split(' ').length <= 6) { setSel(s); setSelDef(''); }
  };
  const sentenceOf = (word) => {
    const sentences = (set.content || '').replace(/\n+/g, ' ').match(/[^.!?]+[.!?]/g) || [];
    return (sentences.find(x => x.toLowerCase().includes(word.toLowerCase())) || '').trim();
  };
  const addWord = () => {
    if (!sel) return;
    if (data.vocab.some(v => v.w.toLowerCase() === sel.toLowerCase())) { toast(`“${sel}” zaten defterde`); setSel(''); return; }
    update(d => ({ ...d, vocab: [normalizeCard({ id: uid(), w: sel, def: selDef, ex: sentenceOf(sel), tag: 'reading', st: 'new', added: todayStr() }), ...d.vocab] }));
    toast(`“${sel}” kelime defterine eklendi`); setSel(''); window.getSelection()?.removeAllRanges();
  };
  const check = () => {
    const correct = set.questions.filter(q => isCorrect(answers[q.id], set.answerKey?.[q.id])).length;
    const band = toBand(scaleTo40(correct, set.questions.length), READING_BANDS);
    setChecked(true); timer.pause();
    /* Yanlış (veya boş) cevaplanan sorular hata defterine */
    const wrong = set.questions.filter(q => !isCorrect(answers[q.id], set.answerKey?.[q.id]));
    update(d => ({
      ...d,
      practiceLog: [...d.practiceLog, { id: uid(), kind: 'reading', setId: set.id, level: set.level || 'Eklenen pasaj', title: set.title, correct, total: set.questions.length, pct: Math.round(correct / set.questions.length * 100), band, date: todayStr() }].slice(-100),
      mistakes: wrong.reduce((m, q) => addMistake(m, { kind: 'reading', qid: q.id, setId: set.id }), d.mistakes || [])
    }));
  };
  const correct = set.questions.filter(q => isCorrect(answers[q.id], set.answerKey?.[q.id])).length;
  const answered = set.questions.filter(q => answers[q.id]).length;
  const paras = String(set.content || '').split(/\n\s*\n/);

  return (
    <div className="space-y-4">
      <LevelChips sets={sets} value={lvl} onChange={chooseLevel} log={log} />
      <div className="flex flex-wrap items-end gap-3">
        <div className="flex-1 min-w-[220px]"><Label htmlFor="rsel">Pasaj ({shown.length})</Label>
          <Select id="rsel" className="w-full" value={set.id} onChange={e => setId(e.target.value)}>
            {!shown.some(s => s.id === set.id) && <option value={set.id}>{set.title}</option>}
            {shown.map(s => {
              const b = bestPct(log, s.id);
              return <option key={s.id} value={s.id}>{s.builtin ? s.lv : 'Eklenen'} · {s.title}{s.topic ? ` — ${s.topic}` : ''}{b != null ? `  ✓ %${b}` : ''}</option>;
            })}
          </Select>
        </div>
        <Btn onClick={randomSet} disabled={shown.length < 2}><Ic n="Shuffle" />Rastgele</Btn>
      </div>
      <Card className="p-3 sm:p-4"><TimerBar timer={timer} label={`Önerilen süre: ${minutesOf(set)} dakika${minutesOf(set) === 20 ? ' (sınavda pasaj başına)' : ''}`} /></Card>
      <div className="grid lg:grid-cols-2 gap-4 items-start">
        <Card className="p-4 sm:p-5 lg:sticky lg:top-[84px] lg:max-h-[calc(100vh-110px)] overflow-auto">
          <div className="text-[13px] text-mute font-semibold">{set.level || 'Eklenen pasaj'}</div>
          <h3 className="font-display font-extrabold text-[28px] mb-2">{set.title}</h3>
          <div className={`sticky top-0 z-10 -mx-1 mb-3 rounded-lg p-2 text-[14px] ${sel ? 'bg-hl' : 'bg-soft text-mute'}`}>
            {sel ? (
              <div className="flex flex-wrap items-center gap-2">
                <b className="truncate max-w-[180px]">“{sel}”</b>
                <input id="seldef" aria-label="Anlamı" placeholder="Anlamı (isteğe bağlı)" value={selDef} onChange={e => setSelDef(e.target.value)} className="flex-1 min-w-[120px] min-h-[36px] px-2 rounded border border-line bg-card text-[16px]" />
                <Btn kind="ink" className="!min-h-[36px] !px-3" onClick={addWord}><Ic n="BookmarkPlus" size={16} />Deftere ekle</Btn>
                <button aria-label="Seçimi iptal et" onClick={() => setSel('')} className="p-1"><Ic n="X" size={16} /></button>
              </div>
            ) : <span className="flex items-center gap-2"><Ic n="Highlighter" size={16} />Bir kelime veya öbek seç → kelime defterine gönder</span>}
          </div>
          <div className="passage text-[17px] leading-[1.7] serif" onMouseUp={onSelect} onTouchEnd={() => setTimeout(onSelect, 50)}>
            {paras.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          {!set.builtin && <p className="text-[13px] text-mute mt-3">İçe aktarılan içerik.</p>}
          {set.builtin && <p className="text-[13px] text-mute mt-3">Örnek pasaj: bu platform için yazılmış özgün bir alıştırma metnidir.</p>}
        </Card>
        <Card className="p-4 sm:p-5">
          {checked && <div className="mb-4"><ResultBanner correct={correct} total={set.questions.length} band={toBand(scaleTo40(correct, set.questions.length), READING_BANDS)} onRetry={() => { setAnswers({}); setChecked(false); timer.reset(minutesOf(set) * 60); }} /></div>}
          <QuestionSet set={set} answers={answers} setAnswers={setAnswers} checked={checked} />
          {!checked && (
            <div className="flex flex-wrap items-center justify-between gap-3 mt-5 pt-4 border-t border-line">
              <span className="text-mute text-[15px]">{answered}/{set.questions.length} cevaplandı</span>
              <Btn kind="primary" onClick={check}><Ic n="CheckCheck" />Cevapları kontrol et</Btn>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export const ReadingBandCalculator = () => {
  const [raw, setRaw] = useState(30);
  const [sheet, setSheet] = useState(false);
  const [mine, setMine] = useState(Array(40).fill(''));
  const [keyText, setKeyText] = useState('');
  const table = READING_BANDS;
  const keys = useMemo(() => {
    const arr = Array(40).fill('');
    keyText.split(/\n/).forEach((line, i) => {
      const m = line.match(/^\s*(\d{1,2})[\s.)\-:]+(.+)$/);
      if (m) { const n = Number(m[1]); if (n >= 1 && n <= 40) arr[n - 1] = m[2].trim(); }
      else if (line.trim() && i < 40) arr[i] = line.trim();
    });
    return arr;
  }, [keyText]);
  const sheetScore = keys.filter((k, i) => k && isCorrect(mine[i], k.replace(/\s*\/\s*/g, '|'))).length;
  return (
    <Card className="p-4 sm:p-5">
      <h3 className="font-display font-extrabold text-[22px] mb-3">Academic Reading band hesaplayıcı (40 soru)</h3>
      <div className="flex flex-wrap items-end gap-3">
        <div className="w-28"><Label htmlFor="braw">Doğru sayısı</Label><Input id="braw" type="number" min="0" max="40" value={raw} onChange={e => setRaw(Math.max(0, Math.min(40, Number(e.target.value) || 0)))} /></div>
        <div className="flex items-baseline gap-2"><span className="text-mute">Band</span><span className="font-display font-extrabold text-[44px] leading-none text-accent">{fmtBand(toBand(raw, table))}</span></div>
      </div>
      <input aria-label="Doğru sayısı kaydırıcı" type="range" min="0" max="40" value={raw} onChange={e => setRaw(Number(e.target.value))} className="w-full mt-3 accent-[var(--accent)] h-8" />
      <p className="text-[13px] text-mute">Dönüşüm tablosu yaklaşıktır; resmi sınavlarda testten teste küçük farklar olabilir.</p>
      <button onClick={() => setSheet(!sheet)} className="mt-3 flex items-center gap-2 font-semibold min-h-[44px]"><Ic n={sheet ? 'ChevronUp' : 'ChevronDown'} />Cevap kağıdı ile hesapla (kitap / dış test için)</button>
      {sheet && (
        <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-4 mt-2">
          <div>
            <Label>Senin cevapların (1–40)</Label>
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-2 xl:grid-cols-4 gap-1.5 max-h-[360px] overflow-auto pr-1">
              {mine.map((v, i) => {
                const st = keys[i] ? (isCorrect(v, keys[i].replace(/\s*\/\s*/g, '|')) ? 'border-ok' : v ? 'border-bad' : 'border-line') : 'border-line';
                return (
                  <label key={i} className={`flex items-center gap-1 border rounded-lg px-2 ${st}`}>
                    <span className="text-[13px] text-mute w-5 tabular-nums">{i + 1}</span>
                    <input value={v} onChange={e => setMine(m => m.map((x, j) => j === i ? e.target.value : x))} className="w-full min-h-[38px] bg-transparent outline-none" aria-label={`Cevap ${i + 1}`} />
                  </label>
                );
              })}
            </div>
          </div>
          <div>
            <Label htmlFor="bkey">Cevap anahtarı (her satıra bir cevap: “1 TRUE” veya sadece “TRUE”; alternatifler “/” ile)</Label>
            <textarea id="bkey" rows={12} value={keyText} onChange={e => setKeyText(e.target.value)} className="w-full p-3 rounded-lg border border-line bg-card font-mono text-[15px]" placeholder={'1 TRUE\n2 NOT GIVEN\n3 B\n4 photosynthesis\n…'} />
            <div className="flex items-baseline gap-3 mt-2"><span className="font-semibold">{sheetScore}/40 doğru</span><span className="font-display font-extrabold text-[30px] text-accent">{fmtBand(toBand(sheetScore, table))}</span>
              <Btn className="ml-auto" onClick={() => { setMine(Array(40).fill('')); }}>Temizle</Btn></div>
          </div>
        </div>
      )}
    </Card>
  );
};

/* ---------------- Sonuç geçmişi ---------------- */
export const ReadingHistory = ({ data, update, openSet }) => {
  const log = data.practiceLog.filter(p => p.kind === 'reading').slice().reverse();
  const sets = allSets(data);
  const [lvl, setLvl] = useState('all');
  const solvedSets = sets.filter(s => log.some(p => p.setId === s.id) && (lvl === 'all' || lvOf(s) === lvl));
  const bestOf = (id) => {
    const rows = log.filter(p => p.setId === id);
    return rows.length ? rows.reduce((a, b) => ((b.pct ?? 0) > (a.pct ?? 0) ? b : a)) : null;
  };
  const avgPct = log.length ? Math.round(log.reduce((s, p) => s + (p.pct ?? Math.round(p.correct / p.total * 100)), 0) / log.length) : null;
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <Card className="p-4"><div className="text-[13px] text-mute font-semibold">Çözülen pasaj</div><div className="font-display font-extrabold text-[36px] leading-none mt-1">{log.length}</div></Card>
        <Card className="p-4"><div className="text-[13px] text-mute font-semibold">Ortalama doğru oranı</div><div className="font-display font-extrabold text-[36px] leading-none mt-1">{avgPct == null ? '–' : `%${avgPct}`}</div></Card>
        <Card className="p-4 col-span-2 sm:col-span-1"><div className="text-[13px] text-mute font-semibold">Son tahmini band</div><div className="font-display font-extrabold text-[36px] leading-none mt-1 text-accent">{log[0] ? fmtBand(log[0].band) : '–'}</div></Card>
      </div>
      <Card className="p-4 sm:p-5">
        <h3 className="font-display font-extrabold text-[22px] mb-3">Pasaj bazında en iyi sonuçlar</h3>
        <div className="mb-3"><LevelChips sets={sets} value={lvl} onChange={setLvl} log={log} /></div>
        {!solvedSets.length && <Empty icon="BookOpen">Bu seviyede henüz çözülmüş pasaj yok. Chip'lerdeki sayı çözülen/toplam metin sayısıdır.</Empty>}
        <ul className="divide-y divide-line">
          {solvedSets.map(s => {
            const b = bestOf(s.id);
            return (
              <li key={s.id} className="flex flex-wrap items-center gap-3 py-2.5">
                <div className="flex-1 min-w-[200px]"><div className="font-semibold">{s.title}</div><div className="text-[13px] text-mute">{s.level || 'Eklenen pasaj'} · {s.questions.length} soru</div></div>
                {b ? <Pill tone={b.pct >= 80 ? 'ok' : b.pct >= 50 ? 'hl' : 'bad'}>en iyi %{b.pct} · band {fmtBand(b.band)}</Pill> : <Pill>çözülmedi</Pill>}
                <Btn onClick={() => openSet(s.id)} className="!min-h-[38px]"><Ic n="Play" size={16} />Çöz</Btn>
              </li>
            );
          })}
        </ul>
      </Card>
      <Card className="p-4 sm:p-5">
        <div className="flex items-baseline justify-between gap-2 mb-2"><h3 className="font-display font-extrabold text-[22px]">Tüm denemeler</h3>
          {log.length > 0 && <button className="text-[13px] text-mute underline" onClick={() => { if (window.confirm('Reading sonuç geçmişi silinsin mi?')) update(d => ({ ...d, practiceLog: d.practiceLog.filter(p => p.kind !== 'reading') })); }}>Geçmişi temizle</button>}</div>
        {log.length ? (
          <div className="scroll"><table className="w-full text-[14px] min-w-[520px]">
            <thead><tr className="text-left text-mute"><th className="py-1.5">Tarih</th><th>Pasaj</th><th className="text-right">Doğru</th><th className="text-right">%</th><th className="text-right">Band</th></tr></thead>
            <tbody>{log.map(p => (
              <tr key={p.id} className="border-t border-line"><td className="py-1.5 whitespace-nowrap">{fmtDate(p.date)}</td><td>{p.title}</td><td className="text-right tabular-nums">{p.correct}/{p.total}</td><td className="text-right tabular-nums">{p.pct ?? Math.round(p.correct / p.total * 100)}</td><td className="text-right tabular-nums font-bold">{fmtBand(p.band)}</td></tr>
            ))}</tbody>
          </table></div>
        ) : <Empty icon="BookOpen">Henüz çözülmüş pasaj yok.</Empty>}
      </Card>
      <ReadingBandCalculator />
    </div>
  );
};

/* ---------------- Reading Lab kabuğu ---------------- */
export const ReadingLab = (props) => {
  const isMock = props.initialSet === 'mock';
  const [tab, setTab] = useState(isMock || props.data.readingMockWip ? 'mock' : 'practice');
  const [openId, setOpenId] = useState(isMock ? null : props.initialSet || null);
  const [nonce, setNonce] = useState(0);
  useEffect(() => { if (props.initialSet === 'mock') setTab('mock'); else if (props.initialSet) { setOpenId(props.initialSet); setTab('practice'); setNonce(n => n + 1); } }, [props.initialSet]);
  const tabs = [
    { id: 'practice', name: 'Pasaj çöz', icon: 'BookOpen' },
    { id: 'mock', name: 'Tam deneme (60 dk)', icon: 'ClipboardList' },
    { id: 'history', name: 'Sonuçlarım', icon: 'BarChart3' },
    { id: 'notes', name: 'Strateji notları', icon: 'Lightbulb' }
  ];
  return (
    <div className="space-y-4">
      <div><H2>Reading Lab</H2><p className="text-mute">A1’den C2’ye her seviyede 20 metin: kısa başlangıç okumalarından ileri akademik pasajlara. Metinde kelime seçip kelime defterine gönderebilirsin. <b className="text-ink">Tam deneme</b> sekmesinde gerçek sınav gibi 3 metin, 60 dakika.</p></div>
      <SubTabs tabs={tabs} value={tab} onChange={setTab} />
      {tab === 'practice' && <ReadingPractice key={`${openId || 'default'}-${nonce}`} {...props} initialId={openId} />}
      {tab === 'mock' && <ReadingMock {...props} />}
      {tab === 'history' && <ReadingHistory {...props} openSet={(id) => { setOpenId(id); setNonce(n => n + 1); setTab('practice'); }} />}
      {tab === 'notes' && <StudyNotes {...props} sections={['reading']} />}
    </div>
  );
};
