/* AiFeedback.jsx — Writing sınavını sunucudaki /api/score-writing fonksiyonuyla (Claude ya da uyumlu bir model) puanlatır
   ve sonucu sınav kaydına (exam.ai) yazar. Puanlama yalnızca bulut hesabıyla giriş yapılınca çalışır;
   API anahtarı tarayıcıya hiç gelmez. */
import React, { useState, useEffect } from 'react';
import { CRITERIA, taskBand, writingBand } from '../../data/writing.js';
import { fmtBand, Ic, Btn, Card, Pill } from '../../lib/core.jsx';
import { cloudEnabled, getAccessToken } from '../../lib/cloud.js';
import { NotebookButton } from '../AiNotebook.jsx';

/* Sunucudaki AI puanlama fonksiyonuna (score-writing / score-speaking) istek: Supabase oturum belirteciyle.
   Sunucu en geç ~4 dakikada cevap verir; tarayıcı tarafında da 5 dakikalık bir üst sınır vardır. */
const CLIENT_TIMEOUT_MS = 310000;
export const postAi = async (path, payload) => {
  const token = await getAccessToken();
  if (!token) throw new Error('AI puanlaması için bulut hesabınla giriş yap (Ayarlar → Bulut hesabı).');
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), CLIENT_TIMEOUT_MS);
  let res, body = null;
  try {
    try {
      res = await fetch(path, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(payload),
        signal: ctrl.signal
      });
    } catch (e) {
      if (ctrl.signal.aborted) throw new Error('Sunucu 5 dakikada cevap vermedi; tekrar dene.');
      throw new Error(navigator.onLine === false ? 'İnternet bağlantısı yok; bağlanınca tekrar dene.' : 'Sunucuya ulaşılamadı; tekrar dene.');
    }
    try { body = await res.json(); } catch (e) { /* JSON olmayan cevap */ }
  } finally { clearTimeout(timer); }
  if (!res.ok) throw new Error(body?.error || (res.status === 404 ? 'AI puanlaması yalnızca yayınlanmış sitede (Vercel) çalışır.'
    : res.status === 504 ? 'Sunucu fonksiyonu süre sınırına takıldı (504): AI servisi zamanında cevap vermedi.' : `Sunucu hatası (${res.status}).`));
  return body;
};

/* İstek sürerken geçen saniye (düğmede gösterilir) */
export const useElapsed = (on) => {
  const [s, setS] = useState(0);
  useEffect(() => {
    if (!on) return undefined;
    const start = Date.now(); setS(0);
    const id = setInterval(() => setS(Math.floor((Date.now() - start) / 1000)), 1000);
    return () => clearInterval(id);
  }, [on]);
  return s;
};
export const elapsedLabel = (s) => (s < 60 ? `${s} sn` : `${Math.floor(s / 60)} dk ${String(s % 60).padStart(2, '0')} sn`);

export const requestAiScore = (exam, targetBand) => postAi('/api/score-writing', {
  tasks: [1, 2].filter(t => exam.tasks[t]).map(t => ({ task: t, promptId: exam.tasks[t].promptId, text: exam.tasks[t].text || '', seconds: exam.tasks[t].seconds || 0 })),
  targetBand, overtime: !!exam.overtime
});

const TaskResult = ({ t, r, nb }) => (
  <div className="space-y-3">
    <div className="flex flex-wrap items-baseline justify-between gap-2">
      <h4 className="font-display font-extrabold text-[22px]">Task {t}</h4>
      <span className="font-display font-extrabold text-[28px] text-accent">{fmtBand(r.band)}</span>
    </div>
    <ul className="space-y-2">
      {CRITERIA[t].map(c => (
        <li key={c.id} className="border border-line rounded-lg p-2.5">
          <div className="flex items-center justify-between gap-2"><span className="font-semibold leading-tight">{c.name}</span><Pill tone={r.scores[c.id] >= 7 ? 'ok' : r.scores[c.id] >= 6 ? 'hl' : 'accent'}>{r.scores[c.id]}</Pill></div>
          {r.comments?.[c.id] && <p className="text-[14px] text-mute mt-1 leading-snug">{r.comments[c.id]}</p>}
        </li>
      ))}
    </ul>
    {r.strengths?.length > 0 && (
      <div><div className="font-semibold mb-1">Güçlü yanlar</div>
        <ul className="list-disc pl-5 text-[14px] space-y-0.5">{r.strengths.map((s, i) => <li key={i}>{s}</li>)}</ul></div>
    )}
    {r.errors?.length > 0 && (
      <div><div className="flex flex-wrap items-center justify-between gap-2 mb-1"><span className="font-semibold">Önemli hatalar</span>{nb && <NotebookButton kind="errors" items={r.errors} src={{ kind: 'writing', label: `Writing Task ${t}` }} {...nb} />}</div>
        <ul className="space-y-2">{r.errors.map((e, i) => (
          <li key={i} className="rounded-lg bg-soft p-2.5 text-[14px]">
            <div className="line-through decoration-bad/70 serif">{e.original}</div>
            <div className="serif font-semibold mt-0.5 flex gap-1.5"><Ic n="ArrowRight" size={15} className="text-ok mt-1 shrink-0" />{e.corrected}</div>
            <div className="text-mute mt-1">{e.explanation}</div>
          </li>
        ))}</ul></div>
    )}
    {r.upgrades?.length > 0 && (
      <div><div className="flex flex-wrap items-center justify-between gap-2 mb-1"><span className="font-semibold">Kelime yükseltmeleri</span>{nb && <NotebookButton kind="words" items={r.upgrades} src={{ kind: 'writing', label: `Writing Task ${t}` }} {...nb} />}</div>
        <ul className="flex flex-wrap gap-1.5 text-[14px]">{r.upgrades.map((u, i) => <li key={i} className="rounded-lg border border-line px-2 py-1 serif">{u.from} <span className="text-mute">→</span> <b>{u.to}</b></li>)}</ul></div>
    )}
    {r.modelParagraph && (
      <details className="rounded-lg border border-line p-2.5"><summary className="cursor-pointer font-semibold">Band 8–9 örnek paragraf</summary>
        <p className="serif text-[16px] leading-relaxed mt-2 whitespace-pre-wrap">{r.modelParagraph}</p></details>
    )}
  </div>
);

export const AiFeedback = ({ data, exam, update, toast, targetBand, onCopyPrompt }) => {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const elapsed = useElapsed(busy);
  const ai = exam.ai;
  const tasks = [1, 2].filter(t => exam.tasks[t]);

  const run = async () => {
    setBusy(true); setErr('');
    try {
      const body = await requestAiScore(exam, targetBand);
      update(d => ({ ...d, writingExams: d.writingExams.map(e => e.id === exam.id ? { ...e, ai: { ...body.result, at: Date.now(), model: body.model, provider: body.provider } } : e) }));
      toast(`AI puanlaması hazır · bugün ${body.used}/${body.limit}`);
    } catch (e) {
      setErr(e.message || String(e));
    } finally { setBusy(false); }
  };

  /* AI kriter puanlarını öz-değerlendirme alanına aktar (Writing bandı ve yol haritası bunu kullanır) */
  const apply = () => update(d => ({
    ...d, writingExams: d.writingExams.map(e => {
      if (e.id !== exam.id || !e.ai) return e;
      const tasksNew = { ...e.tasks };
      tasks.forEach(t => { if (e.ai.tasks[t]) tasksNew[t] = { ...tasksNew[t], scores: { ...e.ai.tasks[t].scores } }; });
      const b1 = tasksNew[1] ? taskBand(tasksNew[1].scores, 1) : null;
      const b2 = tasksNew[2] ? taskBand(tasksNew[2].scores, 2) : null;
      return { ...e, tasks: tasksNew, band: writingBand(b1, b2) };
    })
  }));
  const applied = ai && tasks.every(t => CRITERIA[t].every(c => exam.tasks[t].scores?.[c.id] === ai.tasks[t]?.scores?.[c.id]));

  return (
    <Card className="p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-3">
        <div className="w-11 h-11 rounded-xl bg-hl flex items-center justify-center shrink-0"><Ic n="Sparkles" size={22} /></div>
        <div className="flex-1 min-w-[200px]">
          <h3 className="font-display font-extrabold text-[22px] leading-tight">AI değerlendirmesi</h3>
          <p className="text-[14px] text-mute">{ai ? `${new Date(ai.at).toLocaleString('tr-TR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })} · resmi 4 kritere göre tahmini puan${ai.model ? ` · ${ai.model}` : ''}` : 'Yapay zekâ metnini resmi band tanımlarına göre puanlar; hatalarını ve daha iyi ifadeleri gösterir. Yaklaşık 30–90 saniye sürer.'}</p>
        </div>
        {ai && <div className="text-right"><div className="text-[12px] text-mute font-semibold">AI Writing bandı</div><div className="font-display font-extrabold text-[40px] leading-none text-accent">{fmtBand(ai.band)}</div></div>}
      </div>

      <div className="flex flex-wrap items-center gap-2 mt-3">
        {cloudEnabled && <Btn kind={ai ? undefined : 'primary'} onClick={run} disabled={busy}><Ic n={busy ? 'Loader2' : ai ? 'RefreshCw' : 'Sparkles'} className={busy ? 'animate-spin' : ''} />{busy ? `Puanlanıyor… ${elapsedLabel(elapsed)}` : ai ? 'Yeniden puanlat' : 'AI ile puanla'}</Btn>}
        {ai && <Btn kind={applied ? undefined : 'ink'} onClick={() => { apply(); toast('AI puanları öz-değerlendirmeye aktarıldı'); }} disabled={applied}><Ic n="CheckCheck" />{applied ? 'Puanlar aktarıldı' : 'Puanları öz-değerlendirmeye aktar'}</Btn>}
        <button className="underline text-mute hover:text-ink min-h-[44px] text-[14px]" onClick={onCopyPrompt}>{cloudEnabled ? 'ya da istemi kopyala, başka bir AI sohbetine yapıştır' : 'İstemi kopyala ve bir AI sohbetine yapıştır'}</button>
      </div>
      {busy && <p className="text-[14px] text-mute mt-2">Metin değerlendiriliyor; bu sayfadan ayrılma. Genelde 30–90 saniye sürer; en geç 4–5 dakikada sonuç ya da hata mesajı gelir.</p>}
      {err && <p className="text-[14px] bg-accentsoft rounded-lg p-2.5 mt-3">{err}</p>}

      {ai && (
        <div className="mt-4 space-y-4">
          {(ai.overall || ai.time) && (
            <div className="rounded-lg bg-soft p-3 text-[15px] leading-relaxed">
              {ai.overall}{ai.time && <><br /><span className="text-mute"><Ic n="Timer" size={14} className="inline -mt-0.5 mr-1" />{ai.time}</span></>}
            </div>
          )}
          <div className={`grid gap-5 ${tasks.length > 1 ? 'xl:grid-cols-2' : ''}`}>
            {tasks.filter(t => ai.tasks[t]).map(t => <TaskResult key={t} t={t} r={ai.tasks[t]} nb={data ? { data, update, toast } : null} />)}
          </div>
          {ai.nextSteps?.length > 0 && (
            <div><div className="font-semibold mb-1">Hedef banda ({fmtBand(targetBand)}) için sonraki adımlar</div>
              <ol className="list-decimal pl-5 text-[15px] space-y-1">{ai.nextSteps.map((s, i) => <li key={i}>{s}</li>)}</ol></div>
          )}
          <p className="text-[12px] text-mute">AI puanı tahminidir; resmi sınav puanı değildir.{tasks.length > 1 ? ' Writing bandı = (Task 1 + 2 × Task 2) ÷ 3.' : ''}</p>
        </div>
      )}
    </Card>
  );
};
