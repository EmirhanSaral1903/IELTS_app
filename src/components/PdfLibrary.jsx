/* PdfLibrary.jsx — PDF kitaplığı: yükleme, okuyucu, metin çıkarma ve içeriğe dönüştürme
   Dosyalar IndexedDB'de (src/lib/pdf.js) tutulur; çıkarılan notlar, testler ve kelimeler
   normal uygulama verisine (localStorage) eklenir. */
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { todayStr, uid, wordCount, Ic, Btn, Card, Input, Select, Pill, Empty, copyText } from '../lib/core.jsx';
import { SCHEMA_DOC } from '../data/practice.js';
import { TAGS } from './VocabBook.jsx';
import { parseItems, mergeItems } from './ImportHub.jsx';
import {
  listBooks, getBook, putBook, deleteBook, patchBook, storageInfo, requestPersist, fmtBytes,
  openPdf, pageText, rangeText, tidyText, detectText, sentenceAround, readingPromptFor
} from '../lib/pdf.js';

const MAX_RANGE = 40;
const SECTIONS = [['reading', 'Reading'], ['writing', 'Writing'], ['grammar', 'Grammar']];

/* ---------------- Kelime ekleme formu ---------------- */
const VocabForm = ({ initial, bookName, data, update, toast, onDone }) => {
  const [f, setF] = useState(initial);
  useEffect(() => { setF(initial); }, [initial]);
  const exists = f.w.trim() && data.vocab.some(v => v.w.toLowerCase() === f.w.trim().toLowerCase());
  const save = () => {
    const w = f.w.trim();
    if (!w) return;
    if (exists) { toast('Bu kelime defterde zaten var'); return; }
    update(d => ({ ...d, vocab: [{ id: uid(), w, def: f.def.trim(), ex: f.ex.trim(), tag: f.tag, st: 'new', added: todayStr(), source: bookName }, ...d.vocab] }));
    toast(`“${w}” kelime defterine eklendi`);
    onDone();
  };
  return (
    <div className="border border-line rounded-lg p-3 space-y-2 bg-soft">
      <div className="font-semibold flex items-center gap-2"><Ic n="BookMarked" size={17} className="text-accent" />Kelime defterine ekle</div>
      <div className="grid sm:grid-cols-2 gap-2">
        <label className="block"><span className="text-[13px] text-mute">Kelime / ifade</span><Input value={f.w} onChange={e => setF({ ...f, w: e.target.value })} /></label>
        <label className="block"><span className="text-[13px] text-mute">Anlamı (Türkçe)</span><Input value={f.def} onChange={e => setF({ ...f, def: e.target.value })} placeholder="ör. hafifletmek" /></label>
      </div>
      <label className="block"><span className="text-[13px] text-mute">Örnek cümle (kitaptan)</span>
        <textarea rows={2} value={f.ex} onChange={e => setF({ ...f, ex: e.target.value })} className="w-full p-2 rounded-lg border border-line bg-card text-[15px]" /></label>
      <div className="flex flex-wrap items-center gap-2">
        <Select aria-label="Etiket" value={f.tag} onChange={e => setF({ ...f, tag: e.target.value })}>{TAGS.map(t => <option key={t} value={t}>{t}</option>)}</Select>
        <Btn kind="primary" onClick={save} disabled={!f.w.trim() || exists}><Ic n="Plus" />Ekle</Btn>
        <Btn onClick={onDone}>Vazgeç</Btn>
        {exists && <span className="text-[14px] text-mute">Bu kelime zaten defterde.</span>}
      </div>
    </div>
  );
};

/* Seçili metni okuyup kelime formunu açan düğme */
const useSelectionVocab = (sourceText) => {
  const [form, setForm] = useState(null);
  const fromSelection = () => {
    /* Metin kutusundaki seçim getSelection() ile okunamaz; odaktaki alandan alınır */
    const el = document.activeElement;
    const raw = el && (el.tagName === 'TEXTAREA' || el.tagName === 'INPUT') && el.selectionEnd > el.selectionStart
      ? el.value.slice(el.selectionStart, el.selectionEnd)
      : (window.getSelection?.().toString() || '');
    const sel = raw.replace(/\s+/g, ' ').trim();
    const w = sel.split(' ').length <= 6 ? sel : '';
    setForm({ w, def: '', ex: sentenceAround(sourceText, w), tag: 'reading' });
  };
  return { form, setForm, fromSelection };
};

/* ---------------- Okuyucu ---------------- */
const PdfReader = ({ bookId, onClose, data, update, toast, go }) => {
  const [meta, setMeta] = useState(null);
  const [doc, setDoc] = useState(null);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [pageInput, setPageInput] = useState('1');
  const [zoom, setZoom] = useState('fit');
  const [rendering, setRendering] = useState(false);
  const [panel, setPanel] = useState('text');
  const [curText, setCurText] = useState('');
  const [textLoading, setTextLoading] = useState(false);
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const taskRef = useRef(null);
  const scaleRef = useRef(1);
  const [wrapW, setWrapW] = useState(0);

  /* Belgeyi aç */
  useEffect(() => {
    let alive = true, opened = null;
    (async () => {
      try {
        const rec = await getBook(bookId);
        if (!rec) { setError('Kitap bulunamadı.'); return; }
        const d = await openPdf(rec.blob);
        opened = d;
        if (!alive) { d.destroy(); return; }
        const { blob, ...m } = rec;
        setMeta(m);
        setDoc(d);
        const start = Math.min(Math.max(1, rec.lastPage || 1), d.numPages);
        setPage(start); setPageInput(String(start));
      } catch (e) { if (alive) setError('PDF açılamadı: ' + (e?.message || e)); }
    })();
    return () => { alive = false; if (opened) opened.destroy(); };
  }, [bookId]);

  /* Kap genişliğini izle (sayfaya sığdır) */
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWrapW(Math.floor(e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [doc]);

  /* Sayfayı çiz */
  useEffect(() => {
    if (!doc || !canvasRef.current || !wrapW) return;
    let cancelled = false;
    (async () => {
      setRendering(true);
      try {
        const p = await doc.getPage(page);
        if (cancelled) return;
        const base = p.getViewport({ scale: 1 });
        const scale = zoom === 'fit' ? Math.max(0.3, (wrapW - 2) / base.width) : zoom;
        scaleRef.current = scale;
        const vp = p.getViewport({ scale });
        const ratio = window.devicePixelRatio || 1;
        const canvas = canvasRef.current;
        canvas.width = Math.floor(vp.width * ratio);
        canvas.height = Math.floor(vp.height * ratio);
        canvas.style.width = `${Math.floor(vp.width)}px`;
        canvas.style.height = `${Math.floor(vp.height)}px`;
        if (taskRef.current) { try { taskRef.current.cancel(); } catch (e) { } }
        const task = p.render({ canvasContext: canvas.getContext('2d'), viewport: vp, transform: ratio !== 1 ? [ratio, 0, 0, ratio, 0, 0] : null });
        taskRef.current = task;
        await task.promise;
      } catch (e) {
        if (e?.name !== 'RenderingCancelledException') setError('Sayfa çizilemedi: ' + (e?.message || e));
      } finally { if (!cancelled) setRendering(false); }
    })();
    return () => { cancelled = true; };
  }, [doc, page, zoom, wrapW]);

  /* Sayfa metni + son sayfayı kaydet */
  useEffect(() => {
    if (!doc) return;
    let alive = true;
    setTextLoading(true);
    pageText(doc, page).then(t => { if (alive) setCurText(tidyText(t)); }).catch(() => { if (alive) setCurText(''); }).finally(() => { if (alive) setTextLoading(false); });
    const t = setTimeout(() => { patchBook(bookId, { lastPage: page }).catch(() => { }); }, 600);
    return () => { alive = false; clearTimeout(t); };
  }, [doc, page, bookId]);

  const total = doc?.numPages || 0;
  const goTo = useCallback((n) => {
    if (!total) return;
    const v = Math.min(Math.max(1, n), total);
    setPage(v); setPageInput(String(v));
  }, [total]);

  /* Klavye: ← → sayfa çevirir (yazı alanındayken değil) */
  useEffect(() => {
    const onKey = (e) => {
      const tag = (e.target?.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.target?.isContentEditable) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(page + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(page - 1); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [page, goTo]);

  /* Yakınlaştırma: o anki gerçek ölçekten bir sonraki/önceki adıma geçer */
  const zoomBy = (dir) => {
    const steps = [0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3];
    const cur = scaleRef.current;
    const next = dir > 0 ? steps.find(v => v > cur + 0.01) : [...steps].reverse().find(v => v < cur - 0.01);
    setZoom(next || (dir > 0 ? 3 : 0.5));
  };

  if (error) return (
    <Card className="p-5"><Empty icon="AlertTriangle">{error}</Empty><div className="flex justify-center"><Btn onClick={onClose}><Ic n="ChevronLeft" />Kitaplığa dön</Btn></div></Card>
  );
  if (!doc || !meta) return <Card className="p-8 flex items-center justify-center gap-2 text-mute"><Ic n="Loader2" className="animate-spin" />PDF açılıyor…</Card>;

  return (
    <div className="space-y-3">
      {/* Araç çubuğu */}
      <Card className="p-2 sm:p-3 sticky top-[64px] z-20">
        <div className="flex flex-wrap items-center gap-2">
          <Btn onClick={onClose} aria-label="Kitaplığa dön"><Ic n="ChevronLeft" /><span className="hidden sm:inline">Kitaplık</span></Btn>
          <div className="min-w-0 flex-1 font-semibold truncate" title={meta.name}>{meta.name}</div>
          <div className="flex items-center gap-1">
            <Btn onClick={() => goTo(page - 1)} disabled={page <= 1} aria-label="Önceki sayfa"><Ic n="ChevronLeft" /></Btn>
            <form onSubmit={e => { e.preventDefault(); goTo(parseInt(pageInput, 10) || page); }} className="flex items-center gap-1">
              <input aria-label="Sayfa numarası" value={pageInput} onChange={e => setPageInput(e.target.value.replace(/\D/g, ''))} onBlur={() => goTo(parseInt(pageInput, 10) || page)}
                className="w-14 min-h-[44px] text-center rounded-lg border border-line bg-card" inputMode="numeric" />
              <span className="text-mute whitespace-nowrap">/ {total}</span>
            </form>
            <Btn onClick={() => goTo(page + 1)} disabled={page >= total} aria-label="Sonraki sayfa"><Ic n="ChevronRight" /></Btn>
          </div>
          <div className="flex items-center gap-1">
            <Btn onClick={() => zoomBy(-1)} aria-label="Uzaklaştır"><Ic n="ZoomOut" /></Btn>
            <Btn onClick={() => setZoom('fit')} aria-pressed={zoom === 'fit'} className={zoom === 'fit' ? '!bg-soft' : ''}><Ic n="Maximize" /><span className="hidden md:inline">Sığdır</span></Btn>
            <Btn onClick={() => zoomBy(1)} aria-label="Yakınlaştır"><Ic n="ZoomIn" /></Btn>
            {zoom !== 'fit' && <span className="text-[13px] text-mute w-11 text-right">%{Math.round(zoom * 100)}</span>}
          </div>
        </div>
      </Card>

      <div className="grid xl:grid-cols-[minmax(0,1fr)_minmax(360px,420px)] gap-3 items-start">
        {/* Sayfa */}
        <Card className="p-2 sm:p-3">
          <div ref={wrapRef} className="relative overflow-auto max-h-[calc(100vh-170px)] bg-soft rounded-lg">
            <canvas ref={canvasRef} className="block mx-auto bg-white shadow" aria-label={`Sayfa ${page}`} />
            {rendering && <div className="absolute top-2 right-2 bg-card rounded-full p-1.5 shadow"><Ic n="Loader2" size={16} className="animate-spin text-mute" /></div>}
          </div>
          <p className="text-[13px] text-mute mt-2">← → tuşlarıyla sayfa çevirebilirsin. Kaldığın sayfa otomatik hatırlanır.</p>
        </Card>

        {/* Yan panel */}
        <Card className="p-3 sm:p-4 xl:sticky xl:top-[140px]">
          <div className="flex gap-1 mb-3 bg-soft rounded-lg p-1" role="tablist">
            {[['text', 'Sayfa metni', 'FileText'], ['extract', 'Metin çıkar & kullan', 'Scissors']].map(([id, name, icon]) => (
              <button key={id} role="tab" aria-selected={panel === id} onClick={() => setPanel(id)}
                className={`flex-1 flex items-center justify-center gap-1.5 min-h-[40px] rounded-md font-semibold text-[14px] ${panel === id ? 'bg-card shadow text-ink' : 'text-mute hover:text-ink'}`}>
                <Ic n={icon} size={16} />{name}
              </button>
            ))}
          </div>
          {panel === 'text'
            ? <PageTextPanel text={curText} loading={textLoading} page={page} meta={meta} data={data} update={update} toast={toast} onExtract={() => setPanel('extract')} />
            : <ExtractPanel doc={doc} meta={meta} page={page} data={data} update={update} toast={toast} go={go} />}
        </Card>
      </div>
    </div>
  );
};

/* ---------------- Sayfa metni paneli ---------------- */
const PageTextPanel = ({ text, loading, page, meta, data, update, toast, onExtract }) => {
  const { form, setForm, fromSelection } = useSelectionVocab(text);
  useEffect(() => { setForm(null); }, [page]);
  if (loading) return <div className="flex items-center gap-2 text-mute py-6 justify-center"><Ic n="Loader2" className="animate-spin" />Metin okunuyor…</div>;
  if (!text) return (
    <div className="text-[15px] text-mute space-y-2 py-2">
      <p>Bu sayfada seçilebilir metin bulunamadı.</p>
      <p>Sayfa resim olarak taranmış olabilir; bu durumda metin çıkarılamaz. Sayfayı okuyabilir, kelimeleri elle ekleyebilirsin.</p>
      <Btn onClick={() => setForm({ w: '', def: '', ex: '', tag: 'reading' })}><Ic n="Plus" />Elle kelime ekle</Btn>
      {form && <VocabForm initial={form} bookName={meta.name} data={data} update={update} toast={toast} onDone={() => setForm(null)} />}
    </div>
  );
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <Btn kind="ink" onMouseDown={e => e.preventDefault()} onClick={fromSelection}><Ic n="BookMarked" />Seçimi deftere ekle</Btn>
        <Btn onClick={async () => toast((await copyText(text)) ? 'Sayfa metni kopyalandı' : 'Kopyalanamadı')}><Ic n="Copy" />Kopyala</Btn>
        <Btn onClick={onExtract}><Ic n="Scissors" />Aralık çıkar</Btn>
      </div>
      <p className="text-[13px] text-mute">Bir kelimeyi veya ifadeyi fareyle seç, sonra “Seçimi deftere ekle”ye bas; geçtiği cümle örnek olarak eklenir.</p>
      {form && <VocabForm initial={form} bookName={meta.name} data={data} update={update} toast={toast} onDone={() => setForm(null)} />}
      <div className="serif text-[16px] leading-relaxed whitespace-pre-wrap max-h-[52vh] overflow-auto border border-line rounded-lg p-3 select-text">{text}</div>
      <div className="text-[13px] text-mute">Sayfa {page} · {wordCount(text)} kelime</div>
    </div>
  );
};

/* ---------------- Metin çıkarma ve dönüştürme paneli ---------------- */
const ExtractPanel = ({ doc, meta, page, data, update, toast, go }) => {
  const total = doc.numPages;
  const [from, setFrom] = useState(String(page));
  const [to, setTo] = useState(String(page));
  const [busy, setBusy] = useState(null);
  const [text, setText] = useState('');
  const [range, setRange] = useState(null);
  const [mode, setMode] = useState('note');
  const [title, setTitle] = useState('');
  const [section, setSection] = useState('reading');
  const [json, setJson] = useState('');
  const [parsed, setParsed] = useState(null);
  const [addedId, setAddedId] = useState('');
  const { form, setForm, fromSelection } = useSelectionVocab(text);

  const f = Math.min(Math.max(1, parseInt(from, 10) || 1), total);
  const t = Math.min(Math.max(f, parseInt(to, 10) || f), total);
  const tooLong = t - f + 1 > MAX_RANGE;

  const extract = async () => {
    if (tooLong) return;
    setBusy({ done: 0, total: t - f + 1 });
    try {
      const out = await rangeText(doc, f, t, (done, all) => setBusy({ done, total: all }));
      setText(out);
      setRange([f, t]);
      setTitle(`${meta.name} · s. ${f}${t > f ? '–' + t : ''}`);
      setAddedId(''); setParsed(null); setJson('');
      if (!out) toast('Bu sayfalarda seçilebilir metin yok (taranmış olabilir)');
    } catch (e) { toast('Metin çıkarılamadı: ' + (e?.message || e)); }
    setBusy(null);
  };

  const source = range ? { book: meta.name, bookId: meta.id, pages: range } : null;

  const saveNote = () => {
    if (!text.trim()) return;
    const id = `pdf-note-${uid()}`;
    update(d => mergeItems(d, [{ type: 'study_note', id, title: title.trim() || meta.name, section, content: text.trim(), source }]));
    toast('Not kaydedildi');
    setAddedId(id);
  };

  const prompt = readingPromptFor({ text: text.trim(), title: title.trim() || meta.name, schema: SCHEMA_DOC });
  const checkJson = () => {
    const r = parseItems(json);
    if (r.items) r.items = r.items.map(x => ({ ...x, errors: [...x.errors, ...(x.o?.type && x.o.type !== 'reading' ? ['Burada yalnızca "reading" öğesi eklenir'] : [])] }));
    setParsed(r);
  };
  const addReading = () => {
    const ok = (parsed?.items || []).filter(x => !x.errors.length).map(x => ({ ...x.o, source }));
    if (!ok.length) return;
    update(d => mergeItems(d, ok));
    toast(`${ok.length} reading testi eklendi`);
    setAddedId(ok[0].id);
  };

  const words = wordCount(text);
  const sectionTarget = { reading: ['reading', null, 'Reading Lab → Strateji notları'], writing: ['writing', 'notes', 'Writing → Notlar'], grammar: ['writing', 'notes', 'Writing → Notlar'] };

  return (
    <div className="space-y-3">
      <div>
        <div className="font-semibold mb-1">Sayfa aralığı</div>
        <div className="flex flex-wrap items-center gap-2">
          <input aria-label="Başlangıç sayfası" value={from} onChange={e => setFrom(e.target.value.replace(/\D/g, ''))} inputMode="numeric" className="w-16 min-h-[44px] text-center rounded-lg border border-line bg-card" />
          <span className="text-mute">–</span>
          <input aria-label="Bitiş sayfası" value={to} onChange={e => setTo(e.target.value.replace(/\D/g, ''))} inputMode="numeric" className="w-16 min-h-[44px] text-center rounded-lg border border-line bg-card" />
          <span className="text-mute text-[14px]">/ {total}</span>
          <Btn kind="ink" onClick={extract} disabled={!!busy || tooLong}>{busy ? <><Ic n="Loader2" className="animate-spin" />{busy.done}/{busy.total}</> : <><Ic n="Scissors" />Metni çıkar</>}</Btn>
        </div>
        {tooLong && <p className="text-[14px] text-bad mt-1">Tek seferde en fazla {MAX_RANGE} sayfa çıkarılabilir.</p>}
      </div>

      {range && (
        <>
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor="pdf-extract" className="font-semibold">Çıkarılan metin</label>
              <span className="text-[13px] text-mute">{words} kelime · düzenleyebilirsin</span>
            </div>
            <textarea id="pdf-extract" rows={9} value={text} onChange={e => setText(e.target.value)} className="w-full p-3 rounded-lg border border-line bg-card serif text-[15px] leading-relaxed" />
            <p className="text-[13px] text-mute">Sayfa numaraları, üst bilgiler gibi gereksiz satırları silebilirsin.</p>
          </div>

          <div className="flex gap-1 bg-soft rounded-lg p-1" role="tablist" aria-label="Metni nasıl kullanmak istiyorsun?">
            {[['note', 'Not', 'FileText'], ['reading', 'Reading testi', 'BookOpen'], ['vocab', 'Kelime', 'BookMarked']].map(([id, name, icon]) => (
              <button key={id} role="tab" aria-selected={mode === id} onClick={() => { setMode(id); setAddedId(''); }}
                className={`flex-1 flex items-center justify-center gap-1.5 min-h-[40px] rounded-md font-semibold text-[14px] ${mode === id ? 'bg-card shadow text-ink' : 'text-mute hover:text-ink'}`}>
                <Ic n={icon} size={16} />{name}
              </button>
            ))}
          </div>

          {mode === 'note' && (
            <div className="space-y-2">
              <label className="block"><span className="text-[13px] text-mute">Başlık</span><Input value={title} onChange={e => setTitle(e.target.value)} /></label>
              <div className="flex flex-wrap items-center gap-2">
                <Select aria-label="Bölüm" value={section} onChange={e => setSection(e.target.value)}>{SECTIONS.map(([v, n]) => <option key={v} value={v}>{n} notu</option>)}</Select>
                <Btn kind="primary" onClick={saveNote} disabled={!text.trim()}><Ic n="Plus" />Not olarak kaydet</Btn>
              </div>
              {addedId && (
                <div className="bg-oksoft rounded-lg p-3 text-[15px] flex flex-wrap items-center gap-2">
                  <Ic n="CheckCircle2" className="text-ok" />Kaydedildi: {sectionTarget[section][2]}
                  <Btn onClick={() => go(sectionTarget[section][0], sectionTarget[section][1])}>Notlara git<Ic n="ArrowRight" /></Btn>
                </div>
              )}
            </div>
          )}

          {mode === 'reading' && (
            <div className="space-y-3">
              <ol className="space-y-3 text-[15px]">
                <li>
                  <div className="font-semibold">1. İstemi kopyala</div>
                  <p className="text-mute text-[14px] mb-1">İstem, çıkardığın metni ve test şemasını içerir. Herhangi bir yapay zekâ sohbetine yapıştır.</p>
                  <Btn kind="primary" disabled={words < 120} onClick={async () => toast((await copyText(prompt)) ? 'İstem kopyalandı' : 'Kopyalanamadı')}><Ic n="Copy" />Test istemini kopyala</Btn>
                  {words < 120 && <p className="text-[13px] text-mute mt-1">Test için en az 120 kelimelik metin gerekir; aralığı genişlet.</p>}
                </li>
                <li>
                  <div className="font-semibold">2. Gelen JSON'u yapıştır</div>
                  <textarea aria-label="Yapay zekâdan gelen JSON" rows={5} value={json} onChange={e => { setJson(e.target.value); setParsed(null); }} spellCheck={false}
                    className="w-full p-2 rounded-lg border border-line bg-card font-mono text-[13px]" placeholder='{ "type": "reading", ... }' />
                  <div className="flex flex-wrap gap-2 mt-1">
                    <Btn onClick={checkJson} disabled={!json.trim()}><Ic n="ShieldCheck" />Doğrula</Btn>
                    <Btn kind="primary" onClick={addReading} disabled={!parsed?.items?.some(x => !x.errors.length)}><Ic n="Plus" />Reading Lab'e ekle</Btn>
                  </div>
                </li>
              </ol>
              {parsed?.parseError && <div className="bg-accentsoft rounded-lg p-3 text-[14px]">{parsed.parseError}</div>}
              {parsed?.items?.map((x, i) => (
                <div key={i} className={`rounded-lg p-3 text-[14px] ${x.errors.length ? 'bg-accentsoft' : 'bg-oksoft'}`}>
                  <div className="font-semibold flex items-center gap-2"><Ic n={x.errors.length ? 'AlertTriangle' : 'CheckCircle2'} size={16} className={x.errors.length ? 'text-bad' : 'text-ok'} />{String(x.o?.title || `Öğe ${i + 1}`)}{!x.errors.length && <span className="font-normal text-mute">· {x.o.questions.length} soru</span>}</div>
                  {x.errors.length > 0 && <ul className="list-disc pl-6 mt-1">{x.errors.map((er, j) => <li key={j}>{er}</li>)}</ul>}
                </div>
              ))}
              {addedId && (
                <div className="bg-oksoft rounded-lg p-3 text-[15px] flex flex-wrap items-center gap-2">
                  <Ic n="CheckCircle2" className="text-ok" />Test Reading Lab'e eklendi.
                  <Btn kind="ink" onClick={() => go('reading', addedId)}><Ic n="Play" />Şimdi çöz</Btn>
                </div>
              )}
            </div>
          )}

          {mode === 'vocab' && (
            <div className="space-y-2">
              <p className="text-[14px] text-mute">Yukarıdaki metinde bir kelimeyi seç ve aşağıdaki düğmeye bas; geçtiği cümle örnek olarak gelir.</p>
              <Btn kind="ink" onMouseDown={e => e.preventDefault()} onClick={fromSelection}><Ic n="BookMarked" />Seçimi deftere ekle</Btn>
              {form && <VocabForm initial={form} bookName={meta.name} data={data} update={update} toast={toast} onDone={() => setForm(null)} />}
              <div className="text-[13px] text-mute">Bu kitaptan eklenen kelimeler: {data.vocab.filter(v => v.source === meta.name).length}</div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

/* ---------------- Kitaplık ---------------- */
export const PdfLibrary = ({ data, update, toast, go }) => {
  const [books, setBooks] = useState(null);
  const [openId, setOpenId] = useState(null);
  const [uploading, setUploading] = useState(null);
  const [info, setInfo] = useState(null);
  const [confirmDel, setConfirmDel] = useState(null);
  const [drag, setDrag] = useState(false);
  const [dbError, setDbError] = useState('');

  const refresh = useCallback(async () => {
    try { setBooks(await listBooks()); setInfo(await storageInfo()); }
    catch (e) { setDbError('Tarayıcı depolamasına erişilemedi: ' + (e?.message || e) + '. Gizli pencerede veya depolama kapalıysa PDF kitaplığı çalışmaz.'); setBooks([]); }
  }, []);
  useEffect(() => { refresh(); }, [refresh]);

  const addFiles = async (fileList) => {
    const files = [...fileList].filter(Boolean);
    if (!files.length) return;
    let added = 0;
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      setUploading({ name: file.name, i: i + 1, n: files.length });
      if (!/\.pdf$/i.test(file.name) && file.type !== 'application/pdf') { toast(`${file.name}: PDF değil, atlandı`); continue; }
      try {
        const doc = await openPdf(file);
        const hasText = await detectText(doc);
        const pages = doc.numPages;
        await doc.destroy();
        await putBook({ id: uid(), name: file.name.replace(/\.pdf$/i, ''), size: file.size, pages, hasText, added: Date.now(), lastPage: 1, blob: file });
        added++;
      } catch (e) {
        const msg = e?.name === 'PasswordException' ? 'parola korumalı PDF açılamıyor' : e?.name === 'QuotaExceededError' ? 'tarayıcı depolama alanı doldu' : (e?.message || 'okunamadı');
        toast(`${file.name}: ${msg}`);
      }
    }
    setUploading(null);
    if (added) { toast(`${added} PDF kitaplığa eklendi`); requestPersist(); }
    refresh();
  };

  const remove = async (b) => {
    await deleteBook(b.id);
    setConfirmDel(null);
    toast(`“${b.name}” silindi`);
    refresh();
  };

  if (openId) return <PdfReader bookId={openId} onClose={() => { setOpenId(null); refresh(); }} data={data} update={update} toast={toast} go={go} />;

  const fromPdf = data.custom.filter(c => c.source?.bookId);

  return (
    <div className="space-y-5">
      {dbError && <Card className="p-4 bg-accentsoft">{dbError}</Card>}

      <label
        onDragOver={e => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={e => { e.preventDefault(); setDrag(false); addFiles(e.dataTransfer.files); }}
        className={`block rounded-xl border-2 border-dashed p-6 sm:p-8 text-center cursor-pointer transition-colors ${drag ? 'border-accent bg-accentsoft' : 'border-line bg-card hover:bg-soft'}`}>
        <input type="file" accept="application/pdf,.pdf" multiple className="sr-only" onChange={e => { addFiles(e.target.files); e.target.value = ''; }} />
        {uploading
          ? <div className="flex items-center justify-center gap-2 font-semibold"><Ic n="Loader2" className="animate-spin" />{uploading.name} okunuyor ({uploading.i}/{uploading.n})…</div>
          : <>
            <Ic n="UploadCloud" size={36} className="mx-auto text-accent" />
            <div className="font-display font-extrabold text-[22px] mt-2">PDF kitap yükle</div>
            <div className="text-mute">Dosyayı buraya sürükle veya tıklayıp seç (birden fazla seçebilirsin)</div>
          </>}
      </label>

      <Card className="p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h3 className="font-display font-extrabold text-[22px] flex items-center gap-2"><Ic n="Library" className="text-accent" />Kitaplığım {books ? `(${books.length})` : ''}</h3>
          {info && (
            <div className="flex items-center gap-2 text-[14px] text-mute">
              <Ic n="HardDrive" size={16} />Kullanılan {fmtBytes(info.usage)}{info.quota ? ` / ${fmtBytes(info.quota)}` : ''}
              {info.persisted ? <Pill tone="ok">kalıcı</Pill> : <button className="underline hover:text-ink" onClick={async () => { const ok = await requestPersist(); toast(ok ? 'Depolama kalıcı yapıldı' : 'Tarayıcı kalıcı depolamayı onaylamadı'); refresh(); }}>kalıcı yap</button>}
            </div>
          )}
        </div>
        {books === null
          ? <div className="flex items-center gap-2 text-mute py-4"><Ic n="Loader2" className="animate-spin" />Yükleniyor…</div>
          : books.length ? (
            <ul className="grid md:grid-cols-2 gap-3">
              {books.map(b => (
                <li key={b.id} className="border border-line rounded-lg p-3 flex gap-3">
                  <div className="w-11 h-14 shrink-0 rounded bg-accentsoft text-accent flex items-center justify-center font-bold text-[12px]">PDF</div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold leading-snug [overflow-wrap:anywhere]">{b.name}</div>
                    <div className="text-[13px] text-mute mt-0.5">{b.pages} sayfa · {fmtBytes(b.size)} · {new Date(b.added).toLocaleDateString('tr-TR')}</div>
                    <div className="flex flex-wrap items-center gap-1.5 mt-1">
                      {b.lastPage > 1 && <Pill tone="hl">Kaldığın yer: s. {b.lastPage}</Pill>}
                      {!b.hasText && <Pill tone="accent">Taranmış · metin çıkmaz</Pill>}
                    </div>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <Btn kind="ink" onClick={() => setOpenId(b.id)}><Ic n="BookOpen" />{b.lastPage > 1 ? 'Devam et' : 'Aç'}</Btn>
                      {confirmDel === b.id
                        ? <><Btn kind="primary" onClick={() => remove(b)}>Evet, sil</Btn><Btn onClick={() => setConfirmDel(null)}>Vazgeç</Btn></>
                        : <Btn onClick={() => setConfirmDel(b.id)} aria-label={`${b.name} kitabını sil`}><Ic n="Trash2" /></Btn>}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : <Empty icon="Library">Henüz PDF yok. Yukarıdan bir kitap yükle.</Empty>}
      </Card>

      {fromPdf.length > 0 && (
        <Card className="p-4 sm:p-5">
          <h3 className="font-display font-extrabold text-[22px] mb-2">PDF'lerden oluşturulan içerik ({fromPdf.length})</h3>
          <ul className="divide-y divide-line">
            {fromPdf.map(c => (
              <li key={c.id} className="flex items-center gap-3 py-2.5">
                <Ic n={c.type === 'reading' ? 'BookOpen' : 'FileText'} className="text-mute shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold truncate">{c.title}</div>
                  <div className="text-[13px] text-mute">{c.type === 'reading' ? `Reading testi · ${c.questions.length} soru` : 'Not'} · {c.source.book}, s. {c.source.pages[0]}{c.source.pages[1] > c.source.pages[0] ? '–' + c.source.pages[1] : ''}</div>
                </div>
                {c.type === 'reading' && <Btn onClick={() => go('reading', c.id)}><Ic n="Play" />Çöz</Btn>}
              </li>
            ))}
          </ul>
        </Card>
      )}

      <Card className="p-4 sm:p-5 bg-soft">
        <h3 className="font-semibold flex items-center gap-2 mb-1"><Ic n="Info" size={17} />Nasıl çalışır?</h3>
        <ul className="list-disc pl-5 space-y-1 text-[15px]">
          <li>PDF'ler yalnızca bu tarayıcıda (IndexedDB) saklanır, hiçbir sunucuya gönderilmez. Başka biri aynı siteyi açsa da senin kitaplarını göremez.</li>
          <li>“JSON Yedekle” dosyası PDF'lerin kendisini içermez; PDF'lerden oluşturduğun notlar, testler ve kelimeler ise yedeğe dahildir. Başka cihazda PDF'i yeniden yüklemen gerekir.</li>
          <li>Metin çıkarma yalnızca metni seçilebilen PDF'lerde çalışır. Taranmış (fotoğraf) sayfalar okunur ama metinleri çıkarılamaz.</li>
          <li>Tarayıcı verilerini temizlemek kitaplığı da siler. “Kalıcı yap” tarayıcının alanı otomatik boşaltırken kitaplarını silmemesini ister.</li>
        </ul>
      </Card>
    </div>
  );
};
