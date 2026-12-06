/* core.jsx — IELTS Hazırlık Masası */
import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import * as L from './icons.js';
import { SEED_VOCAB, roundOverall } from '../data/practice.js';
import { normalizeCard } from './srs.js';

/* =========================================================
   YARDIMCILAR VE KALICI DEPOLAMA
   ========================================================= */
export const STORE_KEY = 'ielts-desk-v1';
export const pad = (n) => String(n).padStart(2, '0');
export const dateStr = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const todayStr = () => dateStr(new Date());
export const parseLocal = (s) => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, (m || 1) - 1, d || 1); };
export const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return dateStr(d); };
export const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
export const fmtDate = (s) => { try { return parseLocal(s).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return s; } };
export const fmtBand = (b) => (b == null || isNaN(b)) ? '–' : Number(b).toFixed(1);
export const wordCount = (t) => (t.trim().match(/\S+/g) || []).length;
export const fmtTime = (s) => { const neg = s < 0; s = Math.abs(s); return `${neg ? '-' : ''}${pad(Math.floor(s / 60))}:${pad(s % 60)}`; };
export const norm = (s) => String(s ?? '').trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, ' ').replace(/[.,;:!?]+$/, '');
export const isCorrect = (given, key) => {
  if (key == null) return false;
  const g = norm(given);
  if (!g) return false;
  return String(key).split('|').some(k => norm(k) === g || norm(k).replace(/\s/g, '') === g.replace(/\s/g, ''));
};
export const firstKey = (key) => String(key ?? '').split('|')[0];

/* =========================================================
   VARSAYILAN VERİ
   Tüm alanlar yalnızca bu tarayıcının localStorage'ında tutulur.
     roadmap.done[taskId]      → elle işaretlenen yol haritası görevleri
     writingExams[]            → teslim edilen Writing sınav kayıtları
     writingWip                → devam eden Writing sınavı (sayfa yenilense de kaybolmaz)
     mocks[]                   → { id, date, R, W } deneme skorları (Reading & Writing)
     profile                   → ad, hedef band, sınav tarihi, başlangıç seviyesi; onboarded: karşılama ekranı geçildi mi
     meta                      → createdAt, lastBackupAt, backupSnoozeUntil (yedek hatırlatıcısı)
   Yeni kullanıcı tamamen boş başlar (örnek skor yok); ilk açılışta karşılama ekranı çıkar.
   ========================================================= */

/* Başlangıç seviyesi → yol haritasında başlanacak aşama (0 tabanlı) */
export const START_LEVELS = [
  { id: 'A1', stage: 0, name: 'A1 · Başlangıç', desc: 'İngilizceye yeni başlıyorum ya da temelim çok zayıf.' },
  { id: 'A2', stage: 2, name: 'A2 · Temel', desc: 'Basit cümleler kurabiliyor, kısa metinleri anlayabiliyorum.' },
  { id: 'B1', stage: 4, name: 'B1 · Orta', desc: 'Günlük konularda rahatım; akademik metinlerde zorlanıyorum.' },
  { id: 'B2', stage: 6, name: 'B2 · Orta-üstü', desc: 'Akademik metinleri genel olarak anlıyorum; ~5.5–6 band civarındayım.' },
  { id: 'C1', stage: 8, name: 'C1 · İleri', desc: '6.5+ band hedefliyorum; ince ayar ve sınav pratiği istiyorum.' },
  { id: 'C2', stage: 9, name: 'C2 · Uzman', desc: 'Yalnızca tam sınav simülasyonu ve 8+ band çalışması.' }
];
export const stageOfLevel = (lv) => (START_LEVELS.find(l => l.id === lv) || START_LEVELS[0]).stage;
export const makeInitial = () => ({
  version: 2,
  profile: { name: '', targetBand: 7, examDate: addDays(90), level: 'A1', startStage: 0, dailyMinutes: 30, onboarded: false },
  meta: { createdAt: todayStr(), lastBackupAt: null, backupSnoozeUntil: null },
  completed: {},
  mocks: [],
  vocab: SEED_VOCAB.map(v => normalizeCard({ id: uid(), ...v, added: todayStr() })),
  drafts: [],
  custom: [],
  practiceLog: [],
  grammarStats: {},
  grammarSessions: [],
  grammarRecent: [],
  roadmap: { done: {}, startedAt: todayStr() },
  writingExams: [],
  writingWip: null,
  activity: {},
  mistakes: [],
  readingMocks: [],
  readingMockWip: null,
  speakingSessions: [],
  speakingWip: null,
  listeningResults: [],
  listeningWip: null
});

/* Eski sürüm verisini yeni modele taşır (çok eski sürümün Listening alanları atılır; yeni Listening verisi listeningResults'tadır) */
export const migrate = (d) => {
  const out = { ...d };
  delete out.tasks; delete out.wip;
  out.practiceLog = (out.practiceLog || []).filter(p => p.kind === 'reading');
  out.mocks = (out.mocks || []).map(m => ({ id: m.id, date: m.date, R: m.R, W: m.W, ...(m.sample ? { sample: true } : {}) }));
  out.vocab = (out.vocab || []).map(v => normalizeCard(v.tag === 'listening' ? { ...v, tag: 'general' } : v));
  out.activity = out.activity && typeof out.activity === 'object' ? out.activity : {};
  out.mistakes = Array.isArray(out.mistakes) ? out.mistakes : [];
  out.readingMocks = Array.isArray(out.readingMocks) ? out.readingMocks : [];
  out.readingMockWip = out.readingMockWip || null;
  out.speakingSessions = Array.isArray(out.speakingSessions) ? out.speakingSessions : [];
  out.speakingWip = out.speakingWip || null;
  out.listeningResults = Array.isArray(out.listeningResults) ? out.listeningResults : [];
  out.listeningWip = out.listeningWip || null;
  out.custom = (out.custom || []).filter(c => c.type !== 'listening').map(c => (c.type === 'study_note' && !['writing', 'reading', 'grammar'].includes(c.section)) ? { ...c, section: 'writing' } : c);
  out.roadmap = { done: {}, startedAt: todayStr(), ...(out.roadmap || {}) };
  /* Karşılama ekranından önceki sürümde oluşmuş veri (onboarded alanı yok) mevcut kullanıcıya aittir: ekranı gösterme */
  out.profile = { name: '', targetBand: 7, examDate: addDays(90), level: 'A1', startStage: 0, dailyMinutes: 30, ...(out.profile || {}), onboarded: out.profile?.onboarded ?? true };
  out.meta = { createdAt: out.roadmap.startedAt || todayStr(), lastBackupAt: null, backupSnoozeUntil: null, ...(out.meta || {}) };
  out.version = 2;
  return out;
};

export const loadData = () => {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) return migrate({ ...makeInitial(), ...JSON.parse(raw) });
  } catch (e) { /* localStorage kullanılamıyor */ }
  return makeInitial();
};

/* Reading + Writing ortalaması (IELTS yuvarlama kuralıyla en yakın 0.5) */
export const overallOf = (m) => roundOverall((Number(m.R) + Number(m.W)) / 2);

/* İkon sarmalayıcı: eksik ikon olursa Circle gösterir */
export const Ic = ({ n, size = 18, className = '', ...p }) => { const C = L[n] || L.Circle; return C ? <C size={size} className={className} strokeWidth={2} {...p} /> : null; };

/* Ortak UI parçaları */
export const Btn = ({ children, kind = 'ghost', className = '', ...p }) => {
  const k = {
    primary: 'bg-accent text-onaccent border-accent hover:brightness-110',
    ink: 'bg-ink text-bg border-ink hover:opacity-90',
    ghost: 'bg-card text-ink border-line hover:bg-soft',
    soft: 'bg-soft text-ink border-transparent hover:border-line',
    danger: 'bg-card text-bad border-line hover:bg-badsoft'
  }[kind];
  return <button type="button" className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-lg border text-[15px] font-semibold transition disabled:opacity-40 disabled:cursor-not-allowed ${k} ${className}`} {...p}>{children}</button>;
};
export const Card = ({ children, className = '' }) => <section className={`bg-card border border-line rounded-xl ${className}`}>{children}</section>;
export const H2 = ({ children, className = '' }) => <h2 className={`font-display font-extrabold text-[26px] sm:text-[30px] ${className}`}>{children}</h2>;
export const Label = ({ children, htmlFor }) => <label htmlFor={htmlFor} className="block text-[13px] font-semibold text-mute mb-1">{children}</label>;
export const Input = (p) => <input {...p} className={`w-full min-h-[44px] px-3 rounded-lg border border-line bg-card text-ink ${p.className || ''}`} />;
export const Select = ({ children, ...p }) => <select {...p} className={`min-h-[44px] px-3 rounded-lg border border-line bg-card text-ink ${p.className || ''}`}>{children}</select>;
export const Pill = ({ children, tone = 'soft' }) => {
  const t = { soft: 'bg-soft text-mute', accent: 'bg-accentsoft text-accent', ok: 'bg-oksoft text-ok', hl: 'bg-hl text-ink', bad: 'bg-badsoft text-bad' }[tone];
  return <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[13px] font-semibold whitespace-nowrap ${t}`}>{children}</span>;
};
export const Empty = ({ icon = 'Inbox', children }) => (
  <div className="flex flex-col items-center text-center gap-2 py-10 px-4 text-mute"><Ic n={icon} size={28} /><div className="max-w-sm">{children}</div></div>
);

/* Kopyalama: clipboard API, olmazsa textarea seçimi */
export const copyText = async (text) => {
  try { await navigator.clipboard.writeText(text); return true; } catch (e) {
    try {
      const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); const ok = document.execCommand('copy'); ta.remove(); return ok;
    } catch (e2) { return false; }
  }
};

/* Geri sayım sayacı hook'u */
export const useTimer = (initialSec) => {
  const [total, setTotal] = useState(initialSec);
  const [left, setLeft] = useState(initialSec);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setLeft(l => l - 1), 1000);
    return () => clearInterval(t);
  }, [running]);
  const reset = (sec = total) => { setRunning(false); setTotal(sec); setLeft(sec); };
  return { left, total, running, start: () => setRunning(true), pause: () => setRunning(false), reset, setTotal };
};

export const TimerBar = ({ timer, label }) => {
  const pct = Math.max(0, Math.min(100, (timer.left / timer.total) * 100));
  const over = timer.left < 0;
  const low = !over && timer.left <= 120;
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className={`flex items-center gap-2 font-display font-extrabold text-[30px] tabular-nums ${over ? 'text-bad' : low ? 'text-accent' : ''}`}>
        <Ic n="Timer" size={22} />{fmtTime(timer.left)}
      </div>
      <div className="flex gap-2">
        {timer.running
          ? <Btn onClick={timer.pause}><Ic n="Pause" />Duraklat</Btn>
          : <Btn kind="ink" onClick={timer.start}><Ic n="Play" />{timer.left === timer.total ? 'Başlat' : 'Devam'}</Btn>}
        <Btn onClick={() => timer.reset()} aria-label="Sayacı sıfırla"><Ic n="RotateCcw" /></Btn>
      </div>
      <div className="flex-1 min-w-[120px]">
        <div className="text-[13px] text-mute mb-1">{over ? 'Süre doldu — sınavda kalem bırakılır' : label}</div>
        <div className="h-2 rounded-full bg-soft overflow-hidden"><div className={`h-full ${over ? 'bg-bad' : 'bg-accent'}`} style={{ width: `${over ? 100 : pct}%` }} /></div>
      </div>
    </div>
  );
};

