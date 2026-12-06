/* SpeakingLab.jsx — IELTS Speaking pratiği
   · Oturum: Part 1 (kısa sorular), Part 2 (konu kartı: 1 dk hazırlık + en fazla 2 dk konuşma), Part 3 (tartışma)
   · Kayıt: MediaRecorder ile ses (yalnızca bu sayfa açıkken dinlenebilir; kaydedilmez, hiçbir yere gönderilmez)
     + tarayıcının konuşma tanıma özelliğiyle canlı yazıya dökme (Chrome/Edge/Safari). Desteklenmiyorsa cevap yazılır.
   · Değerlendirme: yazıya dökülen cevaplar /api/score-speaking ile puanlanır (FC, LR, GRA; telaffuz hariç).
   Veri: speakingWip (devam eden oturum), speakingSessions[] (biten oturumlar: sorular, metinler, süreler, ai). */
import React, { useState, useEffect, useRef } from 'react';
import { uid, todayStr, fmtTime, fmtBand, copyText, Ic, Btn, Card, H2, Label, Pill, Empty } from '../lib/core.jsx';
import { questionText, SPEAKING_MODES, SPEAKING_CRITERIA, SPEAK_TIME, PREP_TIME, buildSession } from '../data/speaking.js';
import { cloudEnabled } from '../lib/cloud.js';
import { postAi, useElapsed, elapsedLabel } from './writing/AiFeedback.jsx';
import { NotebookButton } from './AiNotebook.jsx';

const SR = typeof window !== 'undefined' ? (window.SpeechRecognition || window.webkitSpeechRecognition) : null;
const MAX_SPEAK = 120;                       // her cevapta kayıt en fazla 2 dk (Part 2'de sınavdaki gibi)
const audioStore = new Map();                // `${oturumId}:${soruId}` → ses adresi (yalnızca sayfa açıkken)
const wordsOf = (s) => (String(s || '').trim().match(/\S+/g) || []).length;
const wpmOf = (w, sec) => (sec >= 5 ? Math.round(w / (sec / 60)) : null);
const PART_TIP = {
  1: 'Kısa ve doğrudan cevap ver, bir neden ya da örnekle genişlet (≈ 20–30 sn).',
  2: 'Kartın tüm maddelerine değin; 2 dakikayı doldurmaya çalış. Süre dolunca kayıt durur.',
  3: 'Fikrini söyle, gerekçelendir, karşılaştır ya da örnek ver (≈ 40–60 sn).'
};

/* ---------------- Mikrofon + konuşma tanıma ---------------- */
const useRecorder = () => {
  const [state, setState] = useState('idle');   // idle | starting | rec
  const [elapsed, setElapsed] = useState(0);
  const [live, setLive] = useState('');
  const ref = useRef(null);

  useEffect(() => {
    if (state !== 'rec') return;
    const t = setInterval(() => setElapsed(Math.floor((Date.now() - ref.current.t0) / 1000)), 250);
    return () => clearInterval(t);
  }, [state]);
  /* Sayfadan çıkılırsa mikrofonu kapat */
  useEffect(() => () => {
    const st = ref.current;
    if (st?.on) { st.on = false; try { st.sr?.abort(); } catch (e) { } try { st.rec?.stop(); } catch (e) { } st.stream.getTracks().forEach(t => t.stop()); }
  }, []);

  const start = async () => {
    setState('starting');
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); }
    catch (e) {
      setState('idle');
      throw new Error(e?.name === 'NotAllowedError' ? 'Mikrofon izni verilmedi. Adres çubuğundaki kilit simgesinden mikrofona izin ver ya da cevabını yazarak gir.' : 'Mikrofon açılamadı. Bağlı bir mikrofon olduğundan emin ol ya da cevabını yazarak gir.');
    }
    const st = { stream, chunks: [], t0: Date.now(), finals: [], interim: '', on: true, rec: null, sr: null, srError: '' };
    try {
      st.rec = new MediaRecorder(stream);
      st.rec.ondataavailable = (e) => { if (e.data && e.data.size) st.chunks.push(e.data); };
      st.rec.start();
    } catch (e) { st.rec = null; }
    if (SR) {
      const sr = new SR();
      sr.lang = 'en-GB'; sr.continuous = true; sr.interimResults = true;
      sr.onresult = (ev) => {
        let interim = '';
        for (let i = ev.resultIndex; i < ev.results.length; i++) {
          const r = ev.results[i];
          if (r.isFinal) st.finals.push(r[0].transcript.trim()); else interim += r[0].transcript;
        }
        st.interim = interim.trim();
        setLive([...st.finals, st.interim].join(' ').replace(/\s+/g, ' ').trim());
      };
      sr.onerror = (ev) => { if (['not-allowed', 'service-not-allowed', 'network', 'language-not-supported'].includes(ev.error)) st.srError = ev.error; };
      /* Tarayıcı sessizlikte tanımayı kendiliğinden bitirebilir: kayıt sürüyorsa yeniden başlat */
      sr.onend = () => { if (st.on && !st.srError) { if (st.interim) { st.finals.push(st.interim); st.interim = ''; } try { sr.start(); } catch (e) { } } };
      try { sr.start(); st.sr = sr; } catch (e) { st.sr = null; }
    }
    ref.current = st;
    setLive(''); setElapsed(0); setState('rec');
  };

  /* Kaydı bitir → { url, seconds, text, srError } */
  const stop = () => new Promise((resolve) => {
    const st = ref.current;
    if (!st?.on) return resolve(null);
    st.on = false;
    const seconds = Math.max(1, Math.round((Date.now() - st.t0) / 1000));
    const finish = () => {
      st.stream.getTracks().forEach(t => t.stop());
      const url = st.chunks.length ? URL.createObjectURL(new Blob(st.chunks, { type: st.rec?.mimeType || 'audio/webm' })) : null;
      setState('idle');
      resolve({ url, seconds, text: [...st.finals, st.interim].join(' ').replace(/\s+/g, ' ').trim(), srError: st.srError });
    };
    if (st.sr) { try { st.sr.stop(); } catch (e) { } }
    /* Tanıyıcının son kelimeleri teslim etmesi için kısa bekleme */
    setTimeout(() => {
      if (st.rec && st.rec.state !== 'inactive') { st.rec.onstop = finish; try { st.rec.stop(); } catch (e) { finish(); } } else finish();
    }, st.sr ? 800 : 0);
  });

  return { state, elapsed, live, start, stop };
};

/* ---------------- Tek soru ---------------- */
const Question = ({ wipId, qid, ans, setAns, onNext, isLast, toast }) => {
  const q = questionText(qid);
  const rec = useRecorder();
  const [err, setErr] = useState('');
  const [typing, setTyping] = useState(false);
  const [prep, setPrep] = useState(q.part === 2 && !ans.transcript ? PREP_TIME : null);   // Part 2 hazırlık süresi
  const [notes, setNotes] = useState('');
  const autoStopped = useRef(false);
  const audio = audioStore.get(`${wipId}:${qid}`);
  const recording = rec.state === 'rec';

  const begin = async () => {
    setErr(''); setPrep(null);
    try { await rec.start(); } catch (e) { setErr(e.message); setTyping(true); }
  };
  const end = async () => {
    const r = await rec.stop();
    if (!r) return;
    if (r.url) { const old = audioStore.get(`${wipId}:${qid}`); if (old) URL.revokeObjectURL(old); audioStore.set(`${wipId}:${qid}`, r.url); }
    setAns({ transcript: r.text, seconds: r.seconds, asr: !!SR && !r.srError });
    if (!r.text) { setTyping(true); setErr(SR ? (r.srError ? 'Konuşma yazıya dökülemedi (tarayıcının tanıma hizmetine ulaşılamadı). Kaydını dinleyip cevabını aşağıya yazabilirsin.' : 'Hiç kelime algılanmadı. Mikrofonun açık mı? Tekrar kaydet ya da cevabını yaz.') : 'Bu tarayıcı konuşmayı yazıya dökemiyor. Kaydını dinleyip cevabını aşağıya yaz.'); }
  };

  /* Part 2 hazırlık geri sayımı; bitince konuşma kendiliğinden başlar */
  useEffect(() => {
    if (prep == null) return;
    if (prep <= 0) { begin(); return; }
    const t = setTimeout(() => setPrep(p => p - 1), 1000);
    return () => clearTimeout(t);
  }, [prep]);
  /* En fazla 2 dakika */
  useEffect(() => {
    if (!recording) { autoStopped.current = false; return; }
    if (rec.elapsed >= MAX_SPEAK && !autoStopped.current) { autoStopped.current = true; end(); if (q.part === 2) toast('2 dakika doldu: sınavda da examiner burada keser'); }
  }, [rec.elapsed, recording]);

  const target = SPEAK_TIME[q.part];
  const words = wordsOf(ans.transcript);
  const has = !!(ans.transcript || '').trim();

  return (
    <Card className="p-4 sm:p-6">
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <Pill tone={q.part === 1 ? 'hl' : q.part === 2 ? 'accent' : 'ok'}>Part {q.part}</Pill>
        {q.part !== 2 && <span className="text-[14px] text-mute">{q.topic}</span>}
      </div>

      {q.part === 2 ? (
        <div className="rounded-xl border-2 border-ink p-4 mb-4">
          <p className="serif text-[22px] font-semibold leading-snug">{q.text}</p>
          <p className="text-[15px] mt-2 mb-1">You should say:</p>
          <ul className="list-disc pl-6 serif text-[17px] space-y-0.5">{q.points.map((p, i) => <li key={i}>{p}</li>)}</ul>
        </div>
      ) : <p className="serif text-[24px] leading-snug mb-4">{q.text}</p>}

      {prep != null && (
        <div className="rounded-xl bg-soft p-4 mb-4 space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="font-display font-extrabold text-[34px] tabular-nums leading-none"><Ic n="Timer" size={24} className="inline -mt-1 mr-1" />{fmtTime(prep)}</div>
            <div className="flex-1 min-w-[180px] text-[14px] text-mute">Hazırlık süresi. Not alabilirsin; süre bitince kayıt kendiliğinden başlar.</div>
            <Btn kind="ink" onClick={begin}><Ic n="Mic" />Hazırım, konuşmaya başla</Btn>
          </div>
          <div><Label htmlFor="p2notes">Notların (yalnızca sende kalır)</Label>
            <textarea id="p2notes" rows={3} value={notes} onChange={e => setNotes(e.target.value)} className="w-full rounded-lg border border-line bg-card text-ink p-2.5 text-[16px]" placeholder="anahtar kelimeler…" /></div>
        </div>
      )}
      {q.part === 2 && prep == null && notes && <div className="rounded-lg bg-soft p-2.5 mb-3 text-[14px] whitespace-pre-wrap"><b>Notların:</b> {notes}</div>}

      {prep == null && (
        <div className="space-y-3">
          {recording ? (
            <div className="rounded-xl border-2 border-accent p-4 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-accent animate-pulse" aria-hidden="true" />
                <span className="font-display font-extrabold text-[30px] tabular-nums leading-none">{fmtTime(rec.elapsed)}</span>
                <span className="text-[14px] text-mute">/ {q.part === 2 ? '2:00' : `önerilen ≈ ${fmtTime(target)}`}</span>
                <Btn kind="primary" className="ml-auto" onClick={end}><Ic n="Square" />Bitir</Btn>
              </div>
              <div className="h-2 rounded-full bg-soft overflow-hidden"><div className={`h-full ${rec.elapsed > target ? 'bg-ok' : 'bg-accent'}`} style={{ width: `${Math.min(100, rec.elapsed / target * 100)}%` }} /></div>
              <p className="serif text-[17px] leading-relaxed min-h-[2.5em]" aria-live="polite">{rec.live || <span className="text-mute">{SR ? 'Dinleniyor… konuştukça metin burada görünür.' : 'Kaydediliyor… (bu tarayıcı yazıya dökemiyor; sonra cevabını yazabilirsin)'}</span>}</p>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <Btn kind={has ? undefined : 'primary'} onClick={begin} disabled={rec.state === 'starting'}><Ic n={has ? 'RotateCcw' : 'Mic'} />{rec.state === 'starting' ? 'Mikrofon açılıyor…' : has ? 'Tekrar kaydet' : 'Konuşmaya başla'}</Btn>
              {!has && !typing && <button className="underline text-mute hover:text-ink min-h-[44px] text-[14px]" onClick={() => setTyping(true)}>ya da yazarak cevapla</button>}
              <span className="text-[13px] text-mute w-full sm:w-auto sm:ml-2">{PART_TIP[q.part]}</span>
            </div>
          )}
          {err && <p className="text-[14px] bg-accentsoft rounded-lg p-2.5">{err}</p>}
          {audio && !recording && <audio controls src={audio} className="w-full max-w-md" />}
          {!recording && (has || typing) && (
            <div>
              <Label htmlFor="sp-tr">{ans.asr ? 'Yazıya dökülen cevabın (tanıma hatalarını düzeltebilirsin)' : 'Cevabın'}</Label>
              <textarea id="sp-tr" rows={q.part === 2 ? 6 : 3} spellCheck={false} value={ans.transcript || ''} onChange={e => setAns({ transcript: e.target.value })}
                className="w-full rounded-lg border-2 border-line bg-card text-ink p-2.5 text-[17px] serif leading-relaxed" placeholder="Söylediğini (ya da söyleyeceğini) İngilizce yaz…" />
              <div className="text-[13px] text-mute mt-1">{words} kelime{ans.seconds ? ` · ${ans.seconds} sn${wpmOf(words, ans.seconds) ? ` · ≈ ${wpmOf(words, ans.seconds)} kelime/dk` : ''}` : ''}</div>
            </div>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-end gap-2 mt-5 border-t border-line pt-4">
        {!has && prep == null && !recording && <span className="text-[13px] text-mute mr-auto">Cevapsız geçebilirsin; değerlendirmeye yalnızca cevapladıkların girer.</span>}
        <Btn kind="ink" onClick={onNext} disabled={recording || rec.state === 'starting'}>{isLast ? <><Ic n="CheckCheck" />Bitir ve sonuçlara geç</> : <>Sonraki soru<Ic n="ChevronRight" /></>}</Btn>
      </div>
    </Card>
  );
};

/* ---------------- Oturum ---------------- */
const Session = ({ wip, update, toast, onFinished }) => {
  const qid = wip.qids[wip.cur];
  const setWip = (fn) => update(d => (d.speakingWip ? { ...d, speakingWip: fn(d.speakingWip) } : d));
  const setAns = (patch) => setWip(w => ({ ...w, answers: { ...w.answers, [qid]: { ...(w.answers[qid] || {}), ...patch } } }));
  const answered = wip.qids.filter(id => (wip.answers[id]?.transcript || '').trim()).length;

  const finish = () => {
    const items = wip.qids.map(id => ({ qid: id, transcript: (wip.answers[id]?.transcript || '').trim(), seconds: wip.answers[id]?.seconds || 0, asr: !!wip.answers[id]?.asr })).filter(it => it.transcript);
    if (!items.length) {
      if (!confirm('Hiçbir soruyu cevaplamadın. Oturum kaydedilmeden kapatılsın mı?')) return;
      update(d => ({ ...d, speakingWip: null })); return;
    }
    const s = { id: wip.id, ts: Date.now(), date: todayStr(), mode: wip.mode, items, asr: items.some(it => it.asr) };
    update(d => ({ ...d, speakingWip: null, speakingSessions: [...(d.speakingSessions || []), s].slice(-60) }));
    toast('Oturum kaydedildi');
    onFinished(s.id);
  };
  const next = () => {
    if (wip.cur >= wip.qids.length - 1) return finish();
    setWip(w => ({ ...w, cur: w.cur + 1 })); window.scrollTo({ top: 0 });
  };
  const partOf = (id) => questionText(id)?.part;

  return (
    <div className="max-w-3xl mx-auto space-y-3">
      <div className="flex items-center gap-3">
        <div className="flex-1">
          <div className="flex justify-between text-[14px] mb-1"><span className="font-semibold">Soru {wip.cur + 1} / {wip.qids.length}</span><span className="text-mute">{answered} cevaplandı</span></div>
          <div className="flex gap-1" aria-hidden="true">
            {wip.qids.map((id, i) => <div key={id} className={`h-2 flex-1 rounded-full ${i === wip.cur ? 'bg-accent' : (wip.answers[id]?.transcript || '').trim() ? 'bg-ink' : 'bg-soft'} ${i > 0 && partOf(id) !== partOf(wip.qids[i - 1]) ? 'ml-2' : ''}`} />)}
          </div>
        </div>
        <Btn onClick={finish}><Ic n="Flag" />Bitir</Btn>
      </div>
      <Question key={qid} wipId={wip.id} qid={qid} ans={wip.answers[qid] || {}} setAns={setAns} onNext={next} isLast={wip.cur >= wip.qids.length - 1} toast={toast} />
      <div className="flex justify-between">
        <Btn disabled={wip.cur === 0} onClick={() => setWip(w => ({ ...w, cur: Math.max(0, w.cur - 1) }))}><Ic n="ChevronLeft" />Önceki</Btn>
        <button className="underline text-mute hover:text-bad text-[14px] min-h-[44px]" onClick={() => { if (confirm('Oturum silinsin mi? Cevapların kaydedilmez.')) update(d => ({ ...d, speakingWip: null })); }}>Oturumu iptal et</button>
      </div>
    </div>
  );
};

/* ---------------- AI değerlendirmesi ---------------- */
const promptOf = (s, targetBand) => `You are an IELTS Speaking examiner. Below are my answers from a practice session (${s.asr ? 'speech-recognition transcripts, punctuation may be missing' : 'typed'}). My target is Band ${targetBand}.
Give a band (0–9) with a short justification for Fluency and Coherence, Lexical Resource, and Grammatical Range and Accuracy (pronunciation cannot be judged from text). Then list my 5 most important errors with corrections, suggest better vocabulary, rewrite my weakest answer at Band 8, and give 3 concrete next steps. Please explain in Turkish.

${s.items.map((it, i) => { const q = questionText(it.qid); return `Q${i + 1} (Part ${q.part}${it.seconds ? `, ${it.seconds} s` : ''}): ${q.text}${q.points ? ` — You should say: ${q.points.join('; ')}` : ''}\nA: ${it.transcript}`; }).join('\n\n')}`;

const SpeakingAi = ({ s, data, update, toast }) => {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const elapsed = useElapsed(busy);
  const ai = s.ai;
  const targetBand = data.profile?.targetBand || 7;
  const run = async () => {
    setBusy(true); setErr('');
    try {
      const body = await postAi('/api/score-speaking', { items: s.items.map(({ qid, transcript, seconds }) => ({ qid, transcript, seconds })), targetBand, asr: s.asr });
      update(d => ({ ...d, speakingSessions: (d.speakingSessions || []).map(x => x.id === s.id ? { ...x, ai: { ...body.result, at: Date.now(), model: body.model, provider: body.provider } } : x) }));
      toast(`AI değerlendirmesi hazır · bugün ${body.used}/${body.limit}`);
    } catch (e) { setErr(e.message || String(e)); } finally { setBusy(false); }
  };
  const copy = async () => toast((await copyText(promptOf(s, targetBand))) ? 'İstem kopyalandı: bir AI sohbetine yapıştır' : 'Kopyalanamadı');
  const nb = { data, update, toast };
  const src = { kind: 'speaking', label: 'Speaking' };

  return (
    <Card className="p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-3">
        <div className="w-11 h-11 rounded-xl bg-hl flex items-center justify-center shrink-0"><Ic n="Sparkles" size={22} /></div>
        <div className="flex-1 min-w-[200px]">
          <h3 className="font-display font-extrabold text-[22px] leading-tight">AI değerlendirmesi</h3>
          <p className="text-[14px] text-mute">{ai ? `${new Date(ai.at).toLocaleString('tr-TR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })} · yazıya dökülen cevaplardan tahmini puan${ai.model ? ` · ${ai.model}` : ''}` : 'Cevaplarının metni akıcılık, kelime ve dilbilgisi kriterlerine göre puanlanır. Telaffuz metinden değerlendirilemez. Yaklaşık 30–90 saniye sürer.'}</p>
        </div>
        {ai && <div className="text-right"><div className="text-[12px] text-mute font-semibold">Tahmini bant (telaffuz hariç)</div><div className="font-display font-extrabold text-[40px] leading-none text-accent">{fmtBand(ai.band)}</div></div>}
      </div>
      <div className="flex flex-wrap items-center gap-2 mt-3">
        {cloudEnabled && <Btn kind={ai ? undefined : 'primary'} onClick={run} disabled={busy}><Ic n={busy ? 'Loader2' : ai ? 'RefreshCw' : 'Sparkles'} className={busy ? 'animate-spin' : ''} />{busy ? `Değerlendiriliyor… ${elapsedLabel(elapsed)}` : ai ? 'Yeniden değerlendir' : 'AI ile puanla'}</Btn>}
        <button className="underline text-mute hover:text-ink min-h-[44px] text-[14px]" onClick={copy}>{cloudEnabled ? 'ya da istemi kopyala, başka bir AI sohbetine yapıştır' : 'İstemi kopyala ve bir AI sohbetine yapıştır'}</button>
      </div>
      {busy && <p className="text-[14px] text-mute mt-2">Cevaplar değerlendiriliyor; bu sayfadan ayrılma. Genelde 30–90 saniye sürer; en geç 4–5 dakikada sonuç ya da hata mesajı gelir.</p>}
      {err && <p className="text-[14px] bg-accentsoft rounded-lg p-2.5 mt-3">{err}</p>}

      {ai && (
        <div className="mt-4 space-y-4">
          {ai.overall && <div className="rounded-lg bg-soft p-3 text-[15px] leading-relaxed">{ai.overall}</div>}
          <ul className="grid md:grid-cols-3 gap-2">
            {SPEAKING_CRITERIA.map(c => (
              <li key={c.id} className="border border-line rounded-lg p-2.5">
                <div className="flex items-center justify-between gap-2"><span className="font-semibold leading-tight">{c.name}</span><Pill tone={ai.scores[c.id] >= 7 ? 'ok' : ai.scores[c.id] >= 6 ? 'hl' : 'accent'}>{ai.scores[c.id]}</Pill></div>
                {ai.comments?.[c.id] && <p className="text-[14px] text-mute mt-1 leading-snug">{ai.comments[c.id]}</p>}
              </li>
            ))}
          </ul>
          {ai.strengths?.length > 0 && <div><div className="font-semibold mb-1">Güçlü yanlar</div><ul className="list-disc pl-5 text-[14px] space-y-0.5">{ai.strengths.map((x, i) => <li key={i}>{x}</li>)}</ul></div>}
          {ai.errors?.length > 0 && (
            <div><div className="flex flex-wrap items-center justify-between gap-2 mb-1"><span className="font-semibold">Önemli hatalar</span><NotebookButton kind="errors" items={ai.errors} src={src} {...nb} /></div>
              <ul className="space-y-2">{ai.errors.map((e, i) => (
                <li key={i} className="rounded-lg bg-soft p-2.5 text-[14px]">
                  <div className="line-through decoration-bad/70 serif">{e.original}</div>
                  <div className="serif font-semibold mt-0.5 flex gap-1.5"><Ic n="ArrowRight" size={15} className="text-ok mt-1 shrink-0" />{e.corrected}</div>
                  <div className="text-mute mt-1">{e.explanation}</div>
                </li>
              ))}</ul></div>
          )}
          {ai.upgrades?.length > 0 && (
            <div><div className="flex flex-wrap items-center justify-between gap-2 mb-1"><span className="font-semibold">Daha doğal ifadeler</span><NotebookButton kind="words" items={ai.upgrades} src={src} {...nb} /></div>
              <ul className="flex flex-wrap gap-1.5 text-[14px]">{ai.upgrades.map((u, i) => <li key={i} className="rounded-lg border border-line px-2 py-1 serif">{u.from} <span className="text-mute">→</span> <b>{u.to}</b></li>)}</ul></div>
          )}
          {ai.modelAnswer && (
            <details className="rounded-lg border border-line p-2.5"><summary className="cursor-pointer font-semibold">Band 8–9 örnek cevap</summary>
              <p className="text-[14px] text-mute mt-2">{ai.modelAnswer.question}</p>
              <p className="serif text-[16px] leading-relaxed mt-1 whitespace-pre-wrap">{ai.modelAnswer.answer}</p></details>
          )}
          {ai.nextSteps?.length > 0 && <div><div className="font-semibold mb-1">Hedef banda ({fmtBand(targetBand)}) için sonraki adımlar</div><ol className="list-decimal pl-5 text-[15px] space-y-1">{ai.nextSteps.map((x, i) => <li key={i}>{x}</li>)}</ol></div>}
          <p className="text-[12px] text-mute">AI puanı tahminidir; resmi sınav puanı değildir. Bant, telaffuz hariç 3 kriterin ortalamasıdır.</p>
        </div>
      )}
    </Card>
  );
};

/* ---------------- Sonuç ekranı ---------------- */
const Review = ({ s, data, update, toast, onBack }) => {
  const totalWords = s.items.reduce((a, it) => a + wordsOf(it.transcript), 0);
  const totalSec = s.items.reduce((a, it) => a + (it.seconds || 0), 0);
  const timed = s.items.filter(it => it.seconds >= 5);
  const wpm = timed.length ? wpmOf(timed.reduce((a, it) => a + wordsOf(it.transcript), 0), timed.reduce((a, it) => a + it.seconds, 0)) : null;
  const mode = SPEAKING_MODES.find(m => m.id === s.mode);
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <Btn onClick={onBack}><Ic n="ArrowLeft" />Speaking</Btn>
        <div>
          <H2 className="!text-[24px]">{mode?.name || 'Speaking'} · {new Date(s.ts).toLocaleString('tr-TR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}</H2>
          <p className="text-[14px] text-mute">{s.items.length} cevap · {totalWords} kelime{totalSec ? ` · ${fmtTime(totalSec)} konuşma` : ''}{wpm ? ` · ortalama ≈ ${wpm} kelime/dk` : ''}</p>
        </div>
      </div>
      <SpeakingAi s={s} data={data} update={update} toast={toast} />
      <Card className="overflow-hidden">
        <h3 className="font-display font-extrabold text-[20px] p-4 pb-2">Cevapların</h3>
        <ol className="divide-y divide-line">
          {s.items.map((it, i) => {
            const q = questionText(it.qid);
            const w = wordsOf(it.transcript);
            const audio = audioStore.get(`${s.id}:${it.qid}`);
            return (
              <li key={it.qid} className="p-4 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2"><Pill tone={q.part === 1 ? 'hl' : q.part === 2 ? 'accent' : 'ok'}>Part {q.part}</Pill><span className="font-semibold">{i + 1}. {q.text}</span></div>
                <p className="serif text-[17px] leading-relaxed">{it.transcript}</p>
                <div className="text-[13px] text-mute">{w} kelime{it.seconds ? ` · ${it.seconds} sn${wpmOf(w, it.seconds) ? ` · ≈ ${wpmOf(w, it.seconds)} kelime/dk` : ''}` : ''}</div>
                {audio && <audio controls src={audio} className="w-full max-w-md" />}
              </li>
            );
          })}
        </ol>
        <p className="text-[12px] text-mute p-4 pt-0">Ses kayıtları yalnızca bu sayfa açıkken dinlenebilir; cihazına ya da buluta kaydedilmez.</p>
      </Card>
    </div>
  );
};

/* ---------------- Ana sayfa ---------------- */
export const SpeakingLab = ({ data, update, toast }) => {
  const [open, setOpen] = useState(null);
  const sessions = [...(data.speakingSessions || [])].reverse();
  const wip = data.speakingWip;

  const start = (mode) => {
    const used = (data.speakingSessions || []).slice(-6).flatMap(s => s.items.map(it => it.qid.split('#')[0]));
    update(d => ({ ...d, speakingWip: { id: uid(), mode, qids: buildSession(mode, used), cur: 0, answers: {}, startedAt: Date.now() } }));
    window.scrollTo({ top: 0 });
  };
  const del = (id) => { if (confirm('Bu oturum silinsin mi?')) update(d => ({ ...d, speakingSessions: (d.speakingSessions || []).filter(s => s.id !== id) })); };

  if (wip) return (
    <div className="space-y-4">
      <H2>Speaking · {SPEAKING_MODES.find(m => m.id === wip.mode)?.name}</H2>
      <Session wip={wip} update={update} toast={toast} onFinished={setOpen} />
    </div>
  );
  const cur = open && (data.speakingSessions || []).find(s => s.id === open);
  if (cur) return <Review s={cur} data={data} update={update} toast={toast} onBack={() => setOpen(null)} />;

  const micOk = typeof navigator !== 'undefined' && !!navigator.mediaDevices?.getUserMedia;
  return (
    <div className="space-y-4">
      <div><H2>Speaking Pratiği</H2>
        <p className="text-mute max-w-[85ch]">Sınavdaki gibi soruları sesli cevapla. Konuşman kaydedilir ve yazıya dökülür; sonra kaydını dinleyebilir, metni düzeltebilir ve yapay zekâya puanlatabilirsin (akıcılık, kelime, dilbilgisi). Part 2’de 1 dakika hazırlık ve en fazla 2 dakika konuşma vardır.</p></div>

      {(!SR || !micOk) && (
        <Card className="p-3 sm:p-4 flex gap-3 items-start bg-accentsoft border-accent/40">
          <Ic n="AlertTriangle" className="text-accent mt-0.5 shrink-0" />
          <p className="text-[14px]">{!micOk ? 'Bu tarayıcı mikrofona erişemiyor. Cevaplarını yazarak pratik yapabilirsin.' : 'Bu tarayıcı konuşmayı yazıya dökemiyor (ör. Firefox). Ses kaydı çalışır; cevabını dinleyip kendin yazabilirsin. Otomatik yazıya dökme için Chrome, Edge ya da Safari kullan.'}</p>
        </Card>
      )}

      <div className="grid md:grid-cols-3 gap-3">
        {SPEAKING_MODES.map(m => (
          <Card key={m.id} className="p-4 flex flex-col gap-2">
            <div className="flex items-center gap-2"><Ic n={m.id === 'p1' ? 'MessageCircle' : m.id === 'p23' ? 'MessagesSquare' : 'Mic'} size={20} /><h3 className="font-display font-extrabold text-[20px]">{m.name}</h3></div>
            <p className="text-[14px] text-mute flex-1">{m.desc}</p>
            <Btn kind={m.id === 'full' ? 'primary' : 'ink'} onClick={() => start(m.id)}><Ic n="Play" />Başla</Btn>
          </Card>
        ))}
      </div>

      <Card className="p-4 text-[14px] text-mute space-y-1">
        <div className="font-semibold text-ink">Nasıl çalışır?</div>
        <p>· Sessiz bir yerde, mikrofona yakın konuş. İlk kayıtta tarayıcı mikrofon izni ister.</p>
        <p>· Yazıya dökme tarayıcının konuşma tanıma hizmetiyle yapılır (Chrome’da Google sunucuları). Ses kaydı ise yalnızca bu sayfada tutulur ve kaydedilmez.</p>
        <p>· Tanıma hataları olabilir; puanlatmadan önce metni düzeltebilirsin. AI telaffuzu değerlendiremez, bu yüzden bant 3 kriterden tahmin edilir.</p>
        <p>· AI’ın bulduğu hataları Hata Defteri’ne, önerdiği ifadeleri Kelime Defteri’ne tek tıkla ekleyebilirsin.</p>
      </Card>

      <Card className="overflow-hidden">
        <h3 className="font-display font-extrabold text-[20px] p-4 pb-2">Geçmiş oturumlar</h3>
        {!sessions.length ? <Empty icon="Mic">Henüz oturum yok. Yukarıdan bir pratik başlat.</Empty> : (
          <ul className="divide-y divide-line">
            {sessions.map(s => (
              <li key={s.id} className="flex items-center gap-3 p-3 sm:px-4">
                <button className="flex-1 text-left min-h-[44px]" onClick={() => setOpen(s.id)}>
                  <div className="font-semibold">{SPEAKING_MODES.find(m => m.id === s.mode)?.name || 'Speaking'} · {new Date(s.ts).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
                  <div className="text-[13px] text-mute">{s.items.length} cevap · {s.items.reduce((a, it) => a + wordsOf(it.transcript), 0)} kelime{s.ai ? '' : ' · henüz puanlanmadı'}</div>
                </button>
                {s.ai && <span className="font-display font-extrabold text-[24px] text-accent">{fmtBand(s.ai.band)}</span>}
                <button aria-label="Oturumu sil" title="Oturumu sil" onClick={() => del(s.id)} className="p-2 text-mute hover:text-bad"><Ic n="Trash2" size={16} /></button>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
};
