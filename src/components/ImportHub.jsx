/* ImportHub.jsx — IELTS Hazırlık Masası */
import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { BUILTIN_READING, SCHEMA_DOC, SCHEMA_EXAMPLE, LLM_PROMPT } from '../data/practice.js';
import { GRADED_READING } from '../data/reading-graded.js';
import { todayStr, uid, Ic, Btn, Card, H2, Pill, Empty, copyText } from '../lib/core.jsx';
import { TAGS } from './VocabBook.jsx';
import { SubTabs } from './StudyNotes.jsx';
import { PdfLibrary } from './PdfLibrary.jsx';

/* =========================================================
   KAYNAK / TEST EKLE (JSON içe aktarma)
   ========================================================= */
export const VALID_TYPES = ['reading', 'vocabulary', 'study_note'];
export const Q_TYPES = ['tfng', 'ynng', 'mcq', 'gap', 'match'];

export const validateItem = (o) => {
  const e = [];
  if (!o || typeof o !== 'object' || Array.isArray(o)) return ['Öğe bir JSON nesnesi olmalı'];
  if (!VALID_TYPES.includes(o.type)) e.push(`"type" şunlardan biri olmalı: ${VALID_TYPES.join(', ')}`);
  if (!o.id || typeof o.id !== 'string') e.push('"id" (metin) zorunlu');
  if (!o.title || typeof o.title !== 'string') e.push('"title" (metin) zorunlu');
  if (o.type === 'reading') {
    if ((!o.content || typeof o.content !== 'string')) e.push('reading için "content" (pasaj metni) zorunlu');
    if (!Array.isArray(o.questions) || !o.questions.length) e.push('"questions" boş olmayan bir dizi olmalı');
    else o.questions.forEach((q, i) => {
      if (!q.id) e.push(`Soru ${i + 1}: "id" eksik`);
      if (!Q_TYPES.includes(q.type)) e.push(`Soru ${i + 1}: "type" şunlardan biri olmalı: ${Q_TYPES.join(', ')}`);
      if (!q.prompt) e.push(`Soru ${i + 1}: "prompt" eksik`);
      if ((q.type === 'mcq' || q.type === 'match') && !Array.isArray(q.options)) e.push(`Soru ${i + 1}: ${q.type} için "options" dizisi gerekli`);
      if (!o.answerKey || o.answerKey[q.id] == null) e.push(`Soru ${i + 1}: "answerKey.${q.id}" eksik`);
    });
  }
  if (o.type === 'vocabulary') {
    if (!Array.isArray(o.items) || !o.items.length) e.push('vocabulary için "items" dizisi zorunlu');
    else o.items.forEach((it, i) => { if (!it.w) e.push(`Kelime ${i + 1}: "w" eksik`); });
  }
  if (o.type === 'study_note' && (!o.content || typeof o.content !== 'string')) e.push('study_note için "content" zorunlu');
  return e;
};

/* Doğrulanmış öğeleri uygulama verisine ekler (aynı id varsa günceller).
   JSON sekmesi ve PDF kitaplığı ortak kullanır. */
export const mergeItems = (d, ok) => {
  let custom = d.custom.filter(c => !ok.some(o => o.id === c.id));
  let vocab = d.vocab;
  ok.forEach(o => {
    if (o.type === 'vocabulary') {
      vocab = vocab.filter(v => v.setId !== o.id);
      const fresh = o.items.filter(it => !vocab.some(v => v.w.toLowerCase() === String(it.w).toLowerCase()))
        .map(it => ({ id: uid(), w: String(it.w), def: String(it.def || ''), ex: String(it.ex || ''), tag: TAGS.includes(it.tag) ? it.tag : 'general', st: 'new', added: todayStr(), setId: o.id }));
      vocab = [...fresh, ...vocab];
      custom.push({ type: 'vocabulary', id: o.id, title: o.title, count: o.items.length, added: todayStr() });
    } else custom.push({ ...o, added: todayStr() });
  });
  return { ...d, custom, vocab };
};

export const BUILTIN_IDS = new Set([...BUILTIN_READING, ...GRADED_READING].map(x => x.id));

/* JSON metnini çözümler ve her öğeyi doğrular */
export const parseItems = (raw) => {
  try {
    const cleaned = String(raw).trim().replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '');
    const j = JSON.parse(cleaned);
    const arr = Array.isArray(j) ? j : [j];
    return { items: arr.map(o => ({ o, errors: [...validateItem(o), ...(o && BUILTIN_IDS.has(o.id) ? ['Bu "id" hazır içerikte kullanılıyor; farklı bir id seç'] : [])] })) };
  } catch (err) { return { parseError: 'Geçersiz JSON: ' + err.message }; }
};

const JsonImport = ({ data, update, toast }) => {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const parse = parseItems;
  const validate = () => setResult(parse(text));
  const onFile = (e) => { const f = e.target.files?.[0]; if (!f) return; f.text().then(t => { setText(t); setResult(parse(t)); }); e.target.value = ''; };
  const importValid = () => {
    if (!result?.items) return;
    const ok = result.items.filter(x => !x.errors.length).map(x => x.o);
    if (!ok.length) { toast('Eklenecek geçerli öğe yok'); return; }
    update(d => mergeItems(d, ok));
    toast(`${ok.length} öğe eklendi`); setText(''); setResult(null);
  };
  const remove = (c) => update(d => ({ ...d, custom: d.custom.filter(x => x.id !== c.id), vocab: c.type === 'vocabulary' ? d.vocab.filter(v => v.setId !== c.id) : d.vocab }));
  const fullPrompt = LLM_PROMPT.replace('{SCHEMA}', SCHEMA_DOC);
  const typeInfo = { reading: ['BookOpen', 'Reading Lab → Pasaj çöz'], vocabulary: ['BookMarked', 'Kelime Defteri'], study_note: ['FileText', 'Reading Lab / Writing → Strateji notları'] };

  return (
    <div className="space-y-5">
      <div className="grid xl:grid-cols-2 gap-5 items-start">
        <Card className="p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <h3 className="font-display font-extrabold text-[22px]">JSON yapıştır</h3>
            <div className="flex gap-2">
              <label className="inline-flex items-center gap-2 min-h-[44px] px-3 rounded-lg border border-line bg-card font-semibold cursor-pointer hover:bg-soft text-[15px]"><Ic n="FileUp" size={17} />.json dosyası<input type="file" accept=".json,application/json" className="sr-only" onChange={onFile} /></label>
              <Btn onClick={() => { setText(SCHEMA_EXAMPLE); setResult(parse(SCHEMA_EXAMPLE)); }}>Örneği yükle</Btn>
            </div>
          </div>
          <textarea id="importjson" aria-label="İçe aktarılacak JSON" rows={14} value={text} onChange={e => { setText(e.target.value); setResult(null); }} spellCheck={false}
            className="w-full p-3 rounded-lg border border-line bg-card font-mono text-[14px] leading-relaxed" placeholder='{ "type": "reading", "id": "...", ... }  veya  [ {...}, {...} ]' />
          <div className="flex flex-wrap gap-2 mt-3">
            <Btn kind="ink" onClick={validate} disabled={!text.trim()}><Ic n="ShieldCheck" />Doğrula</Btn>
            <Btn kind="primary" onClick={importValid} disabled={!result?.items?.some(x => !x.errors.length)}><Ic n="Plus" />Geçerli öğeleri ekle</Btn>
          </div>
          {result?.parseError && <div className="mt-3 bg-accentsoft rounded-lg p-3 text-[15px]">{result.parseError}</div>}
          {result?.items && (
            <ul className="mt-3 space-y-2">
              {result.items.map((x, i) => (
                <li key={i} className={`rounded-lg p-3 text-[15px] ${x.errors.length ? 'bg-accentsoft' : 'bg-oksoft'}`}>
                  <div className="flex items-center gap-2 font-semibold"><Ic n={x.errors.length ? 'AlertTriangle' : 'CheckCircle2'} size={17} className={x.errors.length ? 'text-bad' : 'text-ok'} />
                    {String(x.o?.title || x.o?.id || `Öğe ${i + 1}`)} <span className="text-mute font-normal">· {String(x.o?.type || '?')}</span>
                    {!x.errors.length && data.custom.some(c => c.id === x.o.id) && <Pill tone="hl">güncellenecek</Pill>}</div>
                  {x.errors.length > 0 && <ul className="list-disc pl-6 mt-1 text-[14px]">{x.errors.map((er, j) => <li key={j}>{er}</li>)}</ul>}
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card className="p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 mb-2"><h3 className="font-display font-extrabold text-[22px]">Standart JSON şeması</h3>
            <Btn onClick={async () => toast((await copyText(SCHEMA_DOC)) ? 'Şema kopyalandı' : 'Kopyalanamadı')}><Ic n="Copy" />Kopyala</Btn></div>
          <pre className="scroll bg-soft rounded-lg p-3 text-[13px] leading-relaxed font-mono">{SCHEMA_DOC}</pre>
          <div className="scroll mt-3">
            <table className="w-full text-[14px] min-w-[460px]"><thead><tr className="text-left text-mute"><th className="py-1">Soru tipi</th><th>Cevap biçimi</th></tr></thead>
              <tbody>
                {[['tfng', 'TRUE · FALSE · NOT GIVEN'], ['ynng', 'YES · NO · NOT GIVEN'], ['mcq', 'Seçenek harfi: A, B, C, D (options sırasına göre)'], ['gap', 'Metin; alternatifler "|" ile: "14|fourteenth"'], ['match', 'options dizisindeki değerin kendisi (ör. "D")']].map(r => <tr key={r[0]} className="border-t border-line"><td className="py-1.5 font-mono font-semibold">{r[0]}</td><td>{r[1]}</td></tr>)}
              </tbody></table>
          </div>
        </Card>
      </div>

      <Card className="p-4 sm:p-5">
        <h3 className="font-display font-extrabold text-[22px] mb-2">Eklenen içerikler ({data.custom.length})</h3>
        {data.custom.length ? (
          <ul className="divide-y divide-line">
            {data.custom.map(c => (
              <li key={c.id} className="flex items-center gap-3 py-2.5">
                <Ic n={typeInfo[c.type]?.[0] || 'File'} className="text-mute shrink-0" />
                <div className="flex-1 min-w-0"><div className="font-semibold truncate">{c.title}</div>
                  <div className="text-[13px] text-mute">{typeInfo[c.type]?.[1]} · {c.type === 'vocabulary' ? `${c.count} kelime` : c.questions ? `${c.questions.length} soru` : 'not'}{c.source?.book ? ` · PDF: ${c.source.book}` : ''} · {c.id}</div></div>
                <button aria-label="İçeriği sil" onClick={() => remove(c)} className="p-2 text-mute hover:text-bad"><Ic n="Trash2" size={17} /></button>
              </li>
            ))}
          </ul>
        ) : <Empty icon="FileJson">Henüz içe aktarılmış içerik yok. “Örneği yükle” ile şemayı deneyebilirsin.</Empty>}
      </Card>

      <Card className="p-4 sm:p-5 border-2 border-ink">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <h3 className="font-display font-extrabold text-[22px] flex items-center gap-2"><Ic n="Sparkles" className="text-accent" />LLM’den bu şemada içerik iste</h3>
          <Btn kind="primary" onClick={async () => toast((await copyText(fullPrompt)) ? 'Prompt kopyalandı — son satırdaki isteği düzenle' : 'Kopyalanamadı')}><Ic n="Copy" />Promptu kopyala</Btn>
        </div>
        <p className="text-mute text-[15px] mb-2">Bu promptu herhangi bir yapay zekâ sohbetine yapıştır, son satırdaki isteği düzenle; dönen JSON’u yukarıdaki kutuya yapıştır.</p>
        <pre className="scroll bg-soft rounded-lg p-3 text-[13px] leading-relaxed font-mono max-h-[360px] whitespace-pre-wrap">{fullPrompt}</pre>
      </Card>
    </div>
  );
};

/* ---------------- Sayfa: JSON ve PDF sekmeleri ---------------- */
const IMPORT_TABS = [
  { id: 'json', name: 'JSON ekle', icon: 'FileJson' },
  { id: 'pdf', name: 'PDF kitaplığım', icon: 'Library' }
];

export const ImportHub = ({ data, update, toast, go, isub = 'json' }) => (
  <div className="space-y-5">
    <div>
      <H2>Kaynak Ekle</H2>
      <p className="text-mute">JSON ile hazır test, kelime ve not ekle ya da kendi PDF kitaplarını yükleyip içinden metin, test ve kelime çıkar. Her şey yalnızca bu tarayıcıda saklanır.</p>
    </div>
    <SubTabs tabs={IMPORT_TABS} value={isub} onChange={(id) => go('import', id)} />
    {isub === 'pdf' ? <PdfLibrary data={data} update={update} toast={toast} go={go} /> : <JsonImport data={data} update={update} toast={toast} />}
  </div>
);
