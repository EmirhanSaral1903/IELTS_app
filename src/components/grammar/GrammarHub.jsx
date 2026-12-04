/* GrammarHub.jsx — CEFR müfredatı, konu anlatım ekranı ve grammar alt sayfalarının yönlendirmesi */
import React, { useState, useMemo, useEffect } from 'react';
import { Ic, Btn, Card, H2, Input, Pill, Empty } from '../../lib/core.jsx';
import { LEVELS, TOPIC_BY_ID, GRAMMAR_QUESTIONS, questionsOfTopic, computeStats, levelProgress, accuracy, shuffle } from '../../lib/grammar.js';
import { TestBuilder, QuizRunner, makeQuiz } from './GrammarTest.jsx';
import { StatsView, WrongList } from './GrammarStats.jsx';

const TABS = [
  { id: 'grammar', name: 'Müfredat', icon: 'ListTree' },
  { id: 'grammar-test', name: 'Test', icon: 'ClipboardCheck' },
  { id: 'grammar-stats', name: 'İstatistikler', icon: 'BarChart3' },
  { id: 'grammar-wrong', name: 'Yanlışlarım', icon: 'RotateCcw' }
];

export const AccPill = ({ agg }) => {
  const acc = accuracy(agg);
  if (acc == null) return <Pill>çözülmedi</Pill>;
  return <Pill tone={acc >= 80 ? 'ok' : acc >= 50 ? 'hl' : 'accent'}>%{acc}</Pill>;
};

/* ---------------- Müfredat listesi ---------------- */
const Curriculum = ({ data, openTopic }) => {
  const [level, setLevel] = useState('all');
  const [q, setQ] = useState('');
  const stats = useMemo(() => computeStats(data.grammarStats), [data.grammarStats]);
  const levels = LEVELS.filter(l => level === 'all' || l.id === level);
  const match = (t) => !q || (t.t + ' ' + t.s).toLowerCase().includes(q.toLowerCase());

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {LEVELS.map(l => {
          const p = levelProgress(data.completed, l.id);
          return (
            <button key={l.id} onClick={() => setLevel(level === l.id ? 'all' : l.id)} aria-pressed={level === l.id}
              className={`text-left rounded-xl border p-3 ${level === l.id ? 'border-ink bg-ink text-bg' : 'border-line bg-card hover:bg-soft'}`}>
              <div className="font-display font-extrabold text-[28px] leading-none">{l.id}</div>
              <div className={`text-[13px] mt-1 ${level === l.id ? 'opacity-80' : 'text-mute'}`}>{p.done}/{p.total} konu</div>
              <div className={`h-1.5 mt-2 rounded-full overflow-hidden ${level === l.id ? 'bg-white/25' : 'bg-soft'}`}><div className="h-full bg-accent" style={{ width: `${p.pct}%` }} /></div>
            </button>
          );
        })}
      </div>
      <div className="relative w-full sm:w-80"><Ic n="Search" size={16} className="absolute left-3 top-[14px] text-mute" /><Input id="gsearch" placeholder="Grammar konusu ara (ör. passive)" value={q} onChange={e => setQ(e.target.value)} className="pl-9" /></div>
      {levels.map(l => {
        const topics = l.topics.filter(match);
        if (!topics.length) return null;
        const p = levelProgress(data.completed, l.id);
        return (
          <Card key={l.id} className="p-4 sm:p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
              <div>
                <h3 className="font-display font-extrabold text-[26px]">{l.name}</h3>
                <p className="text-mute text-[15px]">{l.desc}</p>
              </div>
              <div className="flex items-center gap-2 text-[14px]"><span className="text-mute whitespace-nowrap">{p.done}/{p.total} tamamlandı</span><AccPill agg={stats.byLevel[l.id]} /></div>
            </div>
            <ol className="grid md:grid-cols-2 gap-x-4">
              {topics.map(t => (
                <li key={t.id}>
                  <button onClick={() => openTopic(t.id)} className="w-full flex items-start gap-3 text-left px-2 py-2.5 rounded-lg hover:bg-soft min-h-[48px] border-b border-line">
                    <Ic n={data.completed[t.id] ? 'CheckCircle2' : 'Circle'} size={19} className={`mt-0.5 shrink-0 ${data.completed[t.id] ? 'text-ok' : 'text-mute'}`} />
                    <span className="flex-1 min-w-0">
                      <span className="block font-semibold leading-snug">{t.t}</span>
                      <span className="block text-[13px] text-mute leading-snug mt-0.5">{t.s}</span>
                    </span>
                    <span className="shrink-0 mt-0.5"><AccPill agg={stats.byTopic[t.id]} /></span>
                  </button>
                </li>
              ))}
            </ol>
          </Card>
        );
      })}
      {levels.every(l => !l.topics.some(match)) && <Card><Empty icon="Search">Eşleşen konu yok.</Empty></Card>}
    </div>
  );
};

/* ---------------- Konu anlatım ekranı ---------------- */
const Sec = ({ icon, title, children }) => (
  <section className="mt-7">
    <h3 className="font-display font-extrabold text-[22px] mb-2 flex items-center gap-2"><Ic n={icon} className="text-accent" />{title}</h3>
    {children}
  </section>
);

const Table = ({ head, rows, render }) => (
  <div className="scroll border border-line rounded-lg">
    <table className="w-full text-[15px] min-w-[480px]">
      <thead><tr className="bg-soft text-left">{head.map((h, j) => <th key={j} className="px-3 py-2 font-semibold">{h}</th>)}</tr></thead>
      <tbody>{rows.map((r, j) => <tr key={j} className="border-t border-line align-top">{r.map((c, k) => <td key={k} className={`px-3 py-2 ${k === 0 ? 'font-semibold' : ''}`}>{render ? render(c, k) : c}</td>)}</tr>)}</tbody>
    </table>
  </div>
);

/* Bağlam etiketleri: G günlük, A akademik, W1/W2 IELTS Writing, R IELTS Reading */
export const CTX = {
  G: { name: 'Günlük', tone: 'soft' },
  A: { name: 'Akademik', tone: 'accent' },
  W1: { name: 'Writing Task 1', tone: 'hl' },
  W2: { name: 'Writing Task 2', tone: 'hl' },
  R: { name: 'IELTS Reading', tone: 'ok' }
};

const ExampleList = ({ topic }) => {
  const all = [...topic.ex.map(x => ['G', x]), ...(topic.x || [])];
  const present = Object.keys(CTX).filter(k => all.some(([c]) => c === k));
  const [filter, setFilter] = useState('all');
  useEffect(() => { setFilter('all'); }, [topic.id]);
  const shown = all.filter(([c]) => filter === 'all' || c === filter);
  return (
    <div>
      {present.length > 1 && (
        <div className="flex flex-wrap gap-1.5 mb-3" role="group" aria-label="Bağlama göre filtrele">
          {['all', ...present].map(k => (
            <button key={k} onClick={() => setFilter(k)} aria-pressed={filter === k}
              className={`px-3 min-h-[36px] rounded-full border text-[14px] font-semibold ${filter === k ? 'bg-ink text-bg border-ink' : 'border-line hover:bg-soft'}`}>
              {k === 'all' ? `Tümü (${all.length})` : `${CTX[k].name} (${all.filter(([c]) => c === k).length})`}
            </button>
          ))}
        </div>
      )}
      <ul className="space-y-2 border-l-4 border-ink pl-4">
        {shown.map(([c, x], i) => (
          <li key={i} className="flex flex-wrap sm:flex-nowrap items-start gap-x-3 gap-y-1">
            <span className="shrink-0 sm:w-[132px]"><Pill tone={CTX[c]?.tone}>{CTX[c]?.name || c}</Pill></span>
            <span className="serif italic text-[17px]">{x}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

const TopicView = ({ topicId, data, update, openTopic, back, startQuiz, toast }) => {
  const topic = TOPIC_BY_ID[topicId];
  const stats = useMemo(() => computeStats(data.grammarStats), [data.grammarStats]);
  useEffect(() => { window.scrollTo({ top: 0 }); }, [topicId]);
  if (!topic) return <Card><Empty icon="AlertTriangle">Konu bulunamadı. <button className="underline" onClick={back}>Müfredata dön</button></Empty></Card>;
  const level = LEVELS.find(l => l.id === topic.level);
  const idx = level.topics.findIndex(t => t.id === topicId);
  const prev = level.topics[idx - 1], next = level.topics[idx + 1];
  const done = !!data.completed[topicId];
  const qs = questionsOfTopic(topicId);
  const agg = stats.byTopic[topicId];
  const toggle = () => { update(d => ({ ...d, completed: { ...d.completed, [topicId]: !d.completed[topicId] } })); if (!done) toast('Konu tamamlandı olarak işaretlendi'); };

  return (
    <div className="space-y-4">
      <button onClick={back} className="flex items-center gap-1 text-mute hover:text-ink font-semibold min-h-[40px]"><Ic n="ChevronLeft" size={18} />Müfredat</button>
      <Card className="p-4 sm:p-6">
        <div className="flex flex-wrap items-center gap-2 mb-2"><Pill tone="accent">{level.name}</Pill><span className="text-[13px] text-mute">Konu {idx + 1}/{level.topics.length}</span>{done && <Pill tone="ok"><Ic n="Check" size={13} />Tamamlandı</Pill>}</div>
        <h2 className="font-display font-extrabold text-[32px] sm:text-[42px] [text-wrap:balance]">{topic.t}</h2>
        <p className="text-mute mt-1 text-[17px]">{topic.s}</p>

        <Sec icon="Compass" title="Temel mantık">
          <div className="space-y-3 leading-relaxed max-w-[75ch]">
            {topic.lg && <p className="text-[17px]">{topic.lg}</p>}
            {topic.u.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </Sec>

        {topic.wn?.length > 0 && (
          <Sec icon="Target" title="Ne zaman kullanılır?">
            <ul className="grid sm:grid-cols-2 gap-2">
              {topic.wn.map((w, i) => <li key={i} className="flex gap-2 border border-line rounded-lg p-3 leading-snug"><Ic n="ArrowRight" size={16} className="text-accent shrink-0 mt-1" /><span>{w}</span></li>)}
            </ul>
          </Sec>
        )}

        {topic.f?.length > 0 && (
          <Sec icon="Sigma" title="Yapısal formüller">
            <Table head={['Yapı', 'Formül', 'Örnek']} rows={topic.f} render={(c, k) => k === 1 ? <code className="font-mono text-[14px] bg-soft rounded px-1.5 py-0.5 [overflow-wrap:anywhere]">{c}</code> : k === 2 ? <span className="serif italic">{c}</span> : c} />
          </Sec>
        )}

        {topic.tb?.map((tb, i) => (
          <Sec key={i} icon="Table2" title={tb.c}>
            <Table head={tb.h} rows={tb.r} />
          </Sec>
        ))}

        <Sec icon="Quote" title="Örnek cümleler">
          <ExampleList topic={topic} />
        </Sec>

        {topic.c?.map((cmp, i) => (
          <Sec key={i} icon="GitCompare" title={`Karşılaştırma: ${cmp.t}`}>
            <Table head={cmp.h} rows={cmp.r} />
            {cmp.k && <p className="mt-2 flex gap-2 text-[15px]"><Ic n="Key" size={16} className="text-accent shrink-0 mt-1" /><span><b>Kural:</b> {cmp.k}</span></p>}
          </Sec>
        ))}

        <Sec icon="AlertTriangle" title="Sık yapılan hatalar">
          <ul className="space-y-2">
            {[...topic.m, ...(topic.mx || [])].map(([wrong, right, why], i) => (
              <li key={i} className="grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-2 border border-line rounded-lg p-3">
                <div className="flex gap-2"><Ic n="X" size={18} className="text-bad shrink-0 mt-0.5" /><span className="line-through decoration-[var(--bad)] text-mute">{wrong}</span></div>
                <div className="flex gap-2"><Ic n="Check" size={18} className="text-ok shrink-0 mt-0.5" /><span className="font-semibold">{right}</span></div>
                <div className="sm:col-span-2 text-[14px] text-mute pl-6">{why}</div>
              </li>
            ))}
          </ul>
        </Sec>

        {topic.n && <div className="mt-6 flex gap-3 bg-oksoft rounded-lg p-3"><Ic n="Lightbulb" className="text-ok shrink-0 mt-0.5" /><div>{topic.n}</div></div>}

        <section className="mt-6 bg-soft rounded-xl p-4 flex flex-wrap items-center gap-4">
          <div className="flex-1 min-w-[200px]">
            <div className="font-semibold">Bu konunun soruları</div>
            <div className="text-[14px] text-mute">{qs.length} soru · {agg.answered} çözüldü · {agg.correct} doğru / {agg.wrong} yanlış cevap {accuracy(agg) != null && `· doğruluk %${accuracy(agg)}`}</div>
          </div>
          <Btn kind="ink" onClick={() => startQuiz(shuffle(qs), { topics: [topicId], levels: [topic.level], mode: 'topic' })}><Ic n="Play" />Bu konudan test çöz</Btn>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-3 mt-6 pt-4 border-t border-line">
          <Btn kind={done ? 'soft' : 'primary'} onClick={toggle}><Ic n={done ? 'RotateCcw' : 'Check'} />{done ? 'Tamamlanmadı olarak işaretle' : 'Tamamlandı'}</Btn>
          <div className="flex gap-2">
            <Btn disabled={!prev} onClick={() => openTopic(prev.id)} aria-label="Önceki konu"><Ic n="ChevronLeft" /></Btn>
            <Btn disabled={!next} onClick={() => openTopic(next.id)}>Sonraki<Ic n="ChevronRight" /></Btn>
          </div>
        </div>
      </Card>
    </div>
  );
};

/* ---------------- Ana bileşen ---------------- */
export default function GrammarHub({ data, update, toast, gsub, setGsub }) {
  const [quiz, setQuiz] = useState(null);
  const topicId = gsub.startsWith('grammar-topic-') ? gsub.slice('grammar-topic-'.length) : null;
  const tab = topicId ? 'grammar' : (TABS.some(t => t.id === gsub) ? gsub : 'grammar');
  const openTopic = (id) => setGsub('grammar-topic-' + id);
  const startQuiz = (questions, meta) => {
    if (!questions.length) { toast('Seçilen filtrede soru yok'); return; }
    setQuiz(makeQuiz(questions, meta));
    setGsub('grammar-test');
  };
  const total = GRAMMAR_QUESTIONS.length;
  const topicCount = LEVELS.reduce((s, l) => s + l.topics.length, 0);
  const props = { data, update, toast, openTopic, startQuiz };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><H2>CEFR Grammar</H2><p className="text-mute">A1’den C2’ye {topicCount} konu · {total} soruluk test havuzu</p></div>
      </div>
      <div className="scroll flex gap-2 pb-1 border-b border-line">
        {TABS.map(t => (
          <button key={t.id} onClick={() => setGsub(t.id)} className={`flex-none flex items-center gap-2 min-h-[44px] px-3 -mb-px border-b-[3px] font-semibold ${tab === t.id ? 'border-accent text-ink' : 'border-transparent text-mute hover:text-ink'}`}>
            <Ic n={t.icon} size={17} />{t.name}{t.id === 'grammar-test' && quiz && !quiz.done && <span className="w-2 h-2 rounded-full bg-accent" aria-label="devam eden test" />}
          </button>
        ))}
      </div>
      {topicId && <TopicView topicId={topicId} back={() => setGsub('grammar')} {...props} />}
      {!topicId && tab === 'grammar' && <Curriculum {...props} />}
      {tab === 'grammar-test' && (quiz
        ? <QuizRunner key={quiz.id} quiz={quiz} setQuiz={setQuiz} {...props} goStats={() => setGsub('grammar-stats')} />
        : <TestBuilder {...props} />)}
      {tab === 'grammar-stats' && <StatsView {...props} />}
      {tab === 'grammar-wrong' && <WrongList {...props} />}
    </div>
  );
}
