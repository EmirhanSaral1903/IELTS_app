/* ListeningLab.jsx — Listening Lab: 4 bölümlük tam test, bölüm bölüm çalışma, sonuçlar ve ipuçları
   Ses, tarayıcının konuşma sentezi (speechSynthesis) ile üretilir: ücretsizdir, internet gerektirmeyen
   sesler de vardır. Her konuşmacıya cinsiyetine uygun ayrı bir ses verilir; İngiliz (en-GB) sesler önceliklidir.
   Uzun metinlerde Chrome'un takılmaması için her cümle ayrı okunur.

   Tam test gerçek sınav gibidir: her bölümden önce 30 sn soruları okuma, ses bir kez çalar, sonunda
   2 dk kontrol süresi. Devam eden test data.listeningWip'te tutulur (sayfa yenilense de kaldığın satırdan sürer).
   Sonuçlar data.listeningResults'a, yanlışlar Hata Defteri'ne (kind: 'listening') yazılır. */
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { LISTENING_TESTS, LISTENING_PARTS, LISTENING_BANDS, PART_BY_ID, TEST_BY_ID, READ_SECONDS, CHECK_SECONDS, startNoOf } from '../data/listening.js';
import { toBand, scaleTo40 } from '../data/practice.js';
import { todayStr, uid, fmtDate, fmtBand, isCorrect, Ic, Btn, Card, H2, Label, Select, Pill, Empty } from '../lib/core.jsx';
import { addMistake } from '../lib/srs.js';
import { QuestionSet } from './ReadingLab.jsx';
import { SubTabs } from './StudyNotes.jsx';

/* =========================================================
   SES: konuşma sentezi
   ========================================================= */
const synth = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;

/* Ses adından cinsiyet tahmini ("female" kelimesi "male" içerdiği için önce kadın adları denenir) */
const FEMALE = /female|woman|zira|hazel|susan|libby|sonia|maisie|\bmia\b|natasha|catherine|karen|samantha|serena|kate|fiona|moira|tessa|victoria|\baria\b|jenny|emma|\bamy\b|olivia|\bava\b|allison|clara|ellie|abbi|bella|hollie|sara|joanna|kendra|kimberly|salli|nicole|heather|linda|eva\b/i;
const MALE = /\bmale\b|\bman\b|george|ryan|thomas|daniel|william|james|oliver|\bguy\b|david|\bmark\b|arthur|alfie|ethan|rishi|\bfred\b|\balex\b|brian|elliot|noah|liam|harry|matthew|joey|justin|russell|\blee\b|richard|sean|connor|christopher|eric|roger|steffan|andrew/i;
const genderOf = (v) => (FEMALE.test(v.name) ? 'f' : MALE.test(v.name) ? 'm' : null);
const accentRank = (v) => {
  const l = v.lang.replace('_', '-').toLowerCase();
  const base = l === 'en-gb' ? 0 : ['en-au', 'en-ie', 'en-nz'].includes(l) ? 1 : l === 'en-us' ? 2 : 3;
  return base - (/natural|online|neural|premium|enhanced/i.test(v.name) ? 0.5 : 0);
};

const useVoices = () => {
  const [voices, setVoices] = useState(() => synth?.getVoices() || []);
  useEffect(() => {
    if (!synth) return undefined;
    const load = () => setVoices(synth.getVoices());
    load();
    synth.addEventListener?.('voiceschanged', load);
    const t = setTimeout(load, 800);
    return () => { synth.removeEventListener?.('voiceschanged', load); clearTimeout(t); };
  }, []);
  return useMemo(() => voices.filter(v => /^en[-_]/i.test(v.lang)).sort((a, b) => accentRank(a) - accentRank(b)), [voices]);
};

/* Konuşmacılara ses dağıt: aynı cinsiyetten iki kişi varsa farklı ses; ses yetmezse perde (pitch) ile ayır */
const castFor = (speakers, english) => {
  const byG = { f: english.filter(v => genderOf(v) === 'f'), m: english.filter(v => genderOf(v) === 'm') };
  const unknown = english.filter(v => !genderOf(v));
  const used = { f: 0, m: 0 };
  const cast = {};
  Object.entries(speakers).forEach(([k, s]) => {
    const g = s.voice === 'm' ? 'm' : 'f';
    const list = byG[g].length ? byG[g] : unknown.length ? unknown : english;
    const i = used[g]++;
    const voice = list.length ? list[i % list.length] : null;
    const exact = byG[g].length > 0;
    const repeat = list.length ? Math.floor(i / list.length) : i;
    let pitch = exact ? 1 : g === 'f' ? 1.25 : 0.8;
    if (repeat > 0) pitch *= g === 'f' ? 1.12 : 0.88;
    cast[k] = { voice, pitch };
  });
  return cast;
};

/* Metni cümlelere böl (Chrome uzun cümlelerde ~15 sn sonra susabiliyor) */
const sentences = (text) => (String(text).match(/[^.!?]+[.!?]+["”’)]*\s*|[^.!?]+$/g) || [text]).map(s => s.trim()).filter(Boolean);

/* Bir bölümün metnini satır satır okuyan oynatıcı */
const usePlayer = () => {
  const [st, setSt] = useState({ playing: false, line: -1 });
  const gen = useRef(0);
  const timers = useRef([]);
  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  const stop = () => { gen.current++; clear(); synth?.cancel(); setSt(s => ({ ...s, playing: false })); };
  useEffect(() => () => { gen.current++; clear(); synth?.cancel(); }, []);

  const play = ({ part, cast, from = 0, rate = 1, onLine, onEnd, onError }) => {
    if (!synth) { onError?.('unsupported'); return; }
    const g = ++gen.current;
    clear();
    synth.cancel();
    const items = [];
    part.script.forEach(([sp, text], li) => { if (li >= from) sentences(text).forEach((t, k) => items.push({ li, first: k === 0, sp, t })); });
    setSt({ playing: true, line: from });
    let i = 0;
    const later = (fn, ms) => { timers.current.push(setTimeout(fn, ms)); };
    const next = () => {
      if (g !== gen.current) return;
      if (i >= items.length) { setSt({ playing: false, line: -1 }); onEnd?.(); return; }
      const it = items[i++];
      const u = new SpeechSynthesisUtterance(it.t);
      const c = cast[it.sp] || {};
      if (c.voice) { u.voice = c.voice; u.lang = c.voice.lang; } else u.lang = 'en-GB';
      u.pitch = c.pitch ?? 1;
      u.rate = rate;
      if (it.first) { setSt({ playing: true, line: it.li }); onLine?.(it.li); }
      let done = false;
      const finish = () => {
        if (done || g !== gen.current) return;
        done = true;
        const gap = items[i] ? (items[i].first ? 450 : 80) : 0;
        later(next, gap);
      };
      u.onend = finish;
      u.onerror = (e) => {
        if (g !== gen.current || e.error === 'interrupted' || e.error === 'canceled') return;
        if (e.error === 'not-allowed') { gen.current++; clear(); setSt(s => ({ ...s, playing: false })); onError?.('not-allowed'); return; }
        finish();
      };
      /* Bazı seslerde onend hiç gelmeyebilir: süre dolunca bir sonraki cümleye geç */
      later(finish, (it.t.length * 110) / rate + 7000);
      synth.speak(u);
    };
    later(next, 120);
  };
  return { ...st, play, stop };
};

const RATES = [[0.8, 'Yavaş (0.8×)'], [0.9, 'Biraz yavaş (0.9×)'], [1, 'Normal (1×)'], [1.1, 'Hızlı (1.1×)']];
const RATE_KEY = 'ielts-listening-rate';
const useRate = () => {
  const [rate, setRate] = useState(() => { try { return Number(localStorage.getItem(RATE_KEY)) || 1; } catch (e) { return 1; } });
  const set = (r) => { setRate(r); try { localStorage.setItem(RATE_KEY, String(r)); } catch (e) { /* yok say */ } };
  return [rate, set];
};
const RateSelect = ({ id, rate, setRate, disabled }) => (
  <div><Label htmlFor={id}>Konuşma hızı</Label>
    <Select id={id} value={rate} disabled={disabled} onChange={e => setRate(Number(e.target.value))}>
      {RATES.map(([v, n]) => <option key={v} value={v}>{n}</option>)}
    </Select>
  </div>
);

/* Ses desteği / ses listesi uyarısı */
const VoiceNotice = ({ english }) => {
  if (!synth) return <Card className="p-4 bg-badsoft border-bad"><b>Bu tarayıcı seslendirmeyi desteklemiyor.</b> Listening için bilgisayarda Chrome ya da Edge, telefonda Chrome ya da Safari kullan.</Card>;
  if (!english.length) return <Card className="p-3 text-[14px] text-mute">İngilizce ses listesi henüz yüklenmedi; ses varsayılan İngilizce sesle çalınacak. Ses gelmezse cihazına İngilizce (Birleşik Krallık) metin okuma sesi yükleyebilirsin.</Card>;
  const gb = english.some(v => /en[-_]gb/i.test(v.lang));
  const g = new Set(english.map(genderOf).filter(Boolean));
  return (
    <p className="text-[13px] text-mute">
      Seslendirme cihazının İngilizce seslerini kullanır ({english.length} ses{gb ? ', İngiliz aksanı var' : ', İngiliz aksanı bulunamadı'}{g.size < 2 ? '; kadın/erkek sesi ayırt edilemedi, konuşmacılar perdeyle ayrılır' : ''}). En doğal sesler Edge’in “Online (Natural)” sesleridir.
    </p>
  );
};

/* =========================================================
   ORTAK PARÇALAR
   ========================================================= */
const scoreParts = (partIds, answers) => {
  const perPart = partIds.map(id => {
    const p = PART_BY_ID[id];
    const correct = p.questions.filter(q => isCorrect(answers?.[id]?.[q.id], p.answerKey?.[q.id])).length;
    return { partId: id, n: p.n, title: p.title, correct, total: p.questions.length };
  });
  const correct = perPart.reduce((a, x) => a + x.correct, 0);
  const total = perPart.reduce((a, x) => a + x.total, 0);
  const raw40 = scaleTo40(correct, total);
  return { perPart, correct, total, raw40, band: toBand(raw40, LISTENING_BANDS) };
};

const fmtClock = (sec) => { const s = Math.max(0, Math.ceil(sec)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const answeredIn = (part, ans) => part.questions.filter(q => (ans || {})[q.id]).length;

/* Konuşma metni: çalan satır vurgulanır, satıra tıklayınca oradan çalar */
const Transcript = ({ part, line, onPlayFrom }) => (
  <div className="space-y-1.5 text-[16px] leading-relaxed">
    {part.script.map(([sp, t], i) => (
      <div key={i} className={`rounded-lg px-2.5 py-1.5 flex gap-2 ${i === line ? 'bg-hl' : ''}`}>
        <span className="font-semibold text-mute shrink-0 w-[7.5rem] truncate" title={part.speakers[sp]?.name}>{part.speakers[sp]?.name}</span>
        <span className="flex-1">{t}</span>
        {onPlayFrom && <button className="shrink-0 p-1 text-mute hover:text-ink" aria-label={`${i + 1}. satırdan dinle`} title="Buradan dinle" onClick={() => onPlayFrom(i)}><Ic n="Play" size={15} /></button>}
      </div>
    ))}
  </div>
);

const PartHeader = ({ part }) => (
  <div>
    <div className="text-[13px] text-mute font-semibold">Part {part.n} · Sorular {startNoOf(part)}–{startNoOf(part) + part.questions.length - 1}</div>
    <h3 className="font-display font-extrabold text-[24px] leading-tight">{part.title}</h3>
    <p className="text-[15px] mt-1">{part.context}</p>
    <div className="flex flex-wrap gap-1.5 mt-2">
      {Object.values(part.speakers).map(s => <Pill key={s.name}><Ic n="User" size={13} className="inline -mt-0.5 mr-1" />{s.name}</Pill>)}
    </div>
  </div>
);

/* Serbest oynatıcı (bölüm çalışma ve inceleme): durdur / devam / baştan, hız */
const FreePlayer = ({ part, english, rate, setRate, player, line, setLine, idPrefix }) => {
  const cast = useMemo(() => castFor(part.speakers, english), [part.id, english]);
  const [blocked, setBlocked] = useState(false);
  const start = (from) => {
    setBlocked(false);
    player.play({ part, cast, from, rate, onLine: setLine, onEnd: () => setLine(-1), onError: (e) => e === 'not-allowed' && setBlocked(true) });
  };
  const resumeFrom = line >= 0 ? line : 0;
  return (
    <div className="flex flex-wrap items-end gap-3">
      {player.playing
        ? <Btn kind="ink" onClick={player.stop}><Ic n="Pause" />Durdur</Btn>
        : <Btn kind="primary" disabled={!synth} onClick={() => start(resumeFrom)}><Ic n="Play" />{resumeFrom > 0 ? `Devam et (${resumeFrom + 1}. satır)` : 'Dinle'}</Btn>}
      <Btn disabled={!synth} onClick={() => start(0)}><Ic n="RotateCcw" />Baştan</Btn>
      <RateSelect id={`${idPrefix}-rate`} rate={rate} setRate={(r) => { setRate(r); if (player.playing) player.stop(); }} />
      <div className="text-[13px] text-mute self-center tabular-nums">{player.playing ? `Çalıyor · ${player.line + 1}/${part.script.length}. satır` : line > 0 ? `${line + 1}/${part.script.length}. satırda durdu` : `${part.script.length} satır`}</div>
      {blocked && <div className="w-full text-[14px] text-bad">Tarayıcı sesi engelledi; “Dinle” düğmesine bir kez daha bas.</div>}
    </div>
  );
};

/* =========================================================
   BÖLÜM ÇALIŞMA
   ========================================================= */
const bestOf = (results, partId) => results.reduce((m, r) => {
  const p = (r.perPart || []).find(x => x.partId === partId);
  return p ? Math.max(m ?? 0, p.correct) : m;
}, null);

const PartPractice = ({ data, update, toast, english, initialPart }) => {
  const results = data.listeningResults || [];
  const [pid, setPid] = useState(initialPart && PART_BY_ID[initialPart] ? initialPart : LISTENING_PARTS[0].id);
  const part = PART_BY_ID[pid];
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState(false);
  const [showText, setShowText] = useState(false);
  const [line, setLine] = useState(-1);
  const [rate, setRate] = useRate();
  const player = usePlayer();
  const startedAt = useRef(Date.now());
  useEffect(() => { player.stop(); setAnswers({}); setChecked(false); setShowText(false); setLine(-1); startedAt.current = Date.now(); }, [pid]);

  const check = () => {
    player.stop();
    const sc = scoreParts([part.id], { [part.id]: answers });
    const res = { id: uid(), ts: Date.now(), date: todayStr(), mode: 'part', testId: part.testId, partIds: [part.id], answers: { [part.id]: answers }, seconds: Math.round((Date.now() - startedAt.current) / 1000), ...sc };
    setChecked(true);
    update(d => ({
      ...d,
      listeningResults: [...(d.listeningResults || []), res].slice(-60),
      mistakes: part.questions.filter(q => !isCorrect(answers[q.id], part.answerKey?.[q.id])).reduce((m, q) => addMistake(m, { kind: 'listening', qid: q.id, setId: part.id }), d.mistakes || [])
    }));
    toast(`${sc.correct}/${sc.total} doğru · yanlışlar Hata Defteri’ne eklendi`);
  };
  const correct = checked ? scoreParts([part.id], { [part.id]: answers }).correct : 0;
  const answered = answeredIn(part, answers);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-3">
        <div className="flex-1 min-w-[240px]"><Label htmlFor="lpart">Bölüm</Label>
          <Select id="lpart" className="w-full" value={pid} onChange={e => setPid(e.target.value)}>
            {LISTENING_TESTS.map(t => (
              <optgroup key={t.id} label={t.title}>
                {t.parts.map(p => { const b = bestOf(results, p.id); return <option key={p.id} value={p.id}>Part {p.n} · {p.title}{b != null ? `  ✓ ${b}/10` : ''}</option>; })}
              </optgroup>
            ))}
          </Select>
        </div>
      </div>
      <VoiceNotice english={english} />
      <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-4 items-start">
        <Card className="p-4 sm:p-5 space-y-4 lg:sticky lg:top-[84px]">
          <PartHeader part={part} />
          <FreePlayer part={part} english={english} rate={rate} setRate={setRate} player={player} line={line} setLine={setLine} idPrefix="lp" />
          <div className="text-[14px] text-mute border-t border-line pt-3">
            {checked
              ? <button className="font-semibold text-ink underline min-h-[40px]" onClick={() => setShowText(v => !v)}>{showText ? 'Konuşma metnini gizle' : 'Konuşma metnini göster'}</button>
              : <>Çalışma modunda durdurup tekrar dinleyebilirsin. Gerçek sınavda ses yalnızca <b className="text-ink">bir kez</b> çalar; kendini sınamak için <b className="text-ink">Tam test</b> sekmesini kullan. Metin, cevapları kontrol ettikten sonra açılır.</>}
          </div>
          {checked && showText && <div className="max-h-[50vh] overflow-auto -mx-1"><Transcript part={part} line={player.playing ? player.line : -1} onPlayFrom={(i) => { setLine(i); player.play({ part, cast: castFor(part.speakers, english), from: i, rate, onLine: setLine, onEnd: () => setLine(-1) }); }} /></div>}
        </Card>
        <Card className="p-4 sm:p-5">
          {checked && (
            <div className="flex flex-wrap items-center gap-4 bg-ink text-bg rounded-xl p-4 mb-4">
              <div className="font-display font-extrabold text-[40px] leading-none">{correct}/{part.questions.length}</div>
              <div className="flex-1 min-w-[160px] text-[14px] opacity-85">Tahmini Listening bandı {fmtBand(toBand(scaleTo40(correct, part.questions.length), LISTENING_BANDS))} (40 soruya ölçeklenmiş). Part {part.n} {part.n <= 2 ? 'genelde daha kolaydır; gerçek band tam testte belli olur.' : 'zor bölümlerdendir.'}</div>
              <Btn onClick={() => { setAnswers({}); setChecked(false); setShowText(false); setLine(-1); startedAt.current = Date.now(); }} className="!bg-bg !text-ink"><Ic n="RotateCcw" />Tekrar çöz</Btn>
            </div>
          )}
          <QuestionSet set={part} answers={answers} setAnswers={setAnswers} checked={checked} startNo={startNoOf(part)} />
          {!checked && (
            <div className="flex flex-wrap items-center justify-between gap-3 mt-5 pt-4 border-t border-line">
              <span className="text-mute text-[15px]">{answered}/{part.questions.length} cevaplandı</span>
              <Btn kind="primary" onClick={check}><Ic n="CheckCheck" />Cevapları kontrol et</Btn>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

/* =========================================================
   TAM TEST
   ========================================================= */
const TestSetup = ({ data, onStart, openReview, english }) => {
  const results = [...(data.listeningResults || [])].sort((a, b) => b.ts - a.ts);
  const [rate, setRate] = useRate();
  return (
    <div className="space-y-4">
      <Card className="p-4 sm:p-6">
        <h3 className="font-display font-extrabold text-[24px] mb-1">Tam Listening testi (≈30 dk)</h3>
        <p className="text-[15px] text-mute mb-4 max-w-[80ch]">Gerçek IELTS gibi <b className="text-ink">4 bölüm, 40 soru</b>. Her bölümden önce soruları okumak için {READ_SECONDS} saniyen var; ses <b className="text-ink">yalnızca bir kez</b> çalar ve durdurulamaz. Dinlerken cevapla; son bölümden sonra {CHECK_SECONDS / 60} dakika kontrol süresi verilir. Kulaklık takman önerilir. Sayfa yenilenirse kaldığın satırdan sürdürebilirsin.</p>
        <div className="mb-4"><VoiceNotice english={english} /></div>
        <div className="flex flex-wrap items-end gap-3 mb-4">
          <RateSelect id="lt-rate" rate={rate} setRate={setRate} />
          <span className="text-[13px] text-mute self-center max-w-[48ch]">Sınav normal hızdadır; yavaş hız sadece ısınma içindir.</span>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {LISTENING_TESTS.map(t => {
            const done = results.filter(r => r.mode === 'test' && r.testId === t.id);
            const best = done.reduce((m, r) => Math.max(m ?? 0, r.band), null);
            return (
              <div key={t.id} className="rounded-xl border border-line p-4 flex flex-col gap-2">
                <div className="flex items-baseline justify-between gap-2">
                  <div className="font-display font-extrabold text-[20px]">{t.title}</div>
                  {best != null ? <Pill tone="ok">en iyi {fmtBand(best)}</Pill> : <Pill>çözülmedi</Pill>}
                </div>
                <ol className="text-[14px] text-mute space-y-0.5">{t.parts.map(p => <li key={p.id}>Part {p.n} · {p.title}</li>)}</ol>
                <Btn kind="primary" className="mt-1 self-start" disabled={!synth} onClick={() => onStart(t.id, rate)}><Ic n="Play" />Testi başlat</Btn>
              </div>
            );
          })}
        </div>
      </Card>
      <Card className="p-4 sm:p-5">
        <h3 className="font-display font-extrabold text-[22px] mb-2">Test geçmişi</h3>
        {results.filter(r => r.mode === 'test').length ? (
          <ul className="divide-y divide-line">
            {results.filter(r => r.mode === 'test').map(r => (
              <li key={r.id} className="flex flex-wrap items-center gap-3 py-2.5">
                <div className="font-display font-extrabold text-[30px] w-14 text-accent">{fmtBand(r.band)}</div>
                <div className="flex-1 min-w-[200px]">
                  <div className="font-semibold">{TEST_BY_ID[r.testId]?.title || 'Listening testi'}</div>
                  <div className="text-[13px] text-mute">{fmtDate(r.date)} · {r.correct}/{r.total} doğru · {fmtClock(r.seconds)} dk</div>
                </div>
                <Btn className="!min-h-[38px]" onClick={() => openReview(r.id)}><Ic n="Eye" size={16} />İncele</Btn>
              </li>
            ))}
          </ul>
        ) : <Empty icon="Headphones">Henüz tam test çözmedin.</Empty>}
      </Card>
    </div>
  );
};

const TestExam = ({ wip, setWip, submit, english }) => {
  const parts = TEST_BY_ID[wip.testId].parts.map(p => PART_BY_ID[p.id]);
  const audioPart = parts[Math.min(wip.part, parts.length - 1)];
  const [view, setView] = useState(wip.part);
  const [now, setNow] = useState(Date.now());
  const [blocked, setBlocked] = useState(false);
  const player = usePlayer();
  const submitted = useRef(false);
  const begun = useRef(null);
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 500); return () => clearInterval(t); }, []);
  useEffect(() => { setView(wip.part); }, [wip.part]);

  const finishPart = () => {
    setWip(w => (w.part < parts.length - 1
      ? { ...w, part: w.part + 1, phase: 'read', phaseEnds: Date.now() + READ_SECONDS * 1000, line: 0 }
      : { ...w, phase: 'check', phaseEnds: Date.now() + CHECK_SECONDS * 1000, line: 0 }));
  };
  const playFrom = (from) => {
    setBlocked(false);
    begun.current = `${wip.part}`;
    if (wip.phase !== 'play') setWip(w => ({ ...w, phase: 'play', line: from }));
    player.play({
      part: audioPart, cast: castFor(audioPart.speakers, english), from, rate: wip.rate || 1,
      onLine: (li) => setWip(w => (w.line === li ? w : { ...w, line: li })),
      onEnd: finishPart,
      onError: (e) => { if (e === 'not-allowed') setBlocked(true); }
    });
  };

  const left = (wip.phaseEnds - now) / 1000;
  /* Okuma süresi bitince ses kendiliğinden başlar; kontrol süresi bitince teslim edilir */
  useEffect(() => {
    if (wip.phase === 'read' && left <= 0 && begun.current !== `${wip.part}`) playFrom(0);
    if (wip.phase === 'check' && left <= 0 && !submitted.current) { submitted.current = true; submit(true); }
  }, [wip.phase, left <= 0, wip.part]);

  const part = parts[view];
  const answers = wip.answers?.[part.id] || {};
  const setAnswers = (fn) => setWip(w => ({ ...w, answers: { ...w.answers, [part.id]: typeof fn === 'function' ? fn(w.answers?.[part.id] || {}) : fn } }));
  const totalQ = parts.reduce((a, p) => a + p.questions.length, 0);
  const answeredAll = parts.reduce((a, p) => a + answeredIn(p, wip.answers?.[p.id]), 0);
  const stalled = wip.phase === 'play' && !player.playing;

  return (
    <div className="space-y-3">
      <Card className="p-2.5 sm:p-3 sticky top-[64px] z-20 space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap gap-1.5 flex-1">
            {parts.map((p, i) => (
              <button key={p.id} onClick={() => setView(i)} aria-current={i === view ? 'step' : undefined}
                className={`rounded-lg border px-3 min-h-[44px] text-left ${i === view ? 'border-ink bg-ink text-bg' : 'border-line bg-card hover:bg-soft'}`}>
                <div className="font-bold text-[14px] leading-tight flex items-center gap-1">Part {p.n}{i === wip.part && wip.phase !== 'check' && <Ic n="Volume2" size={13} />}</div>
                <div className={`text-[12px] tabular-nums ${i === view ? 'opacity-80' : 'text-mute'}`}>{startNoOf(p)}–{startNoOf(p) + p.questions.length - 1} · {answeredIn(p, wip.answers?.[p.id])}/{p.questions.length}</div>
              </button>
            ))}
          </div>
          <Btn kind="primary" onClick={() => { if (window.confirm(`${answeredAll}/${totalQ} soru cevaplandı. Testi teslim etmek istiyor musun?`)) { submitted.current = true; player.stop(); submit(false); } }}><Ic n="Send" />Teslim et</Btn>
        </div>
        <div className={`rounded-lg px-3 py-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[15px] ${wip.phase === 'play' ? 'bg-hl' : 'bg-soft'}`} role="status">
          {wip.phase === 'read' && <>
            <Ic n="BookOpen" size={18} />
            <span><b>Part {audioPart.n}</b> soruları okuma süresi: <b className="tabular-nums">{fmtClock(left)}</b></span>
            <Btn className="!min-h-[36px] !px-3 ml-auto" onClick={() => playFrom(0)}><Ic n="Play" size={16} />Hazırım, başlat</Btn>
          </>}
          {wip.phase === 'play' && <>
            <Ic n="Volume2" size={18} />
            <span><b>Part {audioPart.n}</b> {player.playing ? `çalıyor · ${player.line + 1}/${audioPart.script.length}. satır` : `durdu · ${wip.line + 1}. satırda`}</span>
            {stalled && <Btn kind="ink" className="!min-h-[36px] !px-3 ml-auto" onClick={() => playFrom(wip.line || 0)}><Ic n="Play" size={16} />Sesi sürdür</Btn>}
            {!stalled && <button className="ml-auto text-[13px] underline text-mute min-h-[36px]" onClick={() => playFrom(wip.line || 0)}>Ses takıldı mı? Bu satırdan sürdür</button>}
          </>}
          {wip.phase === 'check' && <>
            <Ic n="CheckCheck" size={18} />
            <span>Ses bitti. Cevaplarını kontrol et: <b className="tabular-nums">{fmtClock(left)}</b> sonra otomatik teslim edilir.</span>
          </>}
          {blocked && <span className="w-full text-bad text-[14px]">Tarayıcı sesi kendiliğinden başlatmaya izin vermedi; “Sesi sürdür” ya da “Hazırım, başlat” düğmesine bas.</span>}
        </div>
      </Card>

      <Card className="p-4 sm:p-5">
        <div className="mb-4"><PartHeader part={part} /></div>
        {view !== wip.part && wip.phase !== 'check' && <p className="text-[14px] text-mute mb-3">Şu an Part {audioPart.n} çalıyor; bu bölümün cevaplarını değiştirebilirsin.</p>}
        <QuestionSet set={part} answers={answers} setAnswers={setAnswers} checked={false} startNo={startNoOf(part)} />
      </Card>
    </div>
  );
};

/* Sonuç / inceleme: bölüm sekmeleri, cevaplar, konuşma metni ve serbest dinleme */
const ResultReview = ({ result, english, onClose }) => {
  const [open, setOpen] = useState(0);
  const [showText, setShowText] = useState(false);
  const [line, setLine] = useState(-1);
  const [rate, setRate] = useRate();
  const player = usePlayer();
  const part = PART_BY_ID[result.partIds[open]];
  const switchTo = (i) => { player.stop(); setOpen(i); setShowText(false); setLine(-1); };
  return (
    <div className="space-y-4">
      <Card className="p-4 sm:p-5 bg-ink text-bg border-ink">
        <div className="flex flex-wrap items-center gap-5">
          <div><div className="text-[13px] opacity-75">Listening bandı{result.mode === 'part' ? ' (tahmini)' : ''}</div><div className="font-display font-extrabold text-[60px] leading-none">{fmtBand(result.band)}</div></div>
          <div className="flex-1 min-w-[220px] text-[15px] leading-snug">
            <b>{result.correct}/{result.total} doğru</b>{result.total !== 40 ? ` → 40 soruda ${result.raw40}` : ''} · {TEST_BY_ID[result.testId]?.title}<br />
            <span className="opacity-80">{fmtDate(result.date)} · süre {fmtClock(result.seconds)}{result.timeUp ? ' · kontrol süresi doldu, otomatik teslim' : ''}</span>
          </div>
          <Btn onClick={() => { player.stop(); onClose(); }} className="!bg-bg !text-ink"><Ic n="Check" />Bitti</Btn>
        </div>
        {result.perPart.length > 1 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4">
            {result.perPart.map(p => (
              <div key={p.partId} className="rounded-lg bg-bg/10 p-2.5">
                <div className="text-[12px] opacity-75">Part {p.n}</div>
                <div className="font-semibold leading-tight truncate">{p.title}</div>
                <div className="font-display font-extrabold text-[22px] tabular-nums">{p.correct}/{p.total}</div>
              </div>
            ))}
          </div>
        )}
      </Card>
      {result.partIds.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {result.partIds.map((id, i) => (
            <button key={id} onClick={() => switchTo(i)} aria-pressed={i === open} className={`rounded-lg border px-3 min-h-[44px] font-semibold ${i === open ? 'border-ink bg-ink text-bg' : 'border-line bg-card hover:bg-soft'}`}>Part {result.perPart[i].n} · {result.perPart[i].correct}/{result.perPart[i].total}</button>
          ))}
        </div>
      )}
      {part ? (
        <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-4 items-start">
          <Card className="p-4 sm:p-5 space-y-4 lg:sticky lg:top-[84px]">
            <PartHeader part={part} />
            <FreePlayer part={part} english={english} rate={rate} setRate={setRate} player={player} line={line} setLine={setLine} idPrefix="lr" />
            <button className="font-semibold underline min-h-[40px] text-[15px]" onClick={() => setShowText(v => !v)}>{showText ? 'Konuşma metnini gizle' : 'Konuşma metnini göster'}</button>
            {showText && <div className="max-h-[50vh] overflow-auto -mx-1"><Transcript part={part} line={player.playing ? player.line : -1} onPlayFrom={(i) => { setLine(i); player.play({ part, cast: castFor(part.speakers, english), from: i, rate, onLine: setLine, onEnd: () => setLine(-1) }); }} /></div>}
          </Card>
          <Card className="p-4 sm:p-5">
            <QuestionSet set={part} answers={result.answers?.[part.id] || {}} setAnswers={() => {}} checked startNo={startNoOf(part)} />
          </Card>
        </div>
      ) : <Empty>Bu bölüm artık bulunamıyor.</Empty>}
      <p className="text-[13px] text-mute">Yanlış yaptığın sorular <b>Hata Defteri</b>’ne eklendi; birkaç gün arayla yeniden sorulacak.</p>
    </div>
  );
};

const FullTest = ({ data, update, toast, english }) => {
  const wip = data.listeningWip;
  const [reviewId, setReviewId] = useState(null);
  const setWip = (fn) => update(d => ({ ...d, listeningWip: typeof fn === 'function' ? (d.listeningWip ? fn(d.listeningWip) : null) : fn }));

  const start = (testId, rate) => {
    const now = Date.now();
    setWip({ id: uid(), testId, rate, answers: {}, part: 0, phase: 'read', phaseEnds: now + READ_SECONDS * 1000, line: 0, startedAt: now });
    setReviewId(null);
    window.scrollTo({ top: 0 });
  };
  const submit = (timeUp) => {
    const w = data.listeningWip;
    if (!w) return;
    const partIds = TEST_BY_ID[w.testId].parts.map(p => p.id);
    const sc = scoreParts(partIds, w.answers);
    const res = { id: w.id, ts: Date.now(), date: todayStr(), mode: 'test', testId: w.testId, partIds, answers: w.answers, seconds: Math.round((Date.now() - w.startedAt) / 1000), timeUp: !!timeUp, ...sc };
    update(d => {
      let mistakes = d.mistakes || [];
      partIds.forEach(id => {
        const p = PART_BY_ID[id];
        p.questions.forEach(q => { if (!isCorrect(w.answers?.[id]?.[q.id], p.answerKey?.[q.id])) mistakes = addMistake(mistakes, { kind: 'listening', qid: q.id, setId: id }); });
      });
      return { ...d, listeningResults: [...(d.listeningResults || []), res].slice(-60), listeningWip: null, mistakes };
    });
    setReviewId(res.id);
    toast(`${timeUp ? 'Süre doldu' : 'Test teslim edildi'} · Listening bandı ${fmtBand(sc.band)}`);
    window.scrollTo({ top: 0 });
  };

  if (wip && TEST_BY_ID[wip.testId]) return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[14px]">
        <span className="text-mute">{TEST_BY_ID[wip.testId].title} · ses bir kez çalar</span>
        <button className="underline text-mute hover:text-bad min-h-[40px]" onClick={() => { if (window.confirm('Test kaydedilmeden silinsin mi?')) { synth?.cancel(); setWip(null); } }}>Testten vazgeç</button>
      </div>
      <TestExam key={wip.id} wip={wip} setWip={setWip} submit={submit} english={english} />
    </div>
  );
  const review = reviewId && (data.listeningResults || []).find(r => r.id === reviewId);
  if (review) return <ResultReview result={review} english={english} onClose={() => setReviewId(null)} />;
  return <TestSetup data={data} onStart={start} openReview={setReviewId} english={english} />;
};

/* =========================================================
   SONUÇLAR
   ========================================================= */
const ListeningHistory = ({ data, update, english }) => {
  const results = [...(data.listeningResults || [])].sort((a, b) => b.ts - a.ts);
  const [openId, setOpenId] = useState(null);
  const tests = results.filter(r => r.mode === 'test');
  const avg = results.length ? Math.round(results.reduce((s, r) => s + r.correct / r.total, 0) / results.length * 100) : null;
  const open = openId && results.find(r => r.id === openId);
  if (open) return <ResultReview result={open} english={english} onClose={() => setOpenId(null)} />;
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <Card className="p-4"><div className="text-[13px] text-mute font-semibold">Çözülen bölüm / test</div><div className="font-display font-extrabold text-[36px] leading-none mt-1">{results.length}</div></Card>
        <Card className="p-4"><div className="text-[13px] text-mute font-semibold">Ortalama doğru oranı</div><div className="font-display font-extrabold text-[36px] leading-none mt-1">{avg == null ? '–' : `%${avg}`}</div></Card>
        <Card className="p-4 col-span-2 sm:col-span-1"><div className="text-[13px] text-mute font-semibold">Son tam test bandı</div><div className="font-display font-extrabold text-[36px] leading-none mt-1 text-accent">{tests[0] ? fmtBand(tests[0].band) : '–'}</div></Card>
      </div>
      <Card className="p-4 sm:p-5">
        <div className="flex items-baseline justify-between gap-2 mb-2"><h3 className="font-display font-extrabold text-[22px]">Tüm denemeler</h3>
          {results.length > 0 && <button className="text-[13px] text-mute underline" onClick={() => { if (window.confirm('Listening sonuç geçmişi silinsin mi?')) update(d => ({ ...d, listeningResults: [] })); }}>Geçmişi temizle</button>}</div>
        {results.length ? (
          <div className="scroll"><table className="w-full text-[14px] min-w-[560px]">
            <thead><tr className="text-left text-mute"><th className="py-1.5">Tarih</th><th>Ne</th><th className="text-right">Doğru</th><th className="text-right">Band</th><th></th></tr></thead>
            <tbody>{results.map(r => (
              <tr key={r.id} className="border-t border-line">
                <td className="py-1.5 whitespace-nowrap">{fmtDate(r.date)}</td>
                <td>{r.mode === 'test' ? <b>{TEST_BY_ID[r.testId]?.title} (tam test)</b> : `${TEST_BY_ID[r.testId]?.title} · Part ${r.perPart[0]?.n} · ${r.perPart[0]?.title}`}</td>
                <td className="text-right tabular-nums">{r.correct}/{r.total}</td>
                <td className="text-right tabular-nums font-bold">{fmtBand(r.band)}{r.mode === 'part' ? '*' : ''}</td>
                <td className="text-right"><button className="underline text-mute hover:text-ink min-h-[36px] px-1" onClick={() => setOpenId(r.id)}>İncele</button></td>
              </tr>
            ))}</tbody>
          </table></div>
        ) : <Empty icon="Headphones">Henüz Listening sonucun yok.</Empty>}
        {results.some(r => r.mode === 'part') && <p className="text-[13px] text-mute mt-2">* Tek bölümden 40 soruya ölçeklenmiş tahmini band.</p>}
      </Card>
      <Card className="p-4 sm:p-5">
        <h3 className="font-display font-extrabold text-[22px] mb-2">Listening dönüşüm tablosu (40 soru)</h3>
        <div className="flex flex-wrap gap-1.5 text-[14px]">
          {LISTENING_BANDS.filter(([, b]) => b >= 4).map(([raw, b]) => <span key={raw} className="rounded-lg border border-line px-2 py-1 tabular-nums"><b>{fmtBand(b)}</b> · {raw}+</span>)}
        </div>
        <p className="text-[13px] text-mute mt-2">Tablo yaklaşıktır; resmi sınavlarda testten teste küçük farklar olabilir.</p>
      </Card>
    </div>
  );
};

/* =========================================================
   İPUÇLARI
   ========================================================= */
const TIPS = [
  ['Okuma süresini kullan', 'Her bölümden önceki 30 saniyede soruları oku, anahtar kelimelerin altını çiz ve boşluğa ne tür bir kelime geleceğini (isim, sayı, tarih, yer) tahmin et.'],
  ['Kelime sınırına uy', '“ONE WORD AND/OR A NUMBER” yazıyorsa iki kelime yazan cevap yanlış sayılır. Yazım hatası da yanlıştır; isimler harf harf okunur.'],
  ['Çeldiricilere dikkat', 'Konuşmacılar sık sık fikir değiştirir: “seven… sorry, half past seven”. İlk duyduğunu değil, son kesinleşen bilgiyi yaz.'],
  ['Eş anlamlıları dinle', 'Sorudaki kelime ses kaydında nadiren aynen geçer. “closed mainly because” sorusu kayıtta “the main reason … was” diye gelir.'],
  ['Soru sırası kayıt sırasıdır', 'Cevaplar kayıtta soruların sırasıyla gelir. Bir cevabı kaçırırsan takılma; bir sonraki soruya geç.'],
  ['Part 3 ve 4’e hazırlan', 'Part 3’te kimin ne düşündüğünü (katılma/katılmama) takip et. Part 4 tek kişilik bir derstir; başlıklar (first, next, finally) notların yapısını verir.'],
  ['Büyük harf ve sayılar', 'Büyük/küçük harf fark etmez. Sayıları rakamla yazmak (8, 96) en güvenlisidir; birimler (£, weeks) soru metninde zaten varsa tekrar yazma.']
];
const ListeningTips = () => (
  <Card className="p-4 sm:p-5">
    <h3 className="font-display font-extrabold text-[22px] mb-3">Listening stratejileri</h3>
    <ol className="space-y-3">
      {TIPS.map(([t, d], i) => (
        <li key={t} className="flex gap-3"><span className="font-display font-extrabold text-[20px] w-6 text-accent">{i + 1}</span><div><div className="font-semibold">{t}</div><div className="text-[15px] text-mute">{d}</div></div></li>
      ))}
    </ol>
  </Card>
);

/* =========================================================
   KABUK
   ========================================================= */
export const ListeningLab = (props) => {
  const english = useVoices();
  const [tab, setTab] = useState(props.data.listeningWip ? 'test' : props.initialSet && PART_BY_ID[props.initialSet] ? 'part' : 'test');
  const tabs = [
    { id: 'test', name: 'Tam test (4 bölüm)', icon: 'Headphones' },
    { id: 'part', name: 'Bölüm çalış', icon: 'ListMusic' },
    { id: 'history', name: 'Sonuçlarım', icon: 'BarChart3' },
    { id: 'tips', name: 'Strateji notları', icon: 'Lightbulb' }
  ];
  return (
    <div className="space-y-4">
      <div><H2>Listening Lab</H2><p className="text-mute max-w-[85ch]">Gerçek sınav düzeninde dinleme testleri: Part 1 günlük konuşma, Part 2 bilgilendirme konuşması, Part 3 akademik tartışma, Part 4 ders anlatımı. Konuşmalar cihazının İngilizce sesleriyle seslendirilir; cevaplar otomatik puanlanır, yanlışlar Hata Defteri’ne düşer.</p></div>
      <SubTabs tabs={tabs} value={tab} onChange={(t) => { synth?.cancel(); setTab(t); }} />
      {tab === 'test' && <FullTest {...props} english={english} />}
      {tab === 'part' && <PartPractice {...props} english={english} initialPart={props.initialSet} />}
      {tab === 'history' && <ListeningHistory {...props} english={english} />}
      {tab === 'tips' && <ListeningTips />}
    </div>
  );
};
