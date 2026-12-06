/* App.jsx — IELTS Hazırlık Masası */
import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { STORE_KEY, makeInitial, migrate, loadData, todayStr, Ic, Btn } from './lib/core.jsx';
import { addActivity } from './lib/srs.js';
import { Dashboard } from './components/Dashboard.jsx';
import { Roadmap } from './components/Roadmap.jsx';
import { ReadingLab } from './components/ReadingLab.jsx';
import { WritingLab } from './components/writing/WritingLab.jsx';
import { VocabPage } from './components/VocabBook.jsx';
import { MistakesPage } from './components/Mistakes.jsx';
import { SpeakingLab } from './components/SpeakingLab.jsx';
import { ListeningLab } from './components/ListeningLab.jsx';
import { ImportHub } from './components/ImportHub.jsx';
import { ExportModal, ImportModal, mergeData } from './components/Backup.jsx';
import GrammarHub from './components/grammar/GrammarHub.jsx';
import { Onboarding, SettingsPage, BackupReminder } from './components/Profile.jsx';
import { useCloud, CLOUD_STATUS } from './lib/cloud.js';
/* =========================================================
   UYGULAMA KABUĞU
   ========================================================= */
export const NAV = [
  { id: 'dashboard', name: 'Dashboard', icon: 'LayoutDashboard' },
  { id: 'roadmap', name: 'Yol Haritası', icon: 'Map' },
  { id: 'grammar', name: 'CEFR Grammar', icon: 'Languages' },
  { id: 'reading', name: 'Reading Lab', icon: 'BookOpen' },
  { id: 'listening', name: 'Listening Lab', icon: 'Headphones' },
  { id: 'writing', name: 'Writing Sınavı', icon: 'PenLine' },
  { id: 'speaking', name: 'Speaking Pratiği', icon: 'Mic' },
  { id: 'vocab', name: 'Kelime Defteri', icon: 'BookMarked' },
  { id: 'mistakes', name: 'Hata Defteri', icon: 'AlertCircle' },
  { id: 'import', name: 'Kaynak Ekle (JSON / PDF)', icon: 'FileJson' },
  { id: 'settings', name: 'Ayarlar', icon: 'Settings' }
];
export const WRITING_SUBS = ['exam', 'history', 'notes'];

/* Adres çubuğundaki #hash → ekran
   #grammar, #grammar-test, #grammar-topic-<id> …   CEFR Grammar alt sayfaları
   #reading, #reading-<pasajId>                    Reading Lab (isteğe bağlı açılacak pasaj)
   #writing-exam, #writing-history, #writing-notes Writing alt sayfaları
   #vocab-review                                   Kelime defteri: bugünkü tekrar
   #mistakes-review                                Hata defteri: bugünkü tekrar
   #reading-mock                                   Reading Lab: tam deneme
   Eski sürüm adresleri (#practice-reading, #practice-writing, #practice-vocab, #study) yeni ekranlara yönlenir. */
export const readHash = () => {
  const h = (location.hash || '').replace('#', '');
  if (h === 'grammar' || h.startsWith('grammar-')) return { view: 'grammar', gsub: h };
  if (h === 'reading' || h === 'practice-reading') return { view: 'reading' };
  if (h.startsWith('reading-')) return { view: 'reading', rset: h.slice(8) };
  if (h === 'writing' || h === 'practice-writing') return { view: 'writing', wsub: 'exam' };
  if (h.startsWith('writing-') && WRITING_SUBS.includes(h.slice(8))) return { view: 'writing', wsub: h.slice(8) };
  if (h === 'practice-vocab') return { view: 'vocab' };
  if (h === 'vocab-review') return { view: 'vocab', vsub: 'review' };
  if (h === 'mistakes-review') return { view: 'mistakes', msub: 'review' };
  if (h === 'study') return { view: 'writing', wsub: 'notes' };
  if (h === 'import-pdf') return { view: 'import', isub: 'pdf' };
  if (NAV.some(n => n.id === h)) return { view: h };
  return { view: 'dashboard' };
};

export default function App() {
  const [data, setData] = useState(loadData);
  const [route, setRoute] = useState(readHash);
  const [modal, setModal] = useState(null);
  const [toastMsg, setToastMsg] = useState('');
  const toastT = useRef(null);
  const toast = (m) => { setToastMsg(m); clearTimeout(toastT.current); toastT.current = setTimeout(() => setToastMsg(''), 2800); };
  const update = useCallback((fn) => setData(d => fn(d)), []);

  useEffect(() => { try { localStorage.setItem(STORE_KEY, JSON.stringify(data)); } catch (e) { } }, [data]);
  useEffect(() => {
    const onHash = () => setRoute(readHash());
    window.addEventListener('hashchange', onHash);
    /* Aynı tarayıcıda başka sekmede yapılan değişiklikleri al */
    const onStorage = (e) => { if (e.key === STORE_KEY && e.newValue) { try { setData(migrate({ ...makeInitial(), ...JSON.parse(e.newValue) })); } catch (err) { } } };
    window.addEventListener('storage', onStorage);
    return () => { window.removeEventListener('hashchange', onHash); window.removeEventListener('storage', onStorage); };
  }, []);

  /* go(view, extra): extra → grammar alt sayfası, açılacak Reading pasajı veya Writing alt sekmesi */
  const go = (view, extra) => {
    let next = { view }, h = view;
    if (view === 'grammar') { next.gsub = extra || 'grammar'; h = next.gsub; }
    else if (view === 'reading') { if (extra) { next.rset = extra; h = 'reading-' + extra; } }
    else if (view === 'import') { next.isub = extra === 'pdf' ? 'pdf' : 'json'; h = extra === 'pdf' ? 'import-pdf' : 'import'; }
    else if (view === 'writing') { next.wsub = WRITING_SUBS.includes(extra) ? extra : 'exam'; h = 'writing-' + next.wsub; }
    else if (view === 'vocab' && extra === 'review') { next.vsub = 'review'; h = 'vocab-review'; }
    else if (view === 'mistakes' && extra === 'review') { next.msub = 'review'; h = 'mistakes-review'; }
    setRoute(next);
    try { history.replaceState(null, '', '#' + h); } catch (e) { location.hash = h; }
    window.scrollTo({ top: 0 });
  };
  const applyImport = (inc, mode) => {
    const clean = { ...inc }; delete clean.app; delete clean.exportedAt;
    /* Yedek yüklendiyse kullanıcı kurulumu tamamlamış sayılır (karşılama ekranı kapanır) */
    const onboard = (x) => ({ ...x, profile: { ...x.profile, onboarded: true } });
    setData(d => onboard(mode === 'replace' ? migrate({ ...makeInitial(), ...clean, mocks: clean.mocks || [], vocab: clean.vocab || [] }) : migrate(mergeData(d, migrate({ ...makeInitial(), ...clean })))));
    setModal(null); go('dashboard'); toast(mode === 'replace' ? 'Yedek yüklendi (tüm veriler değiştirildi)' : 'Yedek mevcut verilerle birleştirildi');
  };
  /* Aktif çalışma süresi: sekme görünürken ve son 90 sn içinde etkileşim varken her 15 sn sayılır, dakikada bir kaydedilir */
  const onboarded = !!data.profile?.onboarded;
  useEffect(() => {
    if (!onboarded) return;
    let lastInput = Date.now(), pending = 0;
    const touch = () => { lastInput = Date.now(); };
    const flush = () => { if (pending > 0) { const sec = pending; pending = 0; setData(d => ({ ...d, activity: addActivity(d.activity, { sec }) })); } };
    const tick = setInterval(() => {
      if (document.visibilityState === 'visible' && Date.now() - lastInput < 90000) pending += 15;
      if (pending >= 60) flush();
    }, 15000);
    const onVis = () => { if (document.visibilityState === 'hidden') flush(); };
    const evs = ['pointerdown', 'keydown', 'scroll', 'touchstart', 'input'];
    evs.forEach(e => window.addEventListener(e, touch, { passive: true, capture: true }));
    document.addEventListener('visibilitychange', onVis);
    return () => { clearInterval(tick); flush(); evs.forEach(e => window.removeEventListener(e, touch, { capture: true })); document.removeEventListener('visibilitychange', onVis); };
  }, [onboarded]);
  const cloud = useCloud(data, setData);
  const props = { data, update, toast, go };
  const markBackup = () => update(d => ({ ...d, meta: { ...(d.meta || {}), lastBackupAt: todayStr(), backupSnoozeUntil: null } }));

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 bg-bg border-b border-line">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 h-[64px] flex items-center gap-3">
          <button onClick={() => go('dashboard')} className="flex items-center gap-2 min-h-[44px]" aria-label="Dashboard'a git">
            <span className="w-9 h-9 rounded-lg bg-accent text-onaccent grid place-items-center font-display font-extrabold text-[20px]">9</span>
            <span className="font-display font-extrabold text-[22px] leading-none hidden sm:block">IELTS Hazırlık Masası</span>
          </button>
          <div className="ml-auto flex items-center gap-2">
            {cloud.enabled && (
              <button onClick={() => go('settings')} className="flex items-center gap-1.5 min-h-[44px] px-2 rounded-lg hover:bg-soft text-[13px] font-semibold" title={cloud.user ? `${cloud.user.email} · ${CLOUD_STATUS[cloud.status]?.text}` : 'Giriş yap: ilerlemen buluta kaydedilsin'} aria-label={cloud.user ? `Bulut: ${CLOUD_STATUS[cloud.status]?.text}` : 'Bulut: giriş yapılmadı'}>
                <Ic n={cloud.user ? (CLOUD_STATUS[cloud.status]?.icon || 'Cloud') : 'CloudOff'} size={18} className={cloud.user && cloud.status === 'synced' ? 'text-ok' : cloud.status === 'error' ? 'text-accent' : 'text-mute'} />
                <span className="hidden md:inline">{cloud.user ? CLOUD_STATUS[cloud.status]?.text : 'Giriş yap'}</span>
              </button>
            )}
            <Btn onClick={() => setModal('export')} className="!px-3"><Ic n="Download" /><span className="hidden sm:inline">JSON Yedekle</span></Btn>
            <Btn onClick={() => setModal('import')} className="!px-3"><Ic n="Upload" /><span className="hidden sm:inline">JSON Yükle</span></Btn>
          </div>
        </div>
      </header>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-8">
        <nav aria-label="Modüller" className="lg:sticky lg:top-[64px] lg:self-start lg:py-6 -mx-4 px-4 sm:mx-0 sm:px-0 border-b border-line lg:border-0 mb-5 lg:mb-0">
          <ul className="scroll flex lg:flex-col gap-1 py-2 lg:py-0">
            {NAV.map(n => (
              <li key={n.id} className="flex-none">
                <button onClick={() => go(n.id)} aria-current={route.view === n.id ? 'page' : undefined}
                  className={`w-full flex items-center gap-3 min-h-[44px] px-3 rounded-lg font-semibold whitespace-nowrap ${route.view === n.id ? 'bg-ink text-bg' : 'hover:bg-soft'}`}>
                  <Ic n={n.icon} size={19} />{n.name}
                </button>
              </li>
            ))}
          </ul>
          <div className="hidden lg:block mt-6 p-3 rounded-lg bg-soft text-[13px] text-mute leading-snug">
            {cloud.user ? <>İlerlemen <b className="text-ink">{cloud.user.email}</b> hesabında bulutta saklanıyor ve cihazlar arasında eşitleniyor.</> : <>Veriler yalnızca bu tarayıcıda saklanır. Kaybetmemek ve başka cihaza taşımak için haftada bir <b className="text-ink">JSON Yedekle</b>{cloud.enabled ? <> ya da Ayarlar’dan <b className="text-ink">giriş yap</b></> : null}.</>}
          </div>
        </nav>
        <main className="py-2 lg:py-6 pb-16 min-w-0">
          <BackupReminder data={data} update={update} onBackup={() => setModal('export')} cloud={cloud} />
          {route.view === 'dashboard' && <Dashboard {...props} />}
          {route.view === 'roadmap' && <Roadmap {...props} />}
          {route.view === 'grammar' && <GrammarHub {...props} gsub={route.gsub || 'grammar'} setGsub={(s) => go('grammar', s)} />}
          {route.view === 'reading' && <ReadingLab {...props} initialSet={route.rset} />}
          {route.view === 'writing' && <WritingLab {...props} wsub={route.wsub || 'exam'} setWsub={(s) => go('writing', s)} />}
          {route.view === 'speaking' && <SpeakingLab {...props} />}
          {route.view === 'listening' && <ListeningLab {...props} />}
          {route.view === 'vocab' && <VocabPage key={route.vsub || 'list'} {...props} startReview={route.vsub === 'review'} />}
          {route.view === 'mistakes' && <MistakesPage key={route.msub || 'list'} {...props} startReview={route.msub === 'review'} />}
          {route.view === 'import' && <ImportHub {...props} isub={route.isub || 'json'} />}
          {route.view === 'settings' && <SettingsPage {...props} cloud={cloud} onBackup={() => setModal('export')} onImport={() => setModal('import')} />}
        </main>
      </div>

      {!data.profile?.onboarded && modal !== 'import' && <Onboarding data={data} update={update} toast={toast} cloud={cloud} onImport={() => setModal('import')} />}
      {modal === 'export' && <ExportModal data={data} onClose={() => setModal(null)} toast={toast} onSaved={markBackup} />}
      {modal === 'import' && <ImportModal onClose={() => setModal(null)} onApply={applyImport} />}
      <div aria-live="polite" className={`fixed left-1/2 -translate-x-1/2 bottom-5 z-[60] transition ${toastMsg ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div className="bg-ink text-bg rounded-lg px-4 py-3 shadow-lg text-[15px] max-w-[90vw]">{toastMsg}</div>
      </div>
    </div>
  );
}

