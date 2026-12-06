/* Roadmap.jsx — Kademeli Görev Yol Haritası (A1 temelinden Band 8+ sınav seviyesine) */
import React, { useState, useMemo, useEffect } from 'react';
import { KIND_INFO } from '../data/roadmap.js';
import { evaluateRoadmap } from '../lib/roadmap.js';
import { fmtDate, Ic, Btn, Card, H2, Pill, Empty } from '../lib/core.jsx';

/* Tek görev satırı */
const TaskRow = ({ t, go, toggle, dim }) => {
  const info = KIND_INFO[t.kind] || KIND_INFO.practice;
  const pct = t.target ? Math.round(Math.min(t.cur, t.target) / t.target * 100) : 0;
  return (
    <li className={`flex flex-wrap items-start gap-3 py-3 ${dim ? 'opacity-70' : ''}`}>
      {t.isAuto ? (
        <span className="mt-0.5 shrink-0" title="Otomatik takip edilir">
          <Ic n={t.done ? 'CheckCircle2' : 'CircleDashed'} size={22} className={t.done ? 'text-ok' : 'text-mute'} />
        </span>
      ) : (
        <button onClick={() => toggle(t.id)} aria-pressed={t.done} aria-label={t.done ? 'Görevi tamamlanmadı yap' : 'Görevi tamamlandı yap'} className="mt-0.5 shrink-0 min-h-[24px]">
          <Ic n={t.done ? 'CheckSquare' : 'Square'} size={22} className={t.done ? 'text-ok' : 'text-mute'} />
        </button>
      )}
      <div className="flex-1 min-w-[220px]">
        <div className={`leading-snug ${t.done ? 'line-through text-mute' : ''}`}>{t.text}</div>
        <div className="flex flex-wrap items-center gap-2 mt-1.5 text-[13px] text-mute">
          <span className="inline-flex items-center gap-1"><Ic n={info.icon} size={14} />{info.name}</span>
          <span>·</span>
          {t.isAuto ? <span>otomatik takip · {t.cur}/{t.target} {t.unit}{t.extra ? ` · ${t.extra}` : ''}</span> : <span>kendin işaretle</span>}
        </div>
        {t.isAuto && !t.done && t.target > 1 && (
          <div className="h-1.5 mt-2 rounded-full bg-soft overflow-hidden max-w-[320px]"><div className="h-full bg-accent" style={{ width: `${pct}%` }} /></div>
        )}
      </div>
      {t.link && <Btn onClick={() => go(t.link[0], t.link[1])} className="!min-h-[38px] !px-3 text-[14px]">Git<Ic n="ArrowRight" size={16} /></Btn>}
    </li>
  );
};

const STATE_INFO = {
  done: { name: 'Tamamlandı', tone: 'ok', icon: 'CheckCircle2' },
  active: { name: 'Şu anki aşama', tone: 'accent', icon: 'Target' },
  next: { name: 'Sıradaki', tone: 'hl', icon: 'ArrowDownCircle' },
  locked: { name: 'İleri aşama', tone: 'soft', icon: 'Lock' },
  skipped: { name: 'Seviyenin altında · atlandı', tone: 'soft', icon: 'SkipForward' }
};

export const Roadmap = ({ data, update, go, toast }) => {
  const rm = useMemo(() => evaluateRoadmap(data), [data]);
  const [open, setOpen] = useState(() => ({ [rm.stages[rm.activeIdx]?.id]: true }));
  const prevActive = React.useRef(rm.activeIdx);
  useEffect(() => {
    if (rm.activeIdx > prevActive.current && !rm.allDone) {
      toast(`Aşama ${rm.stages[prevActive.current].n} tamamlandı! Sıradaki: ${rm.stages[rm.activeIdx].title}`);
      setOpen(o => ({ ...o, [rm.stages[rm.activeIdx].id]: true }));
    }
    prevActive.current = rm.activeIdx;
  }, [rm.activeIdx]);
  const toggle = (id) => update(d => ({ ...d, roadmap: { ...(d.roadmap || {}), done: { ...(d.roadmap?.done || {}), [id]: !d.roadmap?.done?.[id] } } }));
  const active = rm.stages[rm.activeIdx];

  return (
    <div className="space-y-5">
      <div>
        <H2>Görev Yol Haritası</H2>
        <p className="text-mute max-w-[80ch]">A1 temelinden Band 8+ sınav seviyesine 10 aşama. Her aşama bir öncekinin üzerine kurulur. Grammar, Reading, Writing ve kelime görevlerinin çoğu senin sonuçlarından otomatik takip edilir. Kalanları kendin işaretlersin.</p>
      </div>

      <Card className="p-4 sm:p-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="text-[13px] font-semibold text-mute">Genel ilerleme</div>
            <div className="font-display font-extrabold text-[44px] leading-none">%{rm.pct}</div>
            <div className="text-[14px] text-mute mt-1">{rm.doneTasks}/{rm.totalTasks} görev · {rm.stages.filter(s => s.complete).length}/{rm.stages.length - rm.stages.filter(s => s.state === 'skipped').length} aşama tamamlandı{data.roadmap?.startedAt ? ` · başlangıç ${fmtDate(data.roadmap.startedAt)}` : ''}</div>
            {rm.startStage > 0 && <div className="text-[13px] text-mute mt-1">Başlangıç seviyen {data.profile?.level}: 1–{rm.startStage}. aşamalar atlandı (istersen yine de açıp yapabilirsin). <button className="underline hover:text-ink" onClick={() => go('settings')}>Seviyeyi değiştir</button></div>}
          </div>
          {!rm.allDone && active && <Pill tone="accent"><Ic n="Target" size={14} />Aşama {active.n} · {active.level}</Pill>}
          {rm.allDone && <Pill tone="ok"><Ic n="Trophy" size={14} />Tüm aşamalar tamamlandı</Pill>}
        </div>
        <div className="mt-4 grid grid-cols-10 gap-1" aria-label="Aşama ilerlemesi">
          {rm.stages.map(s => (
            <button key={s.id} onClick={() => { setOpen(o => ({ ...o, [s.id]: true })); setTimeout(() => document.getElementById(`stage-${s.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 30); }}
              title={`Aşama ${s.n}: ${s.title} (%${s.pct})`} className="group">
              <div className={`h-3 rounded-full overflow-hidden ${s.state === 'active' ? 'ring-2 ring-accent ring-offset-2 ring-offset-[var(--card)]' : ''} bg-soft`}>
                <div className={`h-full ${s.complete ? 'bg-ok' : 'bg-accent'}`} style={{ width: `${s.pct}%` }} />
              </div>
              <div className={`text-[12px] mt-1 tabular-nums ${s.state === 'active' ? 'font-bold text-ink' : 'text-mute'}`}>{s.n}</div>
            </button>
          ))}
        </div>
      </Card>

      {!rm.allDone && active && (
        <Card className="p-4 sm:p-5 border-2 border-ink">
          <div className="flex flex-wrap items-center gap-2 mb-1"><Pill tone="accent">Şu anki aşama</Pill><span className="text-[14px] text-mute">{active.level} · {active.band}</span></div>
          <h3 className="font-display font-extrabold text-[28px] sm:text-[32px] leading-tight">Aşama {active.n}: {active.title}</h3>
          <p className="text-mute mt-1 max-w-[80ch]">{active.goal}</p>
          <div className="h-2.5 mt-3 rounded-full bg-soft overflow-hidden"><div className="h-full bg-accent" style={{ width: `${active.pct}%` }} /></div>
          <div className="text-[13px] text-mute mt-1">{active.doneCount}/{active.total} görev</div>
          <ul className="divide-y divide-line mt-2">
            {active.tasks.filter(t => !t.done).map(t => <TaskRow key={t.id} t={t} go={go} toggle={toggle} />)}
          </ul>
          {active.tasks.some(t => t.done) && <p className="text-[13px] text-mute mt-2">Tamamlanan {active.tasks.filter(t => t.done).length} görev aşağıdaki listede.</p>}
        </Card>
      )}

      <ol className="space-y-3">
        {rm.stages.map(s => {
          const st = STATE_INFO[s.state];
          const isOpen = !!open[s.id];
          const dim = s.state === 'locked' || s.state === 'skipped';
          return (
            <li key={s.id} id={`stage-${s.id}`} className="scroll-mt-24">
              <Card className={`overflow-hidden ${s.state === 'active' ? 'border-accent' : ''} ${dim ? 'bg-soft/40' : ''}`}>
                <button onClick={() => setOpen(o => ({ ...o, [s.id]: !o[s.id] }))} aria-expanded={isOpen} className="w-full flex items-center gap-3 sm:gap-4 p-4 text-left hover:bg-soft">
                  <span className={`w-11 h-11 shrink-0 rounded-full grid place-items-center font-display font-extrabold text-[22px] ${s.complete ? 'bg-ok text-white' : s.state === 'active' ? 'bg-accent text-onaccent' : s.state === 'next' ? 'bg-ink text-bg' : 'bg-soft text-mute border border-line'}`}>
                    {s.complete ? <Ic n="Check" size={22} /> : s.n}
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="flex flex-wrap items-center gap-2"><span className={`font-display font-extrabold text-[21px] leading-tight ${dim ? 'text-mute' : ''}`}>{s.title}</span><Pill tone={st.tone}><Ic n={st.icon} size={13} />{st.name}</Pill></span>
                    <span className="block text-[13px] text-mute mt-0.5">Aşama {s.n} · {s.level} · {s.band} · {s.doneCount}/{s.total} görev</span>
                    <span className="block h-1.5 mt-2 rounded-full bg-soft overflow-hidden max-w-[420px]"><span className={`block h-full ${s.complete ? 'bg-ok' : 'bg-accent'}`} style={{ width: `${s.pct}%` }} /></span>
                  </span>
                  <Ic n={isOpen ? 'ChevronUp' : 'ChevronDown'} className="shrink-0 text-mute" />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 border-t border-line">
                    <p className="mt-3 max-w-[80ch]">{s.goal}</p>
                    <p className="text-[13px] text-mute mt-1">Grammar odağı: {s.focus}</p>
                    {dim && <p className="mt-2 text-[14px] bg-soft rounded-lg p-2.5 flex gap-2"><Ic n="Info" size={17} className="shrink-0 mt-0.5" />Bu aşama, önceki aşamaların üzerine kurulur. Görevleri şimdi de yapabilirsin; tamamladıkların otomatik sayılır.</p>}
                    <ul className="divide-y divide-line mt-1">
                      {s.tasks.map(t => <TaskRow key={t.id} t={t} go={go} toggle={toggle} dim={dim && !t.done} />)}
                    </ul>
                  </div>
                )}
              </Card>
            </li>
          );
        })}
      </ol>
      {!rm.stages.length && <Empty>Yol haritası yüklenemedi.</Empty>}
    </div>
  );
};

/* Dashboard özet kartı */
export const RoadmapSummaryCard = ({ data, go }) => {
  const rm = useMemo(() => evaluateRoadmap(data), [data]);
  const active = rm.stages[rm.activeIdx];
  const nextTasks = active ? active.tasks.filter(t => !t.done).slice(0, 4) : [];
  return (
    <Card className="p-4 sm:p-5 flex flex-col">
      <div className="flex items-baseline justify-between gap-2 mb-1">
        <h3 className="font-display font-extrabold text-[22px]">Yol haritası</h3>
        <span className="text-[13px] text-mute whitespace-nowrap">%{rm.pct} · {rm.doneTasks}/{rm.totalTasks} görev</span>
      </div>
      <div className="grid grid-cols-10 gap-1 mb-3">
        {rm.stages.map(s => <div key={s.id} title={`Aşama ${s.n}`} className={`h-2 rounded-full overflow-hidden bg-soft ${s.state === 'active' ? 'ring-2 ring-accent' : ''}`}><div className={`h-full ${s.complete ? 'bg-ok' : 'bg-accent'}`} style={{ width: `${s.pct}%` }} /></div>)}
      </div>
      {rm.allDone ? (
        <p className="flex items-center gap-2"><Ic n="Trophy" className="text-ok" />Tüm aşamalar tamamlandı. Tam sınav simülasyonlarıyla formunu koru.</p>
      ) : (
        <>
          <div className="text-[13px] font-semibold text-mute">Aşama {active.n} · {active.level} · {active.band}</div>
          <div className="font-display font-extrabold text-[24px] leading-tight">{active.title}</div>
          <ul className="mt-2 space-y-1 flex-1">
            {nextTasks.map(t => (
              <li key={t.id}>
                <button onClick={() => go(t.link?.[0] || 'roadmap', t.link?.[1])} className="w-full flex items-start gap-2 text-left min-h-[40px] py-1.5 px-2 rounded-lg hover:bg-soft">
                  <Ic n={(KIND_INFO[t.kind] || KIND_INFO.practice).icon} size={17} className="text-accent shrink-0 mt-0.5" />
                  <span className="text-[15px] leading-snug flex-1">{t.text}{t.isAuto && t.target > 1 && <span className="text-mute"> ({t.cur}/{t.target})</span>}</span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
      <Btn kind="ink" className="mt-3 self-start" onClick={() => go('roadmap')}><Ic n="Map" />Yol haritasını aç</Btn>
    </Card>
  );
};
