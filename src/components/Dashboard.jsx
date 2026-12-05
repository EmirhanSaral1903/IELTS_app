/* Dashboard.jsx — IELTS Hazırlık Masası */
import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { SECTIONS, STUDY_TOPICS } from '../data/study.js';
import { roundOverall } from '../data/practice.js';
import { todayStr, parseLocal, uid, fmtDate, fmtBand, overallOf, Ic, Btn, Card, Label, Input, Select, Empty } from '../lib/core.jsx';
import { GrammarSummaryCard } from './grammar/GrammarStats.jsx';
import { RoadmapSummaryCard } from './Roadmap.jsx';
import { TodayCard } from './TodayPlan.jsx';
/* =========================================================
   DASHBOARD
   ========================================================= */
export const ScoreChart = ({ mocks, target }) => {
  const box = useRef(null);
  const [w, setW] = useState(600);
  useEffect(() => {
    const el = box.current; if (!el) return;
    const ro = new ResizeObserver(() => setW(el.clientWidth || 600));
    ro.observe(el); return () => ro.disconnect();
  }, []);
  const data = [...mocks].sort((a, b) => a.date.localeCompare(b.date)).slice(-10);
  const H = 260, ml = 34, mr = 20, mt = 22, mb = 34;
  const iw = Math.max(10, w - ml - mr), ih = H - mt - mb;
  const vals = data.map(overallOf);
  const lo = Math.max(0, Math.floor(Math.min(target, ...vals, 9) - 1)), hi = 9;
  const x = (i) => ml + (data.length <= 1 ? iw / 2 : (i / (data.length - 1)) * iw);
  const y = (v) => mt + ih - ((v - lo) / (hi - lo)) * ih;
  const ticks = []; for (let v = lo; v <= hi; v += 1) ticks.push(v);
  const narrow = w < 520;
  const path = vals.map((v, i) => `${i ? 'L' : 'M'}${x(i)},${y(v)}`).join(' ');
  const area = vals.length ? `${path} L${x(vals.length - 1)},${mt + ih} L${x(0)},${mt + ih} Z` : '';
  return (
    <div ref={box} className="w-full">
      {data.length === 0 ? <Empty icon="LineChart">Henüz deneme skoru yok. Aşağıdan ilk denemeni ekle.</Empty> : (
        <svg width={w} height={H} role="img" aria-label="Deneme sınavı genel band skorları">
          {ticks.map(v => (
            <g key={v}>
              <line x1={ml} x2={ml + iw} y1={y(v)} y2={y(v)} stroke="var(--line)" strokeWidth="1" />
              <text x={ml - 8} y={y(v) + 4} textAnchor="end" fontSize="13" fill="var(--mute)">{v}</text>
            </g>
          ))}
          <line x1={ml} x2={ml + iw} y1={y(target)} y2={y(target)} stroke="var(--ink)" strokeDasharray="5 5" strokeWidth="1.5" />
          <text x={ml + 6} y={y(target) - 7} textAnchor="start" fontSize="13" fontWeight="600" fill="var(--ink)" style={{ paintOrder: 'stroke', stroke: 'var(--card)', strokeWidth: 4 }}>Hedef {fmtBand(target)}</text>
          <path d={area} fill="var(--accent)" opacity="0.10" />
          <path d={path} fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinejoin="round" />
          {vals.map((v, i) => (
            <g key={i}>
              <circle cx={x(i)} cy={y(v)} r="5" fill="var(--card)" stroke="var(--accent)" strokeWidth="3" />
              <text x={x(i)} y={y(v) - 11} textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ink)" style={{ paintOrder: 'stroke', stroke: 'var(--card)', strokeWidth: 4 }}>{fmtBand(v)}</text>
              {(!narrow || i % 2 === 0 || i === vals.length - 1) && (
                <text x={x(i)} y={H - 10} textAnchor="middle" fontSize="13" fill="var(--mute)">{parseLocal(data[i].date).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' })}</text>
              )}
            </g>
          ))}
        </svg>
      )}
    </div>
  );
};

export const Dashboard = ({ data, update, go, toast }) => {
  const { profile, mocks } = data;
  const sorted = [...mocks].sort((a, b) => b.date.localeCompare(a.date));
  const last3 = sorted.slice(0, 3);
  const avg = last3.length ? last3.reduce((s, m) => s + overallOf(m), 0) / last3.length : null;
  const avgRounded = avg == null ? null : roundOverall(avg);
  const daysLeft = Math.ceil((parseLocal(profile.examDate) - parseLocal(todayStr())) / 86400000);
  const gap = avgRounded == null ? null : profile.targetBand - avgRounded;
  const skillAvg = (k) => last3.length ? last3.reduce((s, m) => s + Number(m[k]), 0) / last3.length : null;
  const skills = [['R', 'Reading'], ['W', 'Writing']];
  const weakest = last3.length ? skills.reduce((a, b) => skillAvg(a[0]) <= skillAvg(b[0]) ? a : b) : null;

  const allTopics = [...STUDY_TOPICS, ...data.custom.filter(c => c.type === 'study_note').map(c => ({ ...c, section: ['writing', 'reading', 'grammar'].includes(c.section) ? c.section : 'writing' }))];
  const sectionProgress = SECTIONS.map(s => {
    const list = allTopics.filter(t => t.section === s.id);
    const done = list.filter(t => data.completed[t.id]).length;
    return { ...s, done, total: list.length, pct: list.length ? Math.round(done / list.length * 100) : 0 };
  });
  const totalDone = sectionProgress.reduce((a, s) => a + s.done, 0), totalAll = sectionProgress.reduce((a, s) => a + s.total, 0);

  const [mock, setMock] = useState({ date: todayStr(), R: 6.5, W: 6 });
  const bandOpts = []; for (let b = 9; b >= 1; b -= 0.5) bandOpts.push(b);
  const exams = [...(data.writingExams || [])].sort((a, b) => b.ts - a.ts);
  const banded = exams.filter(e => e.band != null);
  const readingLog = data.practiceLog.filter(p => p.kind === 'reading');
  const vocabMastered = data.vocab.filter(v => v.st === 'mastered').length;
  const notesTarget = (sec) => sec === 'reading' ? ['reading', 'notes'] : ['writing', 'notes'];
  const addMock = (e) => { e.preventDefault(); update(d => ({ ...d, mocks: [...d.mocks, { id: uid(), ...mock }] })); toast(`Deneme eklendi · R+W ortalaması ${fmtBand(overallOf(mock))}`); };
  const delMock = (id) => update(d => ({ ...d, mocks: d.mocks.filter(m => m.id !== id) }));
  const clearSamples = () => update(d => ({ ...d, mocks: d.mocks.filter(m => !m.sample) }));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          {profile.name && <div className="text-[15px] font-semibold text-mute">Merhaba {profile.name} 👋</div>}
          <h1 className="font-display font-extrabold text-[36px] sm:text-[46px]">
            {avgRounded == null ? 'İlk denemeni ekleyerek başla' : gap <= 0 ? `Hedef band ${fmtBand(profile.targetBand)} yakalandı` : `Hedefe ${fmtBand(gap)} band kaldı`}
          </h1>
          <p className="text-mute mt-1">{weakest ? `En zayıf beceri: ${weakest[1]} (${fmtBand(roundOverall(skillAvg(weakest[0])))}). Bugünkü çalışmanı buraya ağırlık vererek planla.` : 'Bir Reading/Writing denemesi yaptığında skorunu aşağıya ekle; ortalaman ve hedefe kalan mesafe burada görünür. Bugünkü görevlerin Yol Haritası’nda.'}</p>
        </div>
      </div>

      <TodayCard data={data} go={go} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Card className="p-4">
          <Label htmlFor="target">Hedef band</Label>
          <Select id="target" value={profile.targetBand} onChange={e => update(d => ({ ...d, profile: { ...d.profile, targetBand: Number(e.target.value) } }))} className="w-full font-display font-extrabold text-[24px]">
            {bandOpts.map(b => <option key={b} value={b}>{fmtBand(b)}</option>)}
          </Select>
        </Card>
        <Card className="p-4">
          <div className="text-[13px] font-semibold text-mute mb-1">Mevcut ortalama</div>
          <div className="font-display font-extrabold text-[40px] leading-none text-accent">{fmtBand(avgRounded)}</div>
          <div className="text-[13px] text-mute mt-1">Son {last3.length || 0} denemenin ortalaması</div>
        </Card>
        <Card className="p-4">
          <Label htmlFor="examdate">Sınav tarihi</Label>
          <Input id="examdate" type="date" value={profile.examDate} onChange={e => update(d => ({ ...d, profile: { ...d.profile, examDate: e.target.value } }))} />
          <div className="mt-2 font-display font-extrabold text-[22px] leading-none whitespace-nowrap">{daysLeft >= 0 ? `${daysLeft} gün kaldı` : 'Sınav tarihi geçti'}</div>
        </Card>
        <Card className="p-4">
          <div className="text-[13px] font-semibold text-mute mb-1">Writing sınavları</div>
          <div className="font-display font-extrabold text-[40px] leading-none">{exams.length}</div>
          <div className="text-[13px] text-mute mt-1">{banded.length ? `Son öz-band ${fmtBand(banded.sort((a, b) => b.ts - a.ts)[0].band)}` : 'Henüz puanlanmış sınav yok'}</div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] gap-5">
        <Card className="p-4 sm:p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
            <h3 className="font-display font-extrabold text-[22px]">Deneme skorları (Reading + Writing ortalaması)</h3>
            {mocks.some(m => m.sample) && <button className="text-[13px] text-mute underline min-h-[32px]" onClick={clearSamples}>Örnek skorları sil</button>}
          </div>
          <ScoreChart mocks={mocks} target={profile.targetBand} />
          {mocks.some(m => m.sample) && <p className="text-[13px] text-mute mt-1">Grafikteki ilk 4 skor örnek veridir; kendi denemelerini ekledikçe silebilirsin.</p>}
          <div className="grid grid-cols-2 gap-2 mt-4">
            {skills.map(([k, n]) => (
              <div key={k} className="bg-soft rounded-lg p-2 text-center">
                <div className="text-[13px] text-mute">{n}</div>
                <div className={`font-display font-extrabold text-[24px] ${weakest && weakest[0] === k ? 'text-accent' : ''}`}>{fmtBand(skillAvg(k) == null ? null : roundOverall(skillAvg(k)))}</div>
              </div>
            ))}
          </div>
        </Card>

        <RoadmapSummaryCard data={data} go={go} />
      </div>

      <GrammarSummaryCard data={data} go={go} />

      <div className="grid lg:grid-cols-2 gap-5">
        <Card className="p-4 sm:p-5">
          <div className="flex items-baseline justify-between gap-2 mb-3">
            <h3 className="font-display font-extrabold text-[22px]">Strateji notları ve pratik</h3>
            <span className="text-[13px] text-mute whitespace-nowrap">{totalDone}/{totalAll} konu</span>
          </div>
          <div className="space-y-3">
            {sectionProgress.map(s => (
              <button key={s.id} onClick={() => go(...notesTarget(s.id))} className="w-full text-left grid grid-cols-[110px_minmax(0,1fr)_auto] items-center gap-3 min-h-[36px] hover:opacity-80">
                <span className="flex items-center gap-2 font-semibold"><Ic n={s.icon} size={16} />{s.name}</span>
                <span className="h-3 rounded-full bg-soft overflow-hidden"><span className="block h-full bg-ink" style={{ width: `${s.pct}%` }} /></span>
                <span className="text-[14px] tabular-nums text-mute whitespace-nowrap">{s.done}/{s.total}</span>
              </button>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2 mt-4">
            <button onClick={() => go('reading')} className="bg-soft rounded-lg p-2 text-left hover:opacity-80"><div className="text-[12px] text-mute">Reading denemesi</div><div className="font-display font-extrabold text-[22px]">{readingLog.length}</div></button>
            <button onClick={() => go('writing', 'history')} className="bg-soft rounded-lg p-2 text-left hover:opacity-80"><div className="text-[12px] text-mute">Writing teslimi</div><div className="font-display font-extrabold text-[22px]">{exams.length}</div></button>
            <button onClick={() => go('vocab')} className="bg-soft rounded-lg p-2 text-left hover:opacity-80"><div className="text-[12px] text-mute">Ezber kelime</div><div className="font-display font-extrabold text-[22px]">{vocabMastered}</div></button>
          </div>
          {readingLog.length > 0 && (
            <div className="mt-5">
              <div className="text-[13px] font-semibold text-mute mb-2">Son pratikler</div>
              <ul className="divide-y divide-line">
                {readingLog.slice(-5).reverse().map(p => (
                  <li key={p.id} className="flex items-center justify-between gap-2 py-2 text-[15px]">
                    <span className="flex items-center gap-2 truncate"><Ic n="BookOpen" size={16} /><span className="truncate">{p.title}</span></span>
                    <span className="whitespace-nowrap tabular-nums">{p.correct}/{p.total} · <b>{fmtBand(p.band)}</b></span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Card>

        <Card className="p-4 sm:p-5">
          <h3 className="font-display font-extrabold text-[22px] mb-3">Deneme skoru ekle</h3>
          <form onSubmit={addMock} className="grid grid-cols-2 sm:grid-cols-3 gap-2 items-end">
            <div className="col-span-2 sm:col-span-1"><Label htmlFor="mdate">Tarih</Label><Input id="mdate" type="date" value={mock.date} onChange={e => setMock({ ...mock, date: e.target.value })} /></div>
            {skills.map(([k, n]) => (
              <div key={k}><Label htmlFor={`m${k}`}>{n}</Label>
                <Select id={`m${k}`} className="w-full" value={mock[k]} onChange={e => setMock({ ...mock, [k]: Number(e.target.value) })}>{bandOpts.map(b => <option key={b} value={b}>{fmtBand(b)}</option>)}</Select>
              </div>
            ))}
            <div className="col-span-2 sm:col-span-3 flex flex-wrap items-center justify-between gap-2 mt-1">
              <span className="text-[15px]">R+W ortalaması (IELTS yuvarlama): <b className="font-display text-[22px]">{fmtBand(overallOf(mock))}</b></span>
              <Btn kind="primary" type="submit"><Ic n="Plus" />Ekle</Btn>
            </div>
          </form>
          <div className="scroll mt-4">
            <table className="w-full text-[14px]">
              <thead><tr className="text-mute text-left"><th className="py-1 font-semibold">Tarih</th><th className="text-right">Reading</th><th className="text-right">Writing</th><th className="text-right">Ortalama</th><th></th></tr></thead>
              <tbody>
                {sorted.map(m => (
                  <tr key={m.id} className="border-t border-line">
                    <td className="py-1.5 whitespace-nowrap">{fmtDate(m.date)} {m.sample && <span className="text-mute text-[13px]">(örnek)</span>}</td>
                    <td className="text-right tabular-nums">{fmtBand(m.R)}</td>
                    <td className="text-right tabular-nums">{fmtBand(m.W)}</td>
                    <td className="text-right tabular-nums font-bold">{fmtBand(overallOf(m))}</td>
                    <td className="text-right"><button aria-label="Denemeyi sil" onClick={() => delMock(m.id)} className="p-2 text-mute hover:text-bad"><Ic n="Trash2" size={15} /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
};

