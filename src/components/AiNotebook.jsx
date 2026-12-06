/* AiNotebook.jsx — AI geri bildirimindeki hataları Hata Defteri'ne, kelime önerilerini Kelime Defteri'ne ekler.
   Writing (AiFeedback) ve Speaking (SpeakingLab) sonuç ekranları kullanır.
   · Hata → mistakes[] öğesi, kind 'sentence': cümle içinde saklanır (original, corrected, explanation, src).
     Tekrarda hatalı cümle gösterilir; kullanıcı düzeltir, doğru hâliyle karşılaştırıp kendini değerlendirir.
   · Kelime önerisi (from → to) → vocab[] kartı: w = önerilen ifade, def = neyin yerine kullanılacağı. */
import React from 'react';
import { todayStr, uid, Ic } from '../lib/core.jsx';
import { normalizeCard, addMistake, mistakeKey } from '../lib/srs.js';

/* Kısa, kararlı kimlik: aynı cümle iki kez eklenmesin */
const hash = (s) => { let h = 5381; for (const ch of String(s)) h = ((h << 5) + h + ch.charCodeAt(0)) >>> 0; return h.toString(36); };
const clean = (s) => String(s || '').trim().replace(/\s+/g, ' ');
export const sentenceId = (e) => hash(clean(e.original).toLowerCase() + '|' + clean(e.corrected).toLowerCase());
const validErrors = (errors = []) => errors.filter(e => clean(e.original) && clean(e.corrected) && clean(e.original) !== clean(e.corrected));
const validWords = (upgrades = []) => upgrades.filter(u => clean(u.to) && clean(u.to).length <= 60);

export const errorSaved = (data, e) => (data.mistakes || []).some(m => m.key === mistakeKey('sentence', sentenceId(e)));
export const wordSaved = (data, u) => (data.vocab || []).some(v => v.w.toLowerCase() === clean(u.to).toLowerCase());

/* src: { kind: 'writing' | 'speaking', label: 'Writing Task 2' } */
export const addErrors = (d, errors, src) => {
  let mistakes = d.mistakes || [];
  for (const e of validErrors(errors)) {
    const qid = sentenceId(e);
    if (mistakes.some(m => m.key === mistakeKey('sentence', qid))) continue;
    mistakes = addMistake(mistakes, { kind: 'sentence', qid, extra: { original: clean(e.original), corrected: clean(e.corrected), explanation: clean(e.explanation), src: src.kind, srcLabel: src.label } });
  }
  return { ...d, mistakes };
};
export const addWords = (d, upgrades, src) => {
  const have = new Set((d.vocab || []).map(v => v.w.toLowerCase()));
  const cards = [];
  for (const u of validWords(upgrades)) {
    const w = clean(u.to);
    if (have.has(w.toLowerCase())) continue;
    have.add(w.toLowerCase());
    cards.push(normalizeCard({ id: uid(), w, def: `“${clean(u.from)}” yerine (${src.label})`, ex: '', tag: src.kind === 'speaking' ? 'speaking' : 'writing', st: 'new', added: todayStr() }));
  }
  return { ...d, vocab: [...cards, ...(d.vocab || [])] };
};

/* Hata ve kelime listelerinin başlığındaki "deftere ekle" düğmeleri */
export const NotebookButton = ({ kind, items, src, data, update, toast }) => {
  const list = kind === 'errors' ? validErrors(items) : validWords(items);
  if (!list.length) return null;
  const pending = list.filter(x => !(kind === 'errors' ? errorSaved(data, x) : wordSaved(data, x)));
  const done = pending.length === 0;
  const add = () => {
    update(d => (kind === 'errors' ? addErrors(d, pending, src) : addWords(d, pending, src)));
    toast(kind === 'errors' ? `${pending.length} cümle Hata Defteri’ne eklendi: yarın ilk tekrar` : `${pending.length} ifade Kelime Defteri’ne eklendi`);
  };
  return (
    <button onClick={add} disabled={done}
      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 min-h-[36px] text-[13px] font-semibold ${done ? 'border-line text-mute' : 'border-ink hover:bg-soft'}`}>
      <Ic n={done ? 'Check' : kind === 'errors' ? 'AlertCircle' : 'BookmarkPlus'} size={15} />
      {done ? (kind === 'errors' ? 'Hata Defteri’nde' : 'Kelime Defteri’nde') : kind === 'errors' ? `Hata Defteri’ne ekle${pending.length < list.length ? ` (${pending.length})` : ''}` : `Kelime Defteri’ne ekle${pending.length < list.length ? ` (${pending.length})` : ''}`}
    </button>
  );
};
