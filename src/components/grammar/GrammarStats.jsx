/* GrammarStats.jsx — istatistik ekranı, yanlış soru listesi ve dashboard özeti */
import React, { useState, useMemo } from 'react';
import { Ic, Btn, Card, Select, Pill, Empty, fmtDate } from '../../lib/core.jsx';
import { LEVELS, GRAMMAR_QUESTIONS, GRAMMAR_TOPICS, TOPIC_BY_ID, QUESTION_BY_ID, computeStats, accuracy, levelProgress, dailyActivity, shuffle, correctText, answerLabel } from '../../lib/grammar.js';

const Kpi = ({ label, value, sub, tone = '' }) => (
  <Card className="p-4">
    <div className="text-[13px] font-semibold text-mute">{label}</div>
    <div className={`font-display font-extrabold text-[36px] leading-none mt-1 tabular-nums ${tone}`}>{value}</div>
    {sub && <div className="text-[13px] text-mute mt-1">{sub}</div>}
  </Card>
);

const AccBar = ({ agg }) => {
  const acc = accuracy(agg);
  return (
    <span className="flex items-center gap-2 min-w-0">
      <span className="flex-1 h-2.5 rounded-full bg-soft overflow-hidden"><span className={`block h-full ${acc == null ? '' : acc >= 80 ? 'bg-ok' : acc >= 50 ? 'bg-ink' : 'bg-accent'}`} style={{ width: `${acc ?? 0}%` }} /></span>
      <span className="w-11 text-right tabular-nums text-[14px] font-semibold">{acc == null ? '–' : `%${acc}`}</span>
    </span>
  );
};

/* ---------------- İstatistikler ---------------- */
export const StatsView = ({ data, update, toast, openTopic, startQuiz }) => {
  const stats = useMemo(() => computeStats(data.grammarStats), [data.grammarStats]);
  const [lvFilter, setLvFilter] = useState('all');
  const [sort, setSort] = useState('wrong');
  const [confirmReset, setConfirmReset] = useState(false);
  const o = stats.overall;
  const days = useMemo(() => dailyActivity(data.grammarRecent, 14), [data.grammarRecent]);
  const maxDay = Math.max(1, ...days.map(d => d.total));
  const sessions = [...(data.grammarSessions || [])].reverse().slice(0, 10);
  const doneTopics = GRAMMAR_TOPICS.filter(t => data.completed[t.id]).length;

  let rows = stats.topicRows.filter(r => lvFilter === 'all' || r.topic.level === lvFilter);
  rows = [...rows].sort((a, b) => sort === 'wrong' ? b.wrong - a.wrong || (a.acc ?? 101) - (b.acc ?? 101)
    : sort === 'acc' ? (a.acc ?? 101) - (b.acc ?? 101) : sort === 'answered' ? b.answered - a.answered : 0);

  const retryTopic = (tid) => startQuiz(shuffle(GRAMMAR_QUESTIONS.filter(q => q.topicId === tid)), { topics: [tid], levels: [TOPIC_BY_ID[tid].level], mode: 'topic' });
  const reset = () => { update(d => ({ ...d, grammarStats: {}, grammarSessions: [], grammarRecent: [] })); setConfirmReset(false); toast('Grammar istatistikleri sıfırlandı'); };

  if (!o.attempts) return (
    <Card><Empty icon="BarChart3">Henüz grammar sorusu çözmedin. “Test” sekmesinden seviye ve konu seçerek ilk testini başlat; doğru/yanlış kayıtların burada birikecek.</Empty></Card>
  );

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <Kpi label="Genel doğruluk" value={`%${accuracy(o)}`} sub={`${o.attempts} cevap üzerinden`} tone="text-accent" />
        <Kpi label="Çözülen soru" value={o.answered} sub={`${GRAMMAR_QUESTIONS.length} soruluk havuzdan`} />
        <Kpi label="Doğru cevap" value={o.correct} tone="text-ok" />
        <Kpi label="Yanlış cevap" value={o.wrong} tone="text-bad" />
        <Kpi label="Tamamlanan konu" value={doneTopics} sub={`${GRAMMAR_TOPICS.length} konudan`} />
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-4">
        <Card className="p-4 sm:p-5">
          <h3 className="font-display font-extrabold text-[22px] mb-3">Seviye bazlı başarı</h3>
          <div className="scroll">
            <table className="w-full text-[14px] min-w-[420px]">
              <thead><tr className="text-left text-mute"><th className="py-1 font-semibold">Seviye</th><th className="text-right font-semibold">Çözülen</th><th className="text-right font-semibold">D</th><th className="text-right font-semibold">Y</th><th className="font-semibold pl-4 w-[40%]">Doğruluk</th></tr></thead>
              <tbody>
                {LEVELS.map(l => {
                  const a = stats.byLevel[l.id];
                  return (
                    <tr key={l.id} className="border-t border-line">
                      <td className="py-2 font-display font-extrabold text-[18px]">{l.id}</td>
                      <td className="text-right tabular-nums whitespace-nowrap">{a.answered}/{a.total}</td>
                      <td className="text-right tabular-nums text-ok">{a.correct}</td>
                      <td className="text-right tabular-nums text-bad">{a.wrong}</td>
                      <td className="pl-4"><AccBar agg={a} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="p-4 sm:p-5">
          <h3 className="font-display font-extrabold text-[22px] mb-3">En çok yanlış yapılan konular</h3>
          {stats.mostWrong.length ? (
            <ol className="space-y-2">
              {stats.mostWrong.map((r, i) => (
                <li key={r.topic.id} className="flex items-center gap-3">
                  <span className="font-display font-extrabold text-accent text-[22px] w-5">{i + 1}</span>
                  <button onClick={() => openTopic(r.topic.id)} className="flex-1 min-w-0 text-left hover:underline">
                    <span className="block truncate font-semibold">{r.topic.t}</span>
                    <span className="block text-[13px] text-mute">{r.topic.level} · {r.wrong} yanlış · doğruluk %{r.acc}</span>
                  </button>
                  <Btn className="!min-h-[38px] !px-3 text-[14px]" onClick={() => retryTopic(r.topic.id)}><Ic n="RotateCcw" size={16} />Tekrar</Btn>
                </li>
              ))}
            </ol>
          ) : <Empty icon="Award">Hiç yanlış yok. Harika!</Empty>}
        </Card>
      </div>

      <Card className="p-4 sm:p-5">
        <h3 className="font-display font-extrabold text-[22px] mb-3">Son 14 gün</h3>
        <div className="flex items-end gap-1.5 h-[140px]">
          {days.map((d, i) => (
            <div key={i} className="flex-1 flex flex-col items-center justify-end h-full min-w-0" title={`${d.date.toLocaleDateString('tr-TR')}: ${d.correct}/${d.total}`}>
              {d.total > 0 && <span className="text-[12px] tabular-nums text-mute mb-0.5">{d.total}</span>}
              <div className="w-full rounded-t bg-soft relative overflow-hidden" style={{ height: `${d.total / maxDay * 100}%`, minHeight: d.total ? 4 : 2 }}>
                <div className="absolute bottom-0 left-0 right-0 bg-ok" style={{ height: `${d.total ? d.correct / d.total * 100 : 0}%` }} />
                <div className="absolute top-0 left-0 right-0 bg-accent" style={{ height: `${d.total ? (d.total - d.correct) / d.total * 100 : 0}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div className="flex gap-1.5 mt-1">{days.map((d, i) => <div key={i} className="flex-1 text-center text-[12px] text-mute">{i % 2 === 1 || i === days.length - 1 ? d.date.getDate() : ''}</div>)}</div>
        <div className="flex gap-4 text-[13px] text-mute mt-2"><span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm bg-ok inline-block" />doğru</span><span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm bg-accent inline-block" />yanlış</span><span>(son 300 cevap)</span></div>
      </Card>

      <Card className="p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h3 className="font-display font-extrabold text-[22px]">Konu bazlı başarı</h3>
          <div className="flex gap-2">
            <Select id="stlv" aria-label="Seviye filtresi" value={lvFilter} onChange={e => setLvFilter(e.target.value)}><option value="all">Tüm seviyeler</option>{LEVELS.map(l => <option key={l.id} value={l.id}>{l.id}</option>)}</Select>
            <Select id="stsort" aria-label="Sıralama" value={sort} onChange={e => setSort(e.target.value)}><option value="wrong">En çok yanlış</option><option value="acc">En düşük doğruluk</option><option value="answered">En çok çözülen</option><option value="order">Müfredat sırası</option></Select>
          </div>
        </div>
        <div className="scroll">
          <table className="w-full text-[14px] min-w-[560px]">
            <thead><tr className="text-left text-mute"><th className="py-1 font-semibold">Konu</th><th className="text-right font-semibold">Çözülen</th><th className="text-right font-semibold">D</th><th className="text-right font-semibold">Y</th><th className="font-semibold pl-4 w-[28%]">Doğruluk</th></tr></thead>
            <tbody>
              {rows.map(r => (
                <tr key={r.topic.id} className="border-t border-line">
                  <td className="py-2 pr-2"><button onClick={() => openTopic(r.topic.id)} className="text-left hover:underline"><span className="text-mute text-[12px] mr-1">{r.topic.level}</span>{r.topic.t}</button></td>
                  <td className="text-right tabular-nums whitespace-nowrap">{r.answered}/{r.total}</td>
                  <td className="text-right tabular-nums text-ok">{r.correct}</td>
                  <td className="text-right tabular-nums text-bad">{r.wrong}</td>
                  <td className="pl-4"><AccBar agg={r} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card className="p-4 sm:p-5">
        <h3 className="font-display font-extrabold text-[22px] mb-3">Son testler</h3>
        {sessions.length ? (
          <ul className="divide-y divide-line">
            {sessions.map(s => {
              const pct = Math.round(s.correct / s.total * 100);
              return (
                <li key={s.id} className="flex flex-wrap items-center gap-3 py-2 text-[15px]">
                  <span className="w-28 text-mute whitespace-nowrap">{fmtDate(s.date)}</span>
                  <span className="flex-1 min-w-[140px] truncate">{(s.levels || []).join(', ') || '—'} · {s.topics?.length === 1 ? TOPIC_BY_ID[s.topics[0]]?.t : `${s.topics?.length || 0} konu`}{s.mode === 'retry' && ' · tekrar'}</span>
                  <span className="tabular-nums whitespace-nowrap">{s.correct}/{s.total}</span>
                  <Pill tone={pct >= 80 ? 'ok' : pct >= 50 ? 'hl' : 'accent'}>%{pct}</Pill>
                </li>
              );
            })}
          </ul>
        ) : <p className="text-mute text-[15px]">Henüz tamamlanmış test yok.</p>}
      </Card>

      <div className="flex flex-wrap items-center gap-3">
        {confirmReset ? (
          <>
            <span className="text-[15px]">Tüm grammar doğru/yanlış kayıtları silinecek (konu tamamlama işaretleri kalır). Emin misin?</span>
            <Btn kind="danger" onClick={reset}><Ic n="Trash2" />Evet, sıfırla</Btn>
            <Btn onClick={() => setConfirmReset(false)}>Vazgeç</Btn>
          </>
        ) : <Btn kind="danger" onClick={() => setConfirmReset(true)}><Ic n="Trash2" />İstatistikleri sıfırla</Btn>}
      </div>
    </div>
  );
};

/* ---------------- Yanlışlarım ---------------- */
export const WrongList = ({ data, openTopic, startQuiz }) => {
  const [scope, setScope] = useState('last');
  const [lv, setLv] = useState('all');
  const [tp, setTp] = useState('all');
  const [open, setOpen] = useState({});
  const stats = data.grammarStats || {};
  const list = Object.entries(stats)
    .filter(([id, s]) => QUESTION_BY_ID[id] && (scope === 'last' ? s.l === false : s.c < s.a))
    .map(([id, s]) => ({ q: QUESTION_BY_ID[id], s }))
    .filter(({ q }) => (lv === 'all' || q.level === lv) && (tp === 'all' || q.topicId === tp))
    .sort((a, b) => (b.s.a - b.s.c) - (a.s.a - a.s.c) || b.s.ts - a.s.ts);
  const topicsWithWrong = [...new Set(Object.entries(stats).filter(([id, s]) => QUESTION_BY_ID[id] && s.c < s.a).map(([id]) => QUESTION_BY_ID[id].topicId))]
    .map(id => TOPIC_BY_ID[id]).filter(t => lv === 'all' || t.level === lv);

  return (
    <div className="space-y-4">
      <Card className="p-4 sm:p-5 flex flex-wrap items-end gap-3">
        <div className="flex rounded-lg border border-line overflow-hidden">
          <button onClick={() => setScope('last')} className={`min-h-[44px] px-3 font-semibold text-[15px] ${scope === 'last' ? 'bg-ink text-bg' : 'bg-card hover:bg-soft'}`}>Son cevabı yanlış</button>
          <button onClick={() => setScope('ever')} className={`min-h-[44px] px-3 font-semibold text-[15px] ${scope === 'ever' ? 'bg-ink text-bg' : 'bg-card hover:bg-soft'}`}>Hiç yanlış yapılan</button>
        </div>
        <Select id="wlv" aria-label="Seviye" value={lv} onChange={e => { setLv(e.target.value); setTp('all'); }}><option value="all">Tüm seviyeler</option>{LEVELS.map(l => <option key={l.id} value={l.id}>{l.id}</option>)}</Select>
        <Select id="wtp" aria-label="Konu" className="flex-1 min-w-[200px]" value={tp} onChange={e => setTp(e.target.value)}><option value="all">Tüm konular</option>{topicsWithWrong.map(t => <option key={t.id} value={t.id}>{t.level} · {t.t}</option>)}</Select>
        <Btn kind="primary" disabled={!list.length} onClick={() => startQuiz(shuffle(list.map(x => x.q)), { levels: [...new Set(list.map(x => x.q.level))], topics: [...new Set(list.map(x => x.q.topicId))], mode: 'retry' })}>
          <Ic n="RotateCcw" />Bunları tekrar çöz ({list.length})
        </Btn>
      </Card>
      <p className="text-[14px] text-mute">“Son cevabı yanlış” listesindeki bir soruyu doğru cevapladığında listeden düşer; “Hiç yanlış yapılan” listesi geçmişteki tüm hataları tutar.</p>
      {list.length ? (
        <ul className="space-y-2">
          {list.map(({ q, s }) => (
            <li key={q.id}>
              <Card className="p-3 sm:p-4">
                <div className="flex items-start gap-3">
                  <Pill tone="accent">{q.level}</Pill>
                  <div className="flex-1 min-w-0">
                    <button onClick={() => openTopic(q.topicId)} className="text-[13px] text-mute hover:underline text-left">{TOPIC_BY_ID[q.topicId]?.t}</button>
                    <div className="serif text-[18px] leading-snug">{q.prompt}</div>
                    <div className="text-[14px] mt-1 flex flex-wrap gap-x-4">
                      <span>Son cevabın: <b className={s.l ? 'text-ok' : 'text-bad'}>{answerLabel(q, s.la)}</b></span>
                      <span>Doğru: <b>{correctText(q)}</b></span>
                      <span className="text-mute">{s.a - s.c} yanlış / {s.a} deneme</span>
                    </div>
                    {open[q.id] && q.explanation && <div className="text-[14px] mt-2 bg-soft rounded-lg p-2">{q.explanation}</div>}
                  </div>
                  {q.explanation && <button onClick={() => setOpen(o => ({ ...o, [q.id]: !o[q.id] }))} aria-label="Açıklamayı göster" className="p-2 text-mute hover:text-ink"><Ic n={open[q.id] ? 'ChevronUp' : 'Info'} size={18} /></button>}
                </div>
              </Card>
            </li>
          ))}
        </ul>
      ) : <Card><Empty icon="CheckCircle2">{Object.keys(stats).length ? 'Bu filtrede yanlış soru yok.' : 'Henüz soru çözmedin. Test sekmesinden başla.'}</Empty></Card>}
    </div>
  );
};

/* ---------------- Dashboard özeti ---------------- */
export const GrammarSummaryCard = ({ data, go }) => {
  const stats = useMemo(() => computeStats(data.grammarStats), [data.grammarStats]);
  const o = stats.overall;
  const weak = stats.mostWrong[0];
  return (
    <Card className="p-4 sm:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
        <h3 className="font-display font-extrabold text-[22px]">CEFR Grammar</h3>
        <div className="flex gap-2">
          <Btn className="!min-h-[38px] text-[14px]" onClick={() => go('grammar', 'grammar-test')}><Ic n="Play" size={16} />Test çöz</Btn>
          <Btn className="!min-h-[38px] text-[14px]" onClick={() => go('grammar', 'grammar-stats')}><Ic n="BarChart3" size={16} />İstatistik</Btn>
        </div>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {LEVELS.map(l => {
          const p = levelProgress(data.completed, l.id);
          const acc = accuracy(stats.byLevel[l.id]);
          return (
            <button key={l.id} onClick={() => go('grammar', 'grammar')} className="bg-soft rounded-lg p-2 text-left hover:opacity-80">
              <div className="flex items-baseline justify-between"><span className="font-display font-extrabold text-[20px]">{l.id}</span><span className="text-[12px] text-mute tabular-nums">{acc == null ? '' : `%${acc}`}</span></div>
              <div className="h-1.5 rounded-full bg-card overflow-hidden mt-1"><div className="h-full bg-ink" style={{ width: `${p.pct}%` }} /></div>
              <div className="text-[12px] text-mute mt-1 tabular-nums">{p.done}/{p.total} konu</div>
            </button>
          );
        })}
      </div>
      <p className="text-[14px] text-mute mt-3">
        {o.attempts ? <>Genel doğruluk <b className="text-ink">%{accuracy(o)}</b> · {o.answered} soru çözüldü · {o.wrong} yanlış cevap{weak && <> · en zayıf konu: <button className="underline text-ink" onClick={() => go('grammar', 'grammar-topic-' + weak.topic.id)}>{weak.topic.t}</button></>}</> : 'Henüz grammar testi çözülmedi.'}
      </p>
    </Card>
  );
};
