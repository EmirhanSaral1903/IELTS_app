/* VocabBook.jsx — Kelime Defteri: liste, filtreler, flashcard modu */
import React, { useState, useEffect } from 'react';
import { todayStr, uid, fmtDate, Ic, Btn, Card, H2, Label, Input, Select, Pill, Empty } from '../lib/core.jsx';

/* =========================================================
   KELİME DEFTERİ
   ========================================================= */
/* ---------------- KELİME DEFTERİ ---------------- */
export const STATUS = { new: { name: 'Yeni', tone: 'accent' }, learning: { name: 'Öğreniliyor', tone: 'hl' }, mastered: { name: 'Ezberlendi', tone: 'ok' } };
export const TAGS = ['reading', 'writing', 'grammar', 'general'];

export const VocabBook = ({ data, update, toast }) => {
  const [tag, setTag] = useState('all');
  const [st, setSt] = useState('all');
  const [q, setQ] = useState('');
  const [mode, setMode] = useState('list');
  const [form, setForm] = useState({ w: '', def: '', ex: '', tag: 'general' });
  const [order, setOrder] = useState([]);
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const list = data.vocab.filter(v => (tag === 'all' || v.tag === tag) && (st === 'all' || v.st === st) && (!q || (v.w + ' ' + v.def).toLowerCase().includes(q.toLowerCase())));
  const counts = { all: data.vocab.length, new: data.vocab.filter(v => v.st === 'new').length, learning: data.vocab.filter(v => v.st === 'learning').length, mastered: data.vocab.filter(v => v.st === 'mastered').length };

  const add = (e) => {
    e.preventDefault(); if (!form.w.trim()) return;
    if (data.vocab.some(v => v.w.toLowerCase() === form.w.trim().toLowerCase())) { toast('Bu kelime zaten defterde'); return; }
    update(d => ({ ...d, vocab: [{ id: uid(), ...form, w: form.w.trim(), st: 'new', added: todayStr() }, ...d.vocab] }));
    setForm({ w: '', def: '', ex: '', tag: form.tag }); toast('Kelime eklendi');
  };
  const setStatus = (id, s) => update(d => ({ ...d, vocab: d.vocab.map(v => v.id === id ? { ...v, st: s } : v) }));
  const del = (id) => update(d => ({ ...d, vocab: d.vocab.filter(v => v.id !== id) }));
  const startCards = (shuffle) => {
    const ids = list.map(v => v.id);
    if (shuffle) for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
    setOrder(ids); setPos(0); setFlipped(false); setMode('cards');
  };
  const cur = data.vocab.find(v => v.id === order[pos]);
  const next = (d = 1) => { setFlipped(false); setPos(p => Math.max(0, Math.min(order.length - 1, p + d))); };
  const mark = (s) => { if (cur) setStatus(cur.id, s); if (pos < order.length - 1) next(1); else { toast('Deste bitti'); setFlipped(false); } };
  useEffect(() => {
    if (mode !== 'cards') return;
    const h = (e) => { if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') return; if (e.key === 'ArrowRight') next(1); else if (e.key === 'ArrowLeft') next(-1); else if (e.key === ' ') { e.preventDefault(); setFlipped(f => !f); } };
    window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h);
  }, [mode, order.length]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {[['all', 'Toplam'], ['new', 'Yeni'], ['learning', 'Öğreniliyor'], ['mastered', 'Ezberlendi']].map(([k, n]) => (
          <button key={k} onClick={() => setSt(k)} className={`text-left rounded-xl border p-3 ${st === k ? 'border-ink bg-soft' : 'border-line bg-card hover:bg-soft'}`}>
            <div className="text-[13px] text-mute font-semibold">{n}</div><div className="font-display font-extrabold text-[30px] leading-none mt-1">{counts[k]}</div>
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-end gap-2">
        <div className="relative flex-1 min-w-[180px]"><Ic n="Search" size={16} className="absolute left-3 top-[14px] text-mute" /><Input id="vsearch" placeholder="Kelime veya anlam ara" value={q} onChange={e => setQ(e.target.value)} className="pl-9" /></div>
        <Select id="vtag" aria-label="Bölüm etiketi" value={tag} onChange={e => setTag(e.target.value)}><option value="all">Tüm bölümler</option>{TAGS.map(t => <option key={t} value={t}>{t}</option>)}</Select>
        {mode === 'list'
          ? <><Btn kind="ink" disabled={!list.length} onClick={() => startCards(false)}><Ic n="Layers" />Flashcard</Btn><Btn disabled={!list.length} onClick={() => startCards(true)} aria-label="Karıştırarak flashcard"><Ic n="Shuffle" /></Btn></>
          : <Btn onClick={() => setMode('list')}><Ic n="List" />Listeye dön</Btn>}
      </div>

      {mode === 'cards' ? (
        cur ? (
          <div className="max-w-2xl mx-auto">
            <div className="flex justify-between text-[14px] text-mute mb-2"><span>{pos + 1} / {order.length}</span><span>Boşluk: çevir · ← →: gez</span></div>
            <div className="flip h-[300px] cursor-pointer" onClick={() => setFlipped(f => !f)} role="button" aria-label="Kartı çevir" tabIndex={0}>
              <div className={`flip-in h-full ${flipped ? 'on' : ''}`}>
                <div className="face bg-card border-2 border-ink rounded-2xl flex flex-col items-center justify-center p-6 text-center">
                  <Pill tone={STATUS[cur.st].tone}>{STATUS[cur.st].name}</Pill>
                  <div className="font-display font-extrabold text-[clamp(34px,7vw,56px)] mt-3 leading-tight">{cur.w}</div>
                  <div className="text-mute text-[14px] mt-3">{cur.tag}</div>
                </div>
                <div className="face back bg-hl border-2 border-ink rounded-2xl flex flex-col items-center justify-center p-6 text-center">
                  <div className="font-display font-extrabold text-[30px]">{cur.def || '— anlam eklenmemiş —'}</div>
                  {cur.ex && <div className="serif italic text-[17px] mt-3 max-w-lg">{cur.ex}</div>}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-[auto_1fr_1fr_auto] gap-2 mt-4">
              <Btn onClick={() => next(-1)} disabled={pos === 0} aria-label="Önceki"><Ic n="ChevronLeft" /></Btn>
              <Btn kind="danger" onClick={() => mark('learning')}><Ic n="X" />Bilmiyorum</Btn>
              <Btn kind="ink" onClick={() => mark('mastered')}><Ic n="Check" />Biliyorum</Btn>
              <Btn onClick={() => next(1)} disabled={pos >= order.length - 1} aria-label="Sonraki"><Ic n="ChevronRight" /></Btn>
            </div>
          </div>
        ) : <Empty icon="Layers">Bu filtrede kart yok.</Empty>
      ) : (
        <div className="grid xl:grid-cols-[minmax(0,1fr)_340px] gap-4 items-start">
          <Card className="overflow-hidden">
            {list.length ? (
              <ul className="divide-y divide-line">
                {list.map(v => (
                  <li key={v.id} className="p-3 sm:p-4 flex flex-wrap items-start gap-3">
                    <div className="flex-1 min-w-[200px]">
                      <div className="flex flex-wrap items-baseline gap-2"><span className="font-display font-extrabold text-[22px]">{v.w}</span><span className="text-mute">{v.def}</span></div>
                      {v.ex && <div className="serif italic text-[15px] mt-0.5">{v.ex}</div>}
                      <div className="text-[13px] text-mute mt-1">{v.tag} · {fmtDate(v.added)}</div>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="flex rounded-lg border border-line overflow-hidden text-[13px]">
                        {Object.entries(STATUS).map(([k, s]) => <button key={k} onClick={() => setStatus(v.id, k)} aria-pressed={v.st === k} className={`px-2 min-h-[36px] font-semibold ${v.st === k ? 'bg-ink text-bg' : 'hover:bg-soft'}`}>{s.name}</button>)}
                      </div>
                      <button aria-label="Kelimeyi sil" onClick={() => del(v.id)} className="p-2 text-mute hover:text-bad"><Ic n="Trash2" size={16} /></button>
                    </div>
                  </li>
                ))}
              </ul>
            ) : <Empty icon="BookMarked">Bu filtrede kelime yok. Reading pasajlarında kelime seçerek ya da sağdaki formla ekleyebilirsin.</Empty>}
          </Card>
          <Card className="p-4 sm:p-5 xl:sticky xl:top-[84px]">
            <h3 className="font-display font-extrabold text-[22px] mb-3">Kelime ekle</h3>
            <form onSubmit={add} className="space-y-3">
              <div><Label htmlFor="vw">Kelime / öbek</Label><Input id="vw" value={form.w} onChange={e => setForm({ ...form, w: e.target.value })} required /></div>
              <div><Label htmlFor="vdef">Anlamı</Label><Input id="vdef" value={form.def} onChange={e => setForm({ ...form, def: e.target.value })} /></div>
              <div><Label htmlFor="vex">Örnek cümle</Label><textarea id="vex" rows={2} value={form.ex} onChange={e => setForm({ ...form, ex: e.target.value })} className="w-full p-3 rounded-lg border border-line bg-card" /></div>
              <div><Label htmlFor="vt">Bölüm etiketi</Label><Select id="vt" className="w-full" value={form.tag} onChange={e => setForm({ ...form, tag: e.target.value })}>{TAGS.map(t => <option key={t} value={t}>{t}</option>)}</Select></div>
              <Btn kind="primary" type="submit" className="w-full"><Ic n="Plus" />Deftere ekle</Btn>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
};
export const VocabPage = (props) => (
  <div className="space-y-4">
    <div><H2>Kelime Defteri</H2><p className="text-mute">Reading pasajlarından seçtiğin ve elle eklediğin kelimeler. Flashcard modunda “Biliyorum / Bilmiyorum” ile durumlarını güncelle.</p></div>
    <VocabBook {...props} />
  </div>
);
