/* =========================================================
   BULUT SENKRONİZASYONU (Supabase) — isteğe bağlı
   VITE_SUPABASE_URL ve VITE_SUPABASE_ANON_KEY tanımlı değilse tamamen kapalıdır;
   uygulama yalnızca tarayıcıda (localStorage) çalışmaya devam eder.

   Model: her kullanıcının tüm verisi public.user_data tablosunda tek satır (jsonb).
   Giriş: e-posta ile şifresiz (bağlantı veya 6 haneli kod).

   Eşitleme kuralları
   - Yerel veri her zaman önce localStorage'a yazılır (internetsiz de çalışır).
   - Değişiklikten ~2 sn sonra buluta gönderilir; internet yoksa "bekliyor" olarak
     işaretlenir ve bağlantı gelince gönderilir.
   - Giriş yapınca / sekmeye dönünce bulut daha yeniyse:
       · bu cihazda gönderilmemiş değişiklik yoksa → buluttaki veri alınır
       · varsa → iki veri birleştirilir (mergeData) ve tekrar gönderilir
   - Cihaz daha önce başka bir hesaba bağlıysa veriler karıştırılmaz: hesabın verisi alınır.
   - Eşitleme durumu ayrı bir anahtarda tutulur (SYNC_KEY), uygulama verisine karışmaz.
   ========================================================= */
import { useCallback, useEffect, useRef, useState } from 'react';
import { makeInitial, migrate } from './core.jsx';
import { mergeData } from '../components/Backup.jsx';

const URL_ = import.meta.env.VITE_SUPABASE_URL;
const KEY_ = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const cloudEnabled = !!(URL_ && KEY_);

const SYNC_KEY = 'ielts-desk-sync';
const TABLE = 'user_data';
const PUSH_DELAY = 2000;
const PULL_EVERY = 30000;

const readSync = () => { try { return JSON.parse(localStorage.getItem(SYNC_KEY)) || {}; } catch (e) { return {}; } };
const writeSync = (patch) => { const next = { ...readSync(), ...patch }; try { localStorage.setItem(SYNC_KEY, JSON.stringify(next)); } catch (e) { } return next; };
const clearSync = () => { try { localStorage.removeItem(SYNC_KEY); } catch (e) { } };
const ts = (s) => (s ? Date.parse(s) || 0 : 0);

/* Kullanıcının üzerinde çalıştığı bir şey var mı? (yoksa buluttaki veri doğrudan alınır) */
export const hasActivity = (d) => !!d?.profile?.onboarded && (
  (d.practiceLog?.length || 0) + (d.writingExams?.length || 0) + (d.mocks?.length || 0) +
  Object.keys(d.grammarStats || {}).length + Object.keys(d.completed || {}).length + Object.keys(d.roadmap?.done || {}).length > 0
);

/* Supabase istemcisi yalnızca gerektiğinde yüklenir (anahtar yoksa paket hiç indirilmez) */
let clientPromise = null;
const getClient = () => {
  if (!cloudEnabled) return Promise.resolve(null);
  if (!clientPromise) {
    clientPromise = import('@supabase/supabase-js').then(({ createClient }) => createClient(URL_, KEY_, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce', storageKey: 'ielts-desk-auth' }
    }));
  }
  return clientPromise;
};

/* Giriş bağlantısındaki ?code=… parametresini adres çubuğundan temizle (hash yönlendirmesi korunur) */
const cleanAuthParams = () => {
  try {
    const u = new URL(window.location.href);
    if (u.searchParams.has('code') || u.searchParams.has('error_description')) {
      ['code', 'error', 'error_code', 'error_description'].forEach(k => u.searchParams.delete(k));
      window.history.replaceState(null, '', u.pathname + (u.search ? u.search : '') + u.hash);
    }
  } catch (e) { }
};

/* =========================================================
   useCloud(data, setData) → giriş/çıkış ve otomatik eşitleme
   status: 'off' | 'loading' | 'signedout' | 'syncing' | 'pending' | 'synced' | 'offline' | 'error'
   ========================================================= */
export const useCloud = (data, setData) => {
  const [session, setSession] = useState(null);
  const [status, setStatus] = useState(cloudEnabled ? 'loading' : 'off');
  const [error, setError] = useState('');
  const [lastSync, setLastSync] = useState(() => readSync().lastSyncedAt || null);
  const dataRef = useRef(data); dataRef.current = data;
  const userRef = useRef(null);
  const ready = useRef(false);        // ilk eşitleme tamamlandı mı
  const skipNext = useRef(false);     // buluttan gelen veri yerelde uygulandı → geri gönderme
  const firstRun = useRef(true);
  const pushTimer = useRef(null);
  const busy = useRef(false);
  const lastPull = useRef(0);

  const user = session?.user || null;
  userRef.current = user;

  const fail = (e) => {
    const offline = typeof navigator !== 'undefined' && navigator.onLine === false;
    setStatus(offline ? 'offline' : 'error');
    setError(offline ? '' : trError(e));
  };

  /* Yerel veriyi buluta yaz */
  const push = useCallback(async () => {
    const c = await getClient(); const u = userRef.current;
    if (!c || !u || !ready.current) return;
    if (busy.current) { clearTimeout(pushTimer.current); pushTimer.current = setTimeout(() => push(), 800); return; }
    if (navigator.onLine === false) { setStatus('offline'); return; }
    busy.current = true; setStatus('syncing');
    try {
      const { data: row, error: err } = await c.from(TABLE).upsert({ user_id: u.id, data: dataRef.current }).select('updated_at').single();
      if (err) throw err;
      writeSync({ userId: u.id, email: u.email, lastSyncedAt: row.updated_at, dirty: false });
      setLastSync(row.updated_at); setStatus('synced'); setError('');
    } catch (e) { fail(e); } finally { busy.current = false; }
  }, []);

  /* Buluttaki veriyi al ve yerel veriyle uzlaştır (giriş, sekmeye dönüş, bağlantı gelişi) */
  const reconcile = useCallback(async () => {
    const c = await getClient(); const u = userRef.current;
    if (!c || !u || busy.current) return;
    if (navigator.onLine === false) { setStatus('offline'); return; }
    busy.current = true; setStatus('syncing'); lastPull.current = Date.now();
    let upload = false;
    try {
      const { data: row, error: err } = await c.from(TABLE).select('data, updated_at').eq('user_id', u.id).maybeSingle();
      if (err) throw err;
      const st = readSync();
      const local = dataRef.current;
      let next = local;
      if (!row) {
        upload = true;                                               // hesabın ilk cihazı: yereli yükle
      } else {
        const remote = migrate({ ...makeInitial(), ...(row.data || {}) });
        const remoteNewer = ts(row.updated_at) > ts(st.lastSyncedAt);
        if (st.userId && st.userId !== u.id) next = remote;           // cihaz başka hesaptaydı → karıştırma
        else if (st.userId === u.id) {
          if (!remoteNewer) upload = !!st.dirty;                      // bulut eski/aynı
          else if (!st.dirty) next = remote;                          // başka cihazda değişti, burada değişiklik yok
          else { next = migrate(mergeData(local, remote)); upload = true; }  // iki tarafta da değişiklik
        } else if (!hasActivity(local)) next = remote;               // bu cihaz ilk kez bağlanıyor, yerelde iş yok
        else { next = migrate(mergeData(local, remote)); upload = true; }  // yerelde iş var → birleştir
        if (next !== local) {
          next = { ...next, profile: { ...next.profile, onboarded: next.profile?.onboarded || local.profile?.onboarded || false } };
          skipNext.current = true; dataRef.current = next; setData(next);
        }
        if (!upload) { writeSync({ userId: u.id, email: u.email, lastSyncedAt: row.updated_at, dirty: false }); setLastSync(row.updated_at); }
      }
      ready.current = true;
      if (!upload) { setStatus('synced'); setError(''); }
    } catch (e) { fail(e); } finally { busy.current = false; }
    if (upload) await push();
  }, [push, setData]);

  /* Oturumu yükle ve değişiklikleri dinle */
  useEffect(() => {
    if (!cloudEnabled) return;
    let sub = null, alive = true;
    getClient().then(async (c) => {
      const { data: s } = await c.auth.getSession();
      if (!alive) return;
      cleanAuthParams();
      setSession(s.session || null);
      if (!s.session) setStatus('signedout');
      sub = c.auth.onAuthStateChange((_evt, sess) => { cleanAuthParams(); setSession(sess || null); if (!sess) setStatus('signedout'); }).data.subscription;
    }).catch(fail);
    return () => { alive = false; sub?.unsubscribe(); };
  }, []);

  /* Kullanıcı değişince ilk eşitleme */
  useEffect(() => {
    ready.current = false;
    if (user) reconcile();
  }, [user?.id]);

  /* Yerel değişiklik → işaretle ve gecikmeli gönder */
  useEffect(() => {
    if (firstRun.current) { firstRun.current = false; return; }
    if (skipNext.current) { skipNext.current = false; return; }
    if (!cloudEnabled || !readSync().userId) return;
    writeSync({ dirty: true });
    if (!userRef.current || !ready.current) return;
    setStatus(navigator.onLine === false ? 'offline' : 'pending');
    clearTimeout(pushTimer.current);
    pushTimer.current = setTimeout(() => push(), PUSH_DELAY);
  }, [data]);

  /* Bağlantı gelince / sekmeye dönünce eşitle; sayfadan çıkarken bekleyeni gönder */
  useEffect(() => {
    if (!cloudEnabled) return;
    const onOnline = () => { if (!userRef.current) return; if (!ready.current) reconcile(); else if (readSync().dirty) push(); else reconcile(); };
    const onOffline = () => { if (userRef.current) setStatus('offline'); };
    const onVisible = () => {
      if (document.visibilityState === 'hidden') { if (userRef.current && ready.current && readSync().dirty) { clearTimeout(pushTimer.current); push(); } return; }
      if (userRef.current && Date.now() - lastPull.current > PULL_EVERY) reconcile();
    };
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    document.addEventListener('visibilitychange', onVisible);
    return () => { window.removeEventListener('online', onOnline); window.removeEventListener('offline', onOffline); document.removeEventListener('visibilitychange', onVisible); };
  }, [push, reconcile]);

  /* ---- Giriş / çıkış ---- */
  const sendLink = async (email) => {
    const c = await getClient();
    const { error: err } = await c.auth.signInWithOtp({ email: email.trim(), options: { shouldCreateUser: true, emailRedirectTo: window.location.origin + window.location.pathname } });
    if (err) throw err;
  };
  const verifyCode = async (email, code) => {
    const c = await getClient();
    const { error: err } = await c.auth.verifyOtp({ email: email.trim(), token: code.trim(), type: 'email' });
    if (err) throw err;
  };
  const signOut = async (wipe) => {
    const c = await getClient();
    if (readSync().dirty && ready.current) await push();
    await c.auth.signOut();
    clearSync(); ready.current = false; setLastSync(null); setSession(null); setStatus('signedout');
    if (wipe) { skipNext.current = true; setData(makeInitial()); }
  };
  const syncNow = async () => { if (readSync().dirty) await push(); else await reconcile(); };

  return {
    enabled: cloudEnabled, user, status, error, lastSync,
    pendingEmail: readSync().email || null,
    sendLink, verifyCode, signOut, syncNow
  };
};

/* Supabase / ağ hatalarını anlaşılır Türkçe mesaja çevir */
export const trError = (e) => {
  const m = String(e?.message || e || '');
  if (/failed to fetch|networkerror|load failed/i.test(m)) return 'Sunucuya ulaşılamadı. İnternet bağlantını kontrol edip tekrar dene.';
  if (/rate limit|too many|over_email_send_rate_limit|security purposes/i.test(m)) return 'Kısa sürede çok fazla giriş e-postası istendi. Birkaç dakika bekleyip tekrar dene.';
  if (/expired|invalid.*(token|otp)|token.*invalid|otp_expired/i.test(m)) return 'Kod hatalı ya da süresi dolmuş. Yeni bir e-posta isteyip tekrar dene.';
  if (/invalid.*email|email.*invalid|unable to validate email/i.test(m)) return 'E-posta adresi geçersiz görünüyor.';
  if (/signups not allowed|signup.*disabled/i.test(m)) return 'Yeni hesap açma bu sitede kapalı. Site sahibine haber ver.';
  if (/permission denied/i.test(m)) return 'Bulut tablosuna erişim izni yok: Supabase’de supabase/schema.sql dosyasını yeniden çalıştır (izin satırlarını içerir).';
  if (/relation .* does not exist|could not find the table|user_data/i.test(m)) return 'Bulut tablosu kurulmamış (supabase/schema.sql çalıştırılmalı).';
  if (/jwt|not authorized|permission denied|row-level security/i.test(m)) return 'Oturum geçersiz ya da yetki yok. Çıkış yapıp tekrar giriş yap.';
  return m || 'Bilinmeyen hata';
};

export const CLOUD_STATUS = {
  off: { text: 'Kapalı', tone: 'soft', icon: 'CloudOff' },
  loading: { text: 'Yükleniyor…', tone: 'soft', icon: 'Cloud' },
  signedout: { text: 'Giriş yapılmadı', tone: 'soft', icon: 'CloudOff' },
  syncing: { text: 'Eşitleniyor…', tone: 'hl', icon: 'RefreshCw' },
  pending: { text: 'Kaydedilecek…', tone: 'hl', icon: 'Cloud' },
  synced: { text: 'Bulutta kayıtlı', tone: 'ok', icon: 'UploadCloud' },
  offline: { text: 'Çevrimdışı · bağlantı gelince gönderilecek', tone: 'hl', icon: 'CloudOff' },
  error: { text: 'Eşitleme hatası', tone: 'accent', icon: 'AlertTriangle' }
};

/* Sunucu fonksiyonlarına (ör. AI puanlaması) kimlik göstermek için geçerli oturum belirteci */
export const getAccessToken = async () => {
  const c = await getClient();
  if (!c) return null;
  const { data } = await c.auth.getSession();
  return data?.session?.access_token || null;
};
