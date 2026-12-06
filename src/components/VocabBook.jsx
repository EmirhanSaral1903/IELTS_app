/* VocabBook.jsx — Kelime Defteri: liste, filtreler, flashcard modu, aralıklı tekrar (Leitner) */
import React, { useState, useEffect } from 'react';
import { todayStr, uid, fmtDate, Ic, Btn, Card, H2, Label, Input, Select, Pill, Empty } from '../lib/core.jsx';
import { normalizeCard, reviewCard, setCardStatus, reviewQueue, nextLabel, addActivity, INTERVALS, today } from '../lib/srs.js';

export const NEW_PER_DAY = 10;
const dueText = (v) => { const t = today(); if (v.box === 0) return 'henüz çalışılmadı'; if (v.due <= t) return 'tekrar: bugün'; return 'tekrar: ' + fmtDate(v.due); };

/* =========================================================
   KELİME DEFTERİ
   ========================================================= */
/* ---------------- KELİME DEFTERİ ---------------- */
export const STATUS = { new: { name: 'Yeni', tone: 'accent' }, learning: { name: 'Öğreniliyor', tone: 'hl' }, mastered: { name: 'Ezberlendi', tone: 'ok' } };
export const TAGS = ['reading', 'writing', 'speaking', 'grammar', 'general'];

export const VocabBook = ({ data, update, toast, startReview = false }) => {
  const [tag, setTag] = useState('all');
  const [st, setSt] = useState('all');
  const [q, setQ] = useState('');
  const [mode, setMode] = useState('list');
  const [form, setForm] = useState({ w: '', def: '', ex: '', tag: 'general' });
  const [order, setOrder] = useState([]);
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [review, setReview] = useState(false);       // true: bugünkü tekrar oturumu (aralıklı tekrar)
  const [requeued, setRequeued] = useState({});      // oturumda "Bilmiyorum" denip sona eklenen kartlar
  const [done, setDone] = useState({ n: 0, ok: 0 });
  const queue = reviewQueue(data.vocab, NEW_PER_DAY);
  const list = data.vocab.filter(v => (tag === 'all' || v.tag === tag) && (st === 'all' || v.st === st) && (!q || (v.w + ' ' + v.def).toLowerCase().includes(q.toLowerCase())));
  const counts = { all: data.vocab.length, new: data.vocab.filter(v => v.st === 'new').length, learning: data.vocab.filter(v => v.st === 'learning').length, mastered: data.vocab.filter(v => v.st === 'mastered').length };

  const add = (e) => {
    e.preventDefault(); if (!form.w.trim()) return;
    if (data.vocab.some(v => v.w.toLowerCase() === form.w.trim().toLowerCase())) { toast('Bu kelime zaten defterde'); return; }
    update(d => ({ ...d, vocab: [normalizeCard({ id: uid(), ...form, w: form.w.trim(), st: 'new', added: todayStr() }), ...d.vocab] }));
    setForm({ w: '', def: '', ex: '', tag: form.tag }); toast('Kelime eklendi');
  };
  const setStatus = (id, s) => update(d => ({ ...d, vocab: d.vocab.map(v => v.id === id ? setCardStatus(v, s) : v) }));
  const del = (id) => update(d => ({ ...d, vocab: d.vocab.filter(v => v.id !== id) }));
  const startCards = (shuffle) => {
    const ids = list.map(v => v.id);
    if (shuffle) for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
    setOrder(ids); setPos(0); setFlipped(false); setReview(false); setDone({ n: 0, ok: 0 }); setMode('cards');
  };
  const startReviewSession = () => {
    setOrder(queue.all.map(v => v.id)); setPos(0); setFlipped(false); setReview(true); setRequeued({}); setDone({ n: 0, ok: 0 }); setMode('cards');
  };
  useEffect(() => { if (startReview && queue.all.length) startReviewSession(); }, []);
  const curRaw = data.vocab.find(v => v.id === order[pos]);
  const cur = curRaw ? normalizeCard(curRaw) : null;
  const next = (d = 1) => { setFlipped(false); setPos(p => Math.max(0, Math.min(order.length - 1, p + d))); };
  /* Kart cevabı: kutu ve tekrar tarihi güncellenir, günlük aktiviteye 1 kart yazılır */
  const answer = (ok) => {
    if (!cur) return;
    update(d => ({ ...d, vocab: d.vocab.map(v => v.id === cur.id ? reviewCard(v, ok) : v), activity: addActivity(d.activity, { cards: 1 }) }));
    setDone(x => ({ n: x.n + 1, ok: x.ok + (ok ? 1 : 0) }));
    let len = order.length;
    /* Tekrar oturumunda bilinmeyen kart bir kez destenin sonuna eklenir */
    if (review && !ok && !requeued[cur.id]) { setOrder(o => [...o, cur.id]); setRequeued(r => ({ ...r, [cur.id]: true })); len += 1; }
    setFlipped(false);
    if (pos < len - 1) setPos(pos + 1);
    else { setPos(len); toast(review ? 'Bugünkü tekrar bitti' : 'Deste bitti'); }
  };
  useEffect(() => {
    if (mode !== 'cards') return;
    const h = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') return;
      if (e.key === ' ') { e.preventDefault(); setFlipped(f => !f); }
      else if (flipped && (e.key === '1' || e.key === 'ArrowLeft')) answer(false);
      else if (flipped && (e.key === '2' || e.key === 'ArrowRight')) answer(true);
      else if (!review && e.key === 'ArrowRight') next(1);
      else if (!review && e.key === 'ArrowLeft') next(-1);
    };
    window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h);
  });

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {[['all', 'Toplam'], ['new', 'Yeni'], ['learning', 'Öğreniliyor'], ['mastered', 'Ezberlendi']].map(([k, n]) => (
          <button key={k} onClick={() => setSt(k)} className={`text-left rounded-xl border p-3 ${st === k ? 'border-ink bg-soft' : 'border-line bg-card hover:bg-soft'}`}>
            <div className="text-[13px] text-mute font-semibold">{n}</div><div className="font-display font-extrabold text-[30px] leading-none mt-1">{counts[k]}</div>
          </button>
        ))}
      </div>
      {mode === 'list' && (
        <Card className="p-4 sm:p-5 flex flex-wrap items-center gap-4 border-ink">
          <div className="w-12 h-12 rounded-xl bg-hl flex items-center justify-center shrink-0"><Ic n="Repeat" size={24} /></div>
          <div className="flex-1 min-w-[220px]">
            <h3 className="font-display font-extrabold text-[22px] leading-tight">Bugünkü tekrar</h3>
            <p className="text-[14px] text-mute">
              {queue.all.length
                ? <>{queue.due.length > 0 && <><b className="text-ink">{queue.due.length}</b> kartın tekrar zamanı geldi{queue.fresh.length ? ' · ' : ''}</>}{queue.fresh.length > 0 && <><b className="text-ink">{queue.fresh.length}</b> yeni kart</>}. Bildiğin kartlar giderek daha seyrek ({INTERVALS.slice(1, 5).join(', ')}… gün sonra) karşına çıkar.</>
                : 'Bugünlük tekrar yok. Yeni kelime ekleyebilir ya da serbest flashcard çalışabilirsin.'}
            </p>
          </div>
          <Btn kind="primary" disabled={!queue.all.length} onClick={startReviewSession}><Ic n="Play" />{queue.all.length ? `Tekrara başla (${queue.all.length})` : 'Tamamlandı'}</Btn>
        </Card>
      )}
      <div className="flex flex-wrap items-end gap-2">
        <div className="relative flex-1 min-w-[180px]"><Ic n="Search" size={16} className="absolute left-3 top-[14px] text-mute" /><Input id="vsearch" placeholder="Kelime veya anlam ara" value={q} onChange={e => setQ(e.target.value)} className="pl-9" /></div>
        <Select id="vtag" aria-label="Bölüm etiketi" value={tag} onChange={e => setTag(e.target.value)}><option value="all">Tüm bölümler</option>{TAGS.map(t => <option key={t} value={t}>{t}</option>)}</Select>
        {mode === 'list'
          ? <><Btn kind="ink" disabled={!list.length} onClick={() => startCards(false)}><Ic n="Layers" />Serbest flashcard</Btn><Btn disabled={!list.length} onClick={() => startCards(true)} aria-label="Karıştırarak flashcard"><Ic n="Shuffle" /></Btn></>
          : <Btn onClick={() => setMode('list')}><Ic n="List" />Listeye dön</Btn>}
      </div>

      {mode === 'cards' ? (
        cur ? (
          <div className="max-w-2xl mx-auto">
            <div className="flex justify-between text-[14px] text-mute mb-2"><span>{review ? 'Bugünkü tekrar · ' : ''}{pos + 1} / {order.length}</span><span className="hidden sm:inline">{flipped ? '1 / ←: Bilmiyorum · 2 / →: Biliyorum' : review ? 'Boşluk: çevir' : 'Boşluk: çevir · ← →: gez'}</span></div>
            <div className="h-1.5 rounded-full bg-soft mb-3 overflow-hidden"><div className="h-full bg-ink transition-all" style={{ width: `${Math.round(pos / Math.max(1, order.length) * 100)}%` }} /></div>
            <div className="flip h-[300px] cursor-pointer" onClick={() => setFlipped(f => !f)} role="button" aria-label="Kartı çevir" tabIndex={0}>
              <div className={`flip-in h-full ${flipped ? 'on' : ''}`}>
                <div className="face bg-card border-2 border-ink rounded-2xl flex flex-col items-center justify-center p-6 text-center">
                  <Pill tone={STATUS[cur.st].tone}>{STATUS[cur.st].name}</Pill>
                  <div className="font-display font-extrabold text-[clamp(34px,7vw,56px)] mt-3 leading-tight">{cur.w}</div>
                  <div className="text-mute text-[14px] mt-3">{cur.tag} · {cur.box ? `kutu ${cur.box}` : 'yeni kart'}</div>
                  <div className="text-mute text-[13px] mt-4">Anlamını düşün, sonra kartı çevir</div>
                </div>
                <div className="face back bg-hl border-2 border-ink rounded-2xl flex flex-col items-center justify-center p-6 text-center">
                  <div className="font-display font-extrabold text-[30px]">{cur.def || '— anlam eklenmemiş —'}</div>
                  {cur.ex && <div className="serif italic text-[17px] mt-3 max-w-lg">{cur.ex}</div>}
                </div>
              </div>
            </div>
            {flipped ? (
              <div className={`grid ${review ? 'grid-cols-2' : 'grid-cols-[auto_1fr_1fr_auto]'} gap-2 mt-4`}>
                {!review && <Btn onClick={() => next(-1)} disabled={pos === 0} aria-label="Önceki"><Ic n="ChevronLeft" /></Btn>}
                <Btn kind="danger" onClick={() => answer(false)}><Ic n="X" />Bilmiyorum<span className="text-[12px] font-normal opacity-80">· yarın</span></Btn>
                <Btn kind="ink" onClick={() => answer(true)}><Ic n="Check" />Biliyorum<span className="text-[12px] font-normal opacity-80">· {nextLabel(Math.min(cur.box + 1, INTERVALS.length - 1))}</span></Btn>
                {!review && <Btn onClick={() => next(1)} disabled={pos >= order.length - 1} aria-label="Sonraki"><Ic n="ChevronRight" /></Btn>}
              </div>
            ) : (
              <div className={`grid ${review ? 'grid-cols-1' : 'grid-cols-[auto_1fr_auto]'} gap-2 mt-4`}>
                {!review && <Btn onClick={() => next(-1)} disabled={pos === 0} aria-label="Önceki"><Ic n="ChevronLeft" /></Btn>}
                <Btn kind="ink" onClick={() => setFlipped(true)}><Ic n="RotateCw" />Cevabı göster</Btn>
                {!review && <Btn onClick={() => next(1)} disabled={pos >= order.length - 1} aria-label="Sonraki"><Ic n="ChevronRight" /></Btn>}
              </div>
            )}
          </div>
        ) : order.length && pos >= order.length ? (
          <Card className="max-w-xl mx-auto p-6 text-center space-y-3">
            <div className="w-14 h-14 rounded-full bg-oksoft mx-auto flex items-center justify-center"><Ic n="PartyPopper" size={28} /></div>
            <h3 className="font-display font-extrabold text-[26px]">{review ? 'Bugünkü tekrar tamam' : 'Deste bitti'}</h3>
            <p className="text-mute">{done.n} cevap · {done.ok} biliyorum · {done.n - done.ok} bilmiyorum.{review ? ' Bildiğin kartlar ileri bir tarihe, bilmediklerin yarına planlandı.' : ''}</p>
            <div className="flex flex-wrap justify-center gap-2">
              <Btn kind="ink" onClick={() => setMode('list')}><Ic n="List" />Listeye dön</Btn>
              {queue.all.length > 0 && <Btn onClick={startReviewSession}><Ic n="Repeat" />Kalan tekrar ({queue.all.length})</Btn>}
            </div>
          </Card>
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
                      <div className="text-[13px] text-mute mt-1">{v.tag} · {fmtDate(v.added)} · {dueText(normalizeCard(v))}</div>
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
    <div><H2>Kelime Defteri</H2><p className="text-mute">Reading pasajlarından seçtiğin ve elle eklediğin kelimeler. Her gün <b>Bugünkü tekrar</b>ı yap: bildiğin kartlar giderek seyrekleşir, bilmediklerin ertesi gün yine karşına çıkar (aralıklı tekrar).</p></div>
    <VocabBook {...props} />
  </div>
);
