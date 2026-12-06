/* Backup.jsx — IELTS Hazırlık Masası */
import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { todayStr, Ic, Btn, copyText } from '../lib/core.jsx';
import { mergeGrammarStats } from '../lib/grammar.js';
/* =========================================================
   YEDEKLEME (Export / Import) PENCERELERİ
   ========================================================= */
export const Modal = ({ title, onClose, children }) => {
  useEffect(() => { const h = (e) => e.key === 'Escape' && onClose(); window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h); }, []);
  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-0 sm:p-6" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} className="bg-card text-ink w-full sm:max-w-2xl max-h-[92vh] overflow-auto rounded-t-2xl sm:rounded-2xl p-4 sm:p-6" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between gap-2 mb-3"><h3 className="font-display font-extrabold text-[26px]">{title}</h3><button aria-label="Kapat" onClick={onClose} className="p-2 min-h-[44px]"><Ic n="X" /></button></div>
        {children}
      </div>
    </div>
  );
};

export const ExportModal = ({ data, onClose, toast, onSaved }) => {
  const json = JSON.stringify({ app: 'ielts-desk', exportedAt: new Date().toISOString(), ...data }, null, 2);
  const filename = `ielts-yedek-${todayStr()}.json`;
  const download = async () => {
    try {
      const dl = window.claude?.use ? await window.claude.use('downloads') : null;
      if (dl) { await dl.save({ filename, data: json }); onSaved?.(); toast('Yedek dosyası kaydedildi'); return; }
    } catch (e) { /* kullanıcı reddetti veya desteklenmiyor */ }
    try {
      const url = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
      const a = document.createElement('a'); a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      onSaved?.();
      toast('İndirme başlatıldı; görünmüyorsa “Kopyala” ile yedekle');
    } catch (e) { toast('İndirilemedi; “Kopyala” ile yedekle'); }
  };
  return (
    <Modal title="JSON Yedekle" onClose={onClose}>
      <p className="text-mute text-[15px] mb-3">Yol haritası ilerlemesi, tamamlanan konular, grammar doğru/yanlış istatistikleri, Reading sonuçları, Writing sınav kayıtları, kelime defteri, deneme skorları ve eklenen içeriklerin tamamı bu dosyada. ({(json.length / 1024).toFixed(1)} KB)</p>
      <div className="flex flex-wrap gap-2 mb-3">
        <Btn kind="primary" onClick={download}><Ic n="Download" />Dosya olarak indir</Btn>
        <Btn onClick={async () => { const ok = await copyText(json); if (ok) onSaved?.(); toast(ok ? 'Yedek JSON kopyalandı; bir dosyaya yapıştırıp sakla' : 'Kopyalanamadı; metni elle seç'); }}><Ic n="Copy" />Kopyala</Btn>
      </div>
      <textarea readOnly aria-label="Yedek JSON" value={json} rows={12} className="w-full p-3 rounded-lg border border-line bg-soft font-mono text-[13px]" onFocus={e => e.target.select()} />
    </Modal>
  );
};

export const ImportModal = ({ onClose, onApply }) => {
  const [text, setText] = useState('');
  const [err, setErr] = useState('');
  const [parsed, setParsed] = useState(null);
  const check = (t) => {
    setErr(''); setParsed(null);
    try {
      const j = JSON.parse(t);
      if (!j || typeof j !== 'object' || !('vocab' in j || 'mocks' in j || 'completed' in j)) throw new Error('Bu dosya bir IELTS Masası yedeği gibi görünmüyor.');
      setParsed(j);
    } catch (e) { setErr(e.message); }
  };
  return (
    <Modal title="JSON Yükle" onClose={onClose}>
      <label className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-lg border border-line bg-card font-semibold cursor-pointer hover:bg-soft mb-3"><Ic n="FileUp" />Yedek dosyası seç
        <input type="file" accept=".json,application/json" className="sr-only" onChange={e => { const f = e.target.files?.[0]; if (f) f.text().then(t => { setText(t); check(t); }); }} /></label>
      <textarea aria-label="Yedek JSON yapıştır" rows={8} value={text} onChange={e => { setText(e.target.value); if (e.target.value.trim()) check(e.target.value); else { setParsed(null); setErr(''); } }} placeholder="…veya yedek JSON’unu buraya yapıştır" className="w-full p-3 rounded-lg border border-line bg-card font-mono text-[13px]" />
      {err && <p className="mt-2 bg-badsoft rounded-lg p-3 text-[15px]">{err}</p>}
      {parsed && (
        <div className="mt-3">
          <p className="text-[15px] mb-3 bg-oksoft rounded-lg p-3">Bulunan: {Object.keys(parsed.completed || {}).length} konu işareti, {Object.keys(parsed.grammarStats || {}).length} grammar sorusu kaydı, {parsed.writingExams?.length || 0} Writing sınavı, {(parsed.practiceLog || []).filter(p => p.kind === 'reading').length} Reading sonucu, {parsed.vocab?.length || 0} kelime, {Object.keys(parsed.roadmap?.done || {}).length} elle işaretli görev, {parsed.custom?.length || 0} eklenen içerik.</p>
          <div className="flex flex-wrap gap-2">
            <Btn kind="primary" onClick={() => onApply(parsed, 'merge')}><Ic n="GitMerge" />Mevcut verilerle birleştir</Btn>
            <Btn kind="danger" onClick={() => onApply(parsed, 'replace')}><Ic n="Replace" />Tümünü değiştir</Btn>
          </div>
          <p className="text-[13px] text-mute mt-2">“Tümünü değiştir” bu tarayıcıdaki mevcut verilerin yerine yedeği koyar.</p>
        </div>
      )}
    </Modal>
  );
};

export const mergeData = (cur, inc) => {
  const byId = (a = [], b = []) => { const m = new Map(); [...a, ...b].forEach(x => x && x.id && m.set(x.id, x)); return [...m.values()]; };
  /* Aynı kelime iki tarafta da varsa daha yakın zamanda tekrar edilmiş (veya daha çok tekrarı olan) kart kalır */
  const vocab = [...cur.vocab];
  (inc.vocab || []).forEach(v => {
    if (!v || !v.w) return;
    const i = vocab.findIndex(x => x.w.toLowerCase() === String(v.w).toLowerCase());
    if (i < 0) { vocab.push(v); return; }
    const a = vocab[i];
    if ((v.last || '') > (a.last || '') || ((v.last || '') === (a.last || '') && (v.reviews || 0) > (a.reviews || 0))) vocab[i] = { ...v, id: a.id };
  });
  /* Günlük aktivite: aynı gün iki cihazda da kayıtlıysa her alanda büyük olan değer (çift saymayı önler) */
  const activity = { ...(cur.activity || {}) };
  Object.entries(inc.activity || {}).forEach(([day, x]) => {
    const a = { ...(activity[day] || {}) };
    Object.entries(x || {}).forEach(([k, v]) => { a[k] = Math.max(Number(a[k]) || 0, Number(v) || 0); });
    activity[day] = a;
  });
  /* Hata defteri: aynı soru iki tarafta da varsa en son işlem görmüş kayıt kalır */
  const stamp = (m) => [m.last || '', m.lastWrong || '', String(m.reviews || 0).padStart(5, '0')].join('|');
  const mistakeMap = new Map();
  [...(cur.mistakes || []), ...(inc.mistakes || [])].forEach(m => { if (m && m.key && (!mistakeMap.has(m.key) || stamp(m) > stamp(mistakeMap.get(m.key)))) mistakeMap.set(m.key, m); });
  const mistakes = [...mistakeMap.values()];
  return {
    ...cur,
    profile: { ...cur.profile, ...(inc.profile || {}) },
    completed: { ...cur.completed, ...(inc.completed || {}) },
    mocks: byId(cur.mocks, inc.mocks), drafts: byId(cur.drafts, inc.drafts), custom: byId(cur.custom, inc.custom),
    practiceLog: byId(cur.practiceLog, inc.practiceLog).slice(-100), vocab, activity, mistakes,
    readingMocks: byId(cur.readingMocks, inc.readingMocks).sort((a, b) => (a.ts || 0) - (b.ts || 0)).slice(-50),
    readingMockWip: cur.readingMockWip || null,
    speakingSessions: byId(cur.speakingSessions, inc.speakingSessions).sort((a, b) => (a.ts || 0) - (b.ts || 0)).slice(-60),
    speakingWip: cur.speakingWip || null,
    listeningResults: byId(cur.listeningResults, inc.listeningResults).sort((a, b) => (a.ts || 0) - (b.ts || 0)).slice(-60),
    listeningWip: cur.listeningWip || null,
    roadmap: { ...(cur.roadmap || {}), ...(inc.roadmap || {}), done: { ...(cur.roadmap?.done || {}), ...(inc.roadmap?.done || {}) }, startedAt: [cur.roadmap?.startedAt, inc.roadmap?.startedAt].filter(Boolean).sort()[0] || todayStr() },
    writingExams: byId(cur.writingExams, inc.writingExams).sort((a, b) => (a.ts || 0) - (b.ts || 0)),
    writingWip: cur.writingWip || null,
    grammarStats: mergeGrammarStats(cur.grammarStats, inc.grammarStats),
    grammarSessions: byId(cur.grammarSessions, inc.grammarSessions).sort((a, b) => (a.ts || 0) - (b.ts || 0)).slice(-100),
    grammarRecent: [...(cur.grammarRecent || []), ...(inc.grammarRecent || [])].sort((a, b) => (a.ts || 0) - (b.ts || 0)).slice(-300)
  };
};

