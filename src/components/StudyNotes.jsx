/* StudyNotes.jsx — Reading Lab ve Writing modüllerinde kullanılan strateji notları */
import React, { useState, useEffect, useRef } from 'react';
import { STUDY_TOPICS } from '../data/study.js';
import { Ic, Btn, Card, Input, Pill, Empty } from '../lib/core.jsx';

/* =========================================================
   Konu bloklarını çizen bileşen
   Blok tipleri: p, ul, ol, table, ex, tip, warn, model
   ========================================================= */
export const Block = ({ b }) => {
  switch (b.t) {
    case 'p': return <p className="leading-relaxed">{b.x}</p>;
    case 'ul': return <ul className="list-disc pl-5 space-y-1.5">{b.items.map((x, i) => <li key={i}>{x}</li>)}</ul>;
    case 'ol': return <ol className="list-decimal pl-5 space-y-1.5">{b.items.map((x, i) => <li key={i}>{x}</li>)}</ol>;
    case 'table': return (
      <div className="scroll border border-line rounded-lg"><table className="min-w-[520px]"><thead><tr className="bg-soft">{b.head.map((h, i) => <th key={i} className="font-semibold">{h}</th>)}</tr></thead>
        <tbody>{b.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} className={j === 0 ? 'font-semibold' : ''}>{c}</td>)}</tr>)}</tbody></table></div>
    );
    case 'ex': return <ul className="space-y-1.5 border-l-4 border-ink pl-4">{b.items.map((x, i) => <li key={i} className="italic">{x}</li>)}</ul>;
    case 'tip': return <div className="flex gap-3 bg-oksoft rounded-lg p-3"><Ic n="Lightbulb" className="text-ok shrink-0 mt-0.5" /><div>{b.x}</div></div>;
    case 'warn': return <div className="flex gap-3 bg-accentsoft rounded-lg p-3"><Ic n="AlertTriangle" className="text-accent shrink-0 mt-0.5" /><div>{b.x}</div></div>;
    case 'model': return (
      <div className="border border-line rounded-lg overflow-hidden">
        <div className="bg-soft px-3 py-2 text-[14px] font-semibold flex items-center gap-2"><Ic n="FileText" size={16} />{b.title}</div>
        <div className="p-3 whitespace-pre-wrap leading-relaxed serif text-[16px]">{b.x}</div>
      </div>
    );
    default: return null;
  }
};

/* =========================================================
   Strateji notları listesi + detay
   sections: gösterilecek bölümler, ör. ['reading'] veya ['writing', 'grammar']
   ========================================================= */
export const StudyNotes = ({ data, update, sections }) => {
  const [q, setQ] = useState('');
  const notes = data.custom
    .filter(c => c.type === 'study_note' && sections.includes(['writing', 'reading', 'grammar'].includes(c.section) ? c.section : 'writing'))
    .map(c => ({ id: c.id, section: c.section, group: 'Eklenen notlar', title: c.title, summary: 'İçe aktarılan not', custom: true, content: c.content }));
  const all = [...STUDY_TOPICS.filter(t => sections.includes(t.section)), ...notes];
  const list = all.filter(t => !q || (t.title + ' ' + (t.summary || '')).toLowerCase().includes(q.toLowerCase()));
  const [openId, setOpenId] = useState(list[0]?.id);
  useEffect(() => { if (!list.find(t => t.id === openId)) setOpenId(list[0]?.id); }, [q]);
  const topic = all.find(t => t.id === openId);
  const toggle = (id) => update(d => ({ ...d, completed: { ...d.completed, [id]: !d.completed[id] } }));
  const groups = [...new Set(list.map(t => t.group))];
  const idx = list.findIndex(t => t.id === openId);
  const detailRef = useRef(null);
  const open = (id) => { setOpenId(id); if (window.innerWidth < 1024 && detailRef.current) setTimeout(() => detailRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' }), 30); };
  const doneCount = all.filter(t => data.completed[t.id]).length;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <p className="text-mute">{doneCount}/{all.length} not tamamlandı</p>
        <div className="relative w-full sm:w-72"><Ic n="Search" size={16} className="absolute left-3 top-[14px] text-mute" /><Input id={`notes-search-${sections.join('-')}`} placeholder="Not ara" value={q} onChange={e => setQ(e.target.value)} className="pl-9" /></div>
      </div>
      <div className="grid lg:grid-cols-[320px_minmax(0,1fr)] gap-5 items-start">
        <Card className="p-2 lg:sticky lg:top-[84px] lg:max-h-[calc(100vh-110px)] overflow-auto">
          {!list.length && <Empty icon="Search">Eşleşen not yok.</Empty>}
          {groups.map(g => (
            <div key={g} className="mb-2">
              <div className="px-3 pt-2 pb-1 text-[13px] font-semibold text-mute">{g}</div>
              {list.filter(t => t.group === g).map(t => (
                <button key={t.id} onClick={() => open(t.id)} className={`w-full flex items-start gap-2 text-left px-3 py-2.5 rounded-lg min-h-[44px] ${t.id === openId ? 'bg-accentsoft' : 'hover:bg-soft'}`}>
                  <Ic n={data.completed[t.id] ? 'CheckCircle2' : 'Circle'} size={18} className={`mt-0.5 shrink-0 ${data.completed[t.id] ? 'text-ok' : 'text-mute'}`} />
                  <span className={`text-[15px] leading-snug ${t.id === openId ? 'font-semibold' : ''}`}>{t.title}</span>
                </button>
              ))}
            </div>
          ))}
        </Card>
        <div ref={detailRef} className="scroll-mt-24">
          {topic ? (
            <Card className="p-4 sm:p-6">
              <div className="flex flex-wrap items-center gap-2 mb-2"><Pill tone="accent">{topic.group}</Pill>{topic.custom && <Pill tone="hl">Eklenen</Pill>}</div>
              <h3 className="font-display font-extrabold text-[30px] sm:text-[36px] mb-2 [text-wrap:balance]">{topic.title}</h3>
              {topic.summary && !topic.custom && <p className="text-mute mb-4">{topic.summary}</p>}
              <div className="prose-study space-y-4 text-[16px]">
                {topic.custom ? <div className="whitespace-pre-wrap leading-relaxed">{topic.content}</div> : topic.blocks.map((b, i) => <Block key={i} b={b} />)}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 mt-6 pt-4 border-t border-line">
                <Btn kind={data.completed[topic.id] ? 'soft' : 'primary'} onClick={() => toggle(topic.id)}>
                  <Ic n={data.completed[topic.id] ? 'RotateCcw' : 'Check'} />{data.completed[topic.id] ? 'Tamamlanmadı olarak işaretle' : 'Tamamlandı'}
                </Btn>
                <div className="flex gap-2">
                  <Btn disabled={idx <= 0} onClick={() => open(list[idx - 1].id)} aria-label="Önceki not"><Ic n="ChevronLeft" /></Btn>
                  <Btn disabled={idx >= list.length - 1} onClick={() => open(list[idx + 1].id)}>Sonraki<Ic n="ChevronRight" /></Btn>
                </div>
              </div>
            </Card>
          ) : <Card><Empty icon="BookOpen">Soldan bir not seç.</Empty></Card>}
        </div>
      </div>
    </div>
  );
};

/* Modül içi sekme çubuğu (Reading Lab, Writing ve diğerleri için ortak) */
export const SubTabs = ({ tabs, value, onChange }) => (
  <div className="scroll flex gap-2 pb-1 border-b border-line">
    {tabs.map(t => (
      <button key={t.id} onClick={() => onChange(t.id)} aria-current={value === t.id ? 'page' : undefined}
        className={`flex-none flex items-center gap-2 min-h-[44px] px-3 -mb-px border-b-[3px] font-semibold ${value === t.id ? 'border-accent text-ink' : 'border-transparent text-mute hover:text-ink'}`}>
        <Ic n={t.icon} size={17} />{t.name}
      </button>
    ))}
  </div>
);
