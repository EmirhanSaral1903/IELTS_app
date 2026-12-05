/* TaskCharts.jsx — Writing Task 1 görselleri (SVG): line graph, bar chart, pie chart, tablo ve süreç diyagramı
   Renkler sabit sırayla --s1…--s6 değişkenlerinden gelir (index.css; açık/koyu tema için ayrı tonlar).
   Her grafikte lejant, seçici doğrudan etiketler ve fareyle üzerine gelince değer gösterimi vardır. */
import React, { useEffect, useRef, useState } from 'react';

const SERIES = ['var(--s1)', 'var(--s2)', 'var(--s3)', 'var(--s4)', 'var(--s5)', 'var(--s6)'];
const fmtVal = (v, unit) => unit === '%' ? `${v}%` : unit === 'm' ? `${v}m` : unit === 'k' ? `${v}k` : String(v);

/* Kapsayıcı genişliğini izleyen hook */
const useWidth = (initial = 560) => {
  const ref = useRef(null);
  const [w, setW] = useState(initial);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const ro = new ResizeObserver(() => setW(Math.max(280, el.clientWidth || initial)));
    ro.observe(el); return () => ro.disconnect();
  }, []);
  return [ref, w];
};

const Legend = ({ items }) => (
  <ul className="flex flex-wrap gap-x-4 gap-y-1 text-[13px] mt-2" aria-label="Lejant">
    {items.map((n, i) => (
      <li key={n} className="flex items-center gap-1.5"><span className="inline-block w-3 h-3 rounded-sm" style={{ background: SERIES[i % SERIES.length] }} />{n}</li>
    ))}
  </ul>
);

const Readout = ({ text }) => (
  <div className="text-[13px] min-h-[20px] text-mute tabular-nums" aria-live="polite">{text || 'Değerleri görmek için grafiğin üzerine gel.'}</div>
);

/* ---------------- Line graph ---------------- */
export const LineChart = ({ chart }) => {
  const [box, w] = useWidth();
  const [hover, setHover] = useState(null);
  const H = 300, ml = 44, mr = 86, mt = 16, mb = 34;
  const iw = w - ml - mr, ih = H - mt - mb;
  const x = (i) => ml + (chart.x.length <= 1 ? iw / 2 : (i / (chart.x.length - 1)) * iw);
  const y = (v) => mt + ih - (v / chart.yMax) * ih;
  const ticks = []; for (let v = 0; v <= chart.yMax; v += chart.yStep) ticks.push(v);
  /* Uç etiketleri çakışmasın diye dikey olarak aralıklandır */
  const ends = chart.series.map((s, i) => ({ i, name: s.name, y: y(s.values[s.values.length - 1]) })).sort((a, b) => a.y - b.y);
  for (let k = 1; k < ends.length; k++) if (ends[k].y - ends[k - 1].y < 15) ends[k].y = ends[k - 1].y + 15;
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - r.left;
    let best = 0, bd = Infinity;
    chart.x.forEach((_, i) => { const d = Math.abs(x(i) - px); if (d < bd) { bd = d; best = i; } });
    setHover(best);
  };
  return (
    <div ref={box} className="w-full">
      <svg width={w} height={H} role="img" aria-label={chart.title} onMouseMove={onMove} onMouseLeave={() => setHover(null)} className="block">
        {ticks.map(v => (
          <g key={v}>
            <line x1={ml} x2={ml + iw} y1={y(v)} y2={y(v)} stroke="var(--line)" strokeWidth="1" />
            <text x={ml - 8} y={y(v) + 4} textAnchor="end" fontSize="12" fill="var(--mute)">{fmtVal(v, chart.unit)}</text>
          </g>
        ))}
        {chart.x.map((lab, i) => <text key={lab} x={x(i)} y={H - 12} textAnchor="middle" fontSize="12" fill="var(--mute)">{lab}</text>)}
        {hover != null && <line x1={x(hover)} x2={x(hover)} y1={mt} y2={mt + ih} stroke="var(--mute)" strokeDasharray="3 3" />}
        {chart.series.map((s, si) => (
          <g key={s.name}>
            <path d={s.values.map((v, i) => `${i ? 'L' : 'M'}${x(i)},${y(v)}`).join(' ')} fill="none" stroke={SERIES[si]} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
            {s.values.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r={hover === i ? 5 : 4} fill={SERIES[si]} stroke="var(--card)" strokeWidth="2" />)}
          </g>
        ))}
        {ends.map(e => <text key={e.name} x={ml + iw + 8} y={e.y + 4} fontSize="12" fontWeight="600" fill="var(--ink)">{e.name}</text>)}
      </svg>
      <Readout text={hover != null ? `${chart.x[hover]} · ${chart.series.map(s => `${s.name}: ${fmtVal(s.values[hover], chart.unit)}`).join(' · ')}` : ''} />
      <Legend items={chart.series.map(s => s.name)} />
    </div>
  );
};

/* ---------------- Grouped bar chart ---------------- */
export const BarChart = ({ chart }) => {
  const [box, w] = useWidth();
  const [hover, setHover] = useState(null);
  const H = 300, ml = 44, mr = 10, mt = 16, mb = 40;
  const iw = w - ml - mr, ih = H - mt - mb;
  const n = chart.categories.length, sN = chart.series.length;
  const groupW = iw / n;
  const barW = Math.max(6, Math.min(34, (groupW - 14) / sN - 2));
  const y = (v) => mt + ih - (v / chart.yMax) * ih;
  const ticks = []; for (let v = 0; v <= chart.yMax; v += chart.yStep) ticks.push(v);
  const narrow = w < 520;
  /* Üstü 4px yuvarlatılmış, tabanı düz çubuk */
  const barPath = (x0, top, bw) => {
    const base = mt + ih, r = Math.min(4, bw / 2, (base - top) / 2);
    return `M${x0},${base} L${x0},${top + r} Q${x0},${top} ${x0 + r},${top} L${x0 + bw - r},${top} Q${x0 + bw},${top} ${x0 + bw},${top + r} L${x0 + bw},${base} Z`;
  };
  return (
    <div ref={box} className="w-full">
      <svg width={w} height={H} role="img" aria-label={chart.title} onMouseLeave={() => setHover(null)} className="block">
        {ticks.map(v => (
          <g key={v}>
            <line x1={ml} x2={ml + iw} y1={y(v)} y2={y(v)} stroke="var(--line)" strokeWidth="1" />
            <text x={ml - 8} y={y(v) + 4} textAnchor="end" fontSize="12" fill="var(--mute)">{fmtVal(v, chart.unit)}</text>
          </g>
        ))}
        {chart.categories.map((c, ci) => {
          const gx = ml + ci * groupW;
          const total = sN * barW + (sN - 1) * 2;
          const start = gx + (groupW - total) / 2;
          return (
            <g key={c}>
              <rect x={gx} y={mt} width={groupW} height={ih} fill={hover === ci ? 'var(--soft)' : 'transparent'} onMouseEnter={() => setHover(ci)} />
              {chart.series.map((s, si) => {
                const v = s.values[ci];
                return <path key={s.name} d={barPath(start + si * (barW + 2), y(v), barW)} fill={SERIES[si]} onMouseEnter={() => setHover(ci)} />;
              })}
              <text x={gx + groupW / 2} y={H - 22} textAnchor="middle" fontSize={narrow ? 10 : 12} fill="var(--mute)">{c}</text>
            </g>
          );
        })}
        <line x1={ml} x2={ml + iw} y1={mt + ih} y2={mt + ih} stroke="var(--mute)" strokeWidth="1" />
      </svg>
      <Readout text={hover != null ? `${chart.categories[hover]} · ${chart.series.map(s => `${s.name}: ${fmtVal(s.values[hover], chart.unit)}`).join(' · ')}` : ''} />
      <Legend items={chart.series.map(s => s.name)} />
    </div>
  );
};

/* ---------------- Pie charts ---------------- */
export const PieCharts = ({ chart }) => {
  const [hover, setHover] = useState(null);
  const names = chart.pies[0].slices.map(s => s[0]);
  const R = 92, C = 110;
  const arc = (a0, a1) => {
    const p = (a) => [C + R * Math.sin(a), C - R * Math.cos(a)];
    const [x0, y0] = p(a0), [x1, y1] = p(a1);
    return `M${C},${C} L${x0},${y0} A${R},${R} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1},${y1} Z`;
  };
  return (
    <div>
      <div className="flex flex-wrap justify-center gap-6">
        {chart.pies.map(p => {
          const total = p.slices.reduce((a, s) => a + s[1], 0);
          let acc = 0;
          return (
            <figure key={p.label} className="m-0 text-center">
              <figcaption className="font-semibold mb-1">{p.label}</figcaption>
              <svg width={C * 2} height={C * 2} role="img" aria-label={`${chart.title} ${p.label}`} onMouseLeave={() => setHover(null)}>
                {p.slices.map(([name, v], i) => {
                  const a0 = acc / total * Math.PI * 2; acc += v;
                  const a1 = acc / total * Math.PI * 2;
                  const mid = (a0 + a1) / 2;
                  const lx = C + R * 0.64 * Math.sin(mid), ly = C - R * 0.64 * Math.cos(mid);
                  return (
                    <g key={name} onMouseEnter={() => setHover(`${p.label} · ${name}: ${v}%`)}>
                      <path d={arc(a0, a1)} fill={SERIES[names.indexOf(name) % SERIES.length]} stroke="var(--card)" strokeWidth="2" />
                      {v >= 8 && <text x={lx} y={ly + 4} textAnchor="middle" fontSize="13" fontWeight="700" fill="#141414" style={{ paintOrder: 'stroke', stroke: 'rgba(255,255,255,.75)', strokeWidth: 3 }}>{v}%</text>}
                    </g>
                  );
                })}
              </svg>
            </figure>
          );
        })}
      </div>
      <Readout text={hover} />
      <Legend items={names} />
      <div className="scroll mt-2">
        <table className="w-full text-[13px] min-w-[300px]">
          <thead><tr className="text-left text-mute"><th className="py-1">Category</th>{chart.pies.map(p => <th key={p.label} className="text-right">{p.label}</th>)}</tr></thead>
          <tbody>{names.map(nm => <tr key={nm} className="border-t border-line"><td className="py-1">{nm}</td>{chart.pies.map(p => <td key={p.label} className="text-right tabular-nums">{p.slices.find(s => s[0] === nm)?.[1]}%</td>)}</tr>)}</tbody>
        </table>
      </div>
    </div>
  );
};

/* ---------------- Tablo ---------------- */
export const DataTable = ({ chart }) => (
  <div className="scroll border border-line rounded-lg">
    <table className="w-full text-[14px] min-w-[480px]">
      <thead><tr className="bg-soft">{chart.head.map((h, i) => <th key={i} className={`px-3 py-2 font-semibold ${i ? 'text-right' : 'text-left'}`}>{h}</th>)}</tr></thead>
      <tbody>{chart.rows.map((r, i) => <tr key={i} className="border-t border-line">{r.map((c, j) => <td key={j} className={`px-3 py-2 ${j ? 'text-right tabular-nums' : 'font-semibold'}`}>{c}</td>)}</tr>)}</tbody>
    </table>
  </div>
);

/* ---------------- Süreç diyagramı ---------------- */
export const ProcessDiagram = ({ chart }) => (
  <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-2" aria-label={chart.title}>
    {chart.steps.map((s, i) => (
      <li key={i} className="relative flex gap-3 items-start border border-line rounded-lg p-2.5 bg-card">
        <span className="w-7 h-7 shrink-0 rounded-full grid place-items-center text-white font-display font-extrabold" style={{ background: 'var(--s1)' }}>{i + 1}</span>
        <span className="text-[14px] leading-snug pt-0.5">{s}</span>
        {i < chart.steps.length - 1 && <span aria-hidden="true" className="absolute -bottom-[14px] left-[22px] text-mute text-[12px] sm:hidden">▼</span>}
      </li>
    ))}
  </ol>
);

/* Grafik türüne göre doğru bileşeni seç */
export const TaskChart = ({ chart }) => {
  if (!chart) return null;
  const body = chart.type === 'line' ? <LineChart chart={chart} />
    : chart.type === 'bar' ? <BarChart chart={chart} />
      : chart.type === 'pie' ? <PieCharts chart={chart} />
        : chart.type === 'table' ? <DataTable chart={chart} />
          : chart.type === 'process' ? <ProcessDiagram chart={chart} /> : null;
  return (
    <figure className="m-0 border border-line rounded-xl p-3 bg-card">
      <figcaption className="font-semibold text-[15px] mb-2 text-center">{chart.title}</figcaption>
      {body}
    </figure>
  );
};
