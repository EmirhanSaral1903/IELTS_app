/* Profile.jsx — karşılama ekranı (ilk açılış), Ayarlar sayfası ve yedek hatırlatıcısı
   Her kullanıcının verisi yalnızca kendi tarayıcısında tutulur; bu dosya ilk kurulumu,
   hedeflerin sonradan düzenlenmesini ve verinin kaybolmaması için önlemleri içerir. */
import React, { useEffect, useState } from 'react';
import { START_LEVELS, stageOfLevel, makeInitial, todayStr, addDays, parseLocal, fmtDate, fmtBand, Ic, Btn, Card, H2, Label, Input, Select, Pill } from '../lib/core.jsx';
import { storageInfo, requestPersist, fmtBytes } from '../lib/pdf.js';
import { CLOUD_STATUS, trError } from '../lib/cloud.js';
import { useInstall } from '../lib/pwa.js';

const BANDS = []; for (let b = 9; b >= 4; b -= 0.5) BANDS.push(b);
export const BACKUP_EVERY_DAYS = 7;
/* Telefona / bilgisayara uygulama olarak yükleme (PWA) */
const InstallCard = ({ toast }) => {
  const ins = useInstall();
  return (
    <Card className="p-4 sm:p-6">
      <h3 className="font-display font-extrabold text-[22px] mb-1">Uygulama olarak yükle</h3>
      {ins.installed ? (
        <p className="text-[14px] text-mute flex items-center gap-2"><Ic n="CheckCircle2" className="text-ok" />Uygulama olarak açtın. İnternet olmadan da çalışır; bulut eşitlemesi bağlantı gelince devam eder.</p>
      ) : (
        <div className="space-y-3">
          <p className="text-[14px] text-mute">Ana ekrana eklersen ayrı bir uygulama gibi tam ekran açılır ve <b>internet olmadan da</b> çalışır (bir kez açılmış olması yeterli).</p>
          {ins.canPrompt && <Btn kind="primary" onClick={async () => { const ok = await ins.prompt(); toast(ok ? 'Uygulama yüklendi' : 'Yükleme iptal edildi'); }}><Ic n="Download" />Uygulamayı yükle</Btn>}
          {!ins.canPrompt && (
            <ul className="text-[14px] space-y-1.5">
              {ins.ios
                ? <li className="flex gap-2"><Ic n="Smartphone" size={18} className="shrink-0 mt-0.5" /><span><b>iPhone / iPad (Safari):</b> alttaki <b>Paylaş</b> düğmesine dokun → <b>Ana Ekrana Ekle</b>.</span></li>
                : <>
                  <li className="flex gap-2"><Ic n="Smartphone" size={18} className="shrink-0 mt-0.5" /><span><b>Android (Chrome):</b> sağ üstteki ⋮ menü → <b>Uygulamayı yükle</b> ya da <b>Ana ekrana ekle</b>.</span></li>
                  <li className="flex gap-2"><Ic n="Monitor" size={18} className="shrink-0 mt-0.5" /><span><b>Bilgisayar (Chrome / Edge):</b> adres çubuğunun sağındaki yükle simgesine tıkla.</span></li>
                  <li className="flex gap-2"><Ic n="Smartphone" size={18} className="shrink-0 mt-0.5" /><span><b>iPhone:</b> Safari’de Paylaş → <b>Ana Ekrana Ekle</b>.</span></li>
                </>}
            </ul>
          )}
        </div>
      )}
    </Card>
  );
};

const daysBetween = (a, b) => Math.round((parseLocal(b) - parseLocal(a)) / 86400000);

/* Ortak profil formu: ad, hedef band, sınav tarihi, başlangıç seviyesi */
export const DAILY_OPTIONS = [15, 30, 45, 60, 90];
const ProfileFields = ({ value, onChange, levelNote }) => {
  const set = (k, v) => onChange({ ...value, [k]: v });
  return (
    <div className="space-y-5">
      <div className="grid sm:grid-cols-3 gap-3">
        <div><Label htmlFor="pf-name">Adın (isteğe bağlı)</Label><Input id="pf-name" value={value.name} maxLength={40} placeholder="ör. Ayşe" onChange={e => set('name', e.target.value)} /></div>
        <div><Label htmlFor="pf-target">Hedef band</Label>
          <Select id="pf-target" className="w-full" value={value.targetBand} onChange={e => set('targetBand', Number(e.target.value))}>
            {BANDS.map(b => <option key={b} value={b}>{fmtBand(b)}</option>)}
          </Select>
        </div>
        <div><Label htmlFor="pf-date">Sınav tarihi (tahmini olabilir)</Label><Input id="pf-date" type="date" min={todayStr()} value={value.examDate} onChange={e => set('examDate', e.target.value || addDays(90))} /></div>
      </div>
      <div>
        <div className="text-[13px] font-semibold text-mute mb-1">Günde ne kadar çalışacaksın?</div>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Günlük çalışma hedefi">
          {DAILY_OPTIONS.map(m => {
            const on = (value.dailyMinutes || 30) === m;
            return <button key={m} type="button" role="radio" aria-checked={on} onClick={() => set('dailyMinutes', m)} className={`rounded-lg border px-3 min-h-[44px] font-semibold ${on ? 'border-ink bg-ink text-bg' : 'border-line bg-card hover:bg-soft'}`}>{m} dk</button>;
          })}
        </div>
        <p className="text-[13px] text-mute mt-1">Haftalık hedef = günlük hedef × 7. Dashboard’da her gün ne kadar çalıştığını ve serini görürsün.</p>
      </div>
      <div>
        <div className="text-[13px] font-semibold text-mute mb-1">Şu anki İngilizce seviyen</div>
        {levelNote && <p className="text-[13px] text-mute mb-2">{levelNote}</p>}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2" role="radiogroup" aria-label="Başlangıç seviyesi">
          {START_LEVELS.map(l => {
            const on = value.level === l.id;
            return (
              <button key={l.id} type="button" role="radio" aria-checked={on} onClick={() => set('level', l.id)}
                className={`text-left rounded-xl border p-3 min-h-[88px] ${on ? 'border-ink bg-ink text-bg' : 'border-line bg-card hover:bg-soft'}`}>
                <div className="font-display font-extrabold text-[19px] leading-tight">{l.name}</div>
                <div className={`text-[13px] mt-1 leading-snug ${on ? 'opacity-85' : 'text-mute'}`}>{l.desc}</div>
                <div className={`text-[12px] mt-1 ${on ? 'opacity-75' : 'text-mute'}`}>Yol haritasında {l.stage + 1}. aşamadan başlar</div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   BULUT HESABI KARTI — e-posta ile şifresiz giriş (bağlantı veya 6 haneli kod)
   ========================================================= */
export const CloudCard = ({ cloud, toast, compact = false }) => {
  const [email, setEmail] = useState(cloud.pendingEmail || '');
  const [sent, setSent] = useState(false);
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [wipe, setWipe] = useState(false);
  if (!cloud.enabled) return null;
  const st = CLOUD_STATUS[cloud.status] || CLOUD_STATUS.loading;
  const run = async (fn) => { setBusy(true); setMsg(''); try { await fn(); } catch (e) { setMsg(trError(e)); } finally { setBusy(false); } };
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  if (cloud.user) {
    return (
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Ic n="UserCircle" className="text-accent" />
          <span className="font-semibold break-all">{cloud.user.email}</span>
          <Pill tone={st.tone}><Ic n={st.icon} size={13} />{st.text}</Pill>
        </div>
        <p className="text-[13px] text-mute">{cloud.lastSync ? `Son eşitleme: ${new Date(cloud.lastSync).toLocaleString('tr-TR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}. ` : ''}Her değişiklik birkaç saniye içinde buluta kaydedilir. Başka cihazda aynı e-postayla giriş yapınca ilerlemen orada da görünür.</p>
        {cloud.error && <p className="text-[14px] bg-badsoft rounded-lg p-2">{cloud.error}</p>}
        <div className="flex flex-wrap items-center gap-2">
          <Btn onClick={() => run(cloud.syncNow)} disabled={busy}><Ic n="RefreshCw" />Şimdi eşitle</Btn>
          <Btn onClick={() => run(async () => { await cloud.signOut(wipe); toast(wipe ? 'Çıkış yapıldı; bu cihazdaki veri silindi' : 'Çıkış yapıldı; veri bu cihazda kaldı'); })} disabled={busy}><Ic n="LogOut" />Çıkış yap</Btn>
          <label className="inline-flex items-center gap-2 text-[14px] min-h-[44px]"><input type="checkbox" checked={wipe} onChange={e => setWipe(e.target.checked)} />Çıkarken bu cihazdaki veriyi de sil (ortak bilgisayar)</label>
        </div>
        {msg && <p className="text-[14px] bg-accentsoft rounded-lg p-2">{msg}</p>}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {!compact && <p className="text-[14px] text-mute">E-postanla giriş yap; ilerlemen buluta kaydedilir ve telefon/bilgisayar arasında eşitlenir. Şifre yok: e-postana bir giriş bağlantısı gelir.</p>}
      {!sent ? (
        <form className="flex flex-wrap items-end gap-2" onSubmit={e => { e.preventDefault(); if (validEmail) run(async () => { await cloud.sendLink(email); setSent(true); }); }}>
          <div className="flex-1 min-w-[220px]"><Label htmlFor="cl-email">E-posta</Label><Input id="cl-email" type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="ornek@mail.com" /></div>
          <Btn kind="primary" type="submit" disabled={busy || !validEmail}><Ic n="Mail" />{busy ? 'Gönderiliyor…' : 'Giriş bağlantısı gönder'}</Btn>
        </form>
      ) : (
        <div className="space-y-2">
          <p className="text-[14px] bg-oksoft rounded-lg p-3"><b>{email}</b> adresine giriş bağlantısı gönderildi. E-postayı <b>bu cihazda</b> aç ve bağlantıya <b>bu tarayıcıda</b> tıkla; giriş otomatik yapılır. (Gelmediyse gereksiz/spam klasörüne bak.)</p>
          <p className="text-[13px] text-mute">Telefonda siteyi açıp girmek istiyorsan girişi telefondan iste. E-postanda 6 haneli bir kod varsa aşağıya da yazabilirsin.</p>
          <form className="flex flex-wrap items-end gap-2" onSubmit={e => { e.preventDefault(); run(async () => { await cloud.verifyCode(email, code); toast('Giriş yapıldı'); }); }}>
            <div className="min-w-[160px]"><Label htmlFor="cl-code">Kod (varsa)</Label><Input id="cl-code" inputMode="numeric" autoComplete="one-time-code" maxLength={10} value={code} onChange={e => setCode(e.target.value.replace(/\D/g, ''))} placeholder="123456" /></div>
            <Btn kind="primary" type="submit" disabled={busy || code.length < 6}><Ic n="KeyRound" />Giriş yap</Btn>
            <button type="button" className="underline text-mute hover:text-ink min-h-[44px] text-[14px]" onClick={() => { setSent(false); setCode(''); setMsg(''); }}>Başka e-posta / tekrar gönder</button>
          </form>
        </div>
      )}
      {msg && <p className="text-[14px] bg-accentsoft rounded-lg p-2">{msg}</p>}
    </div>
  );
};

/* =========================================================
   KARŞILAMA EKRANI — profile.onboarded false iken tam ekran gösterilir
   ========================================================= */
export const Onboarding = ({ data, update, onImport, cloud, toast }) => {
  const [login, setLogin] = useState(false);
  const [form, setForm] = useState({ name: data.profile.name || '', targetBand: data.profile.targetBand || 7, examDate: data.profile.examDate || addDays(90), level: data.profile.level || 'A1', dailyMinutes: data.profile.dailyMinutes || 30 });
  const start = async () => {
    update(d => ({
      ...d,
      profile: { ...d.profile, ...form, name: form.name.trim(), startStage: stageOfLevel(form.level), onboarded: true },
      roadmap: { ...(d.roadmap || {}), startedAt: todayStr() },
      meta: { ...(d.meta || {}), createdAt: d.meta?.createdAt || todayStr() }
    }));
    /* Tarayıcıdan bu sitenin verisini kendiliğinden silmemesini iste */
    await requestPersist();
  };
  return (
    <div className="fixed inset-0 z-[70] bg-bg overflow-auto">
      <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="flex items-center gap-3 mb-6">
          <span className="w-11 h-11 rounded-lg bg-accent text-onaccent grid place-items-center font-display font-extrabold text-[24px]">9</span>
          <span className="font-display font-extrabold text-[24px]">IELTS Hazırlık Masası</span>
        </div>
        <h1 className="font-display font-extrabold text-[34px] sm:text-[44px] leading-tight">Hoş geldin! Planını birlikte kuralım.</h1>
        <p className="text-mute mt-2 max-w-[70ch]">Hedefini ve seviyeni seç; yol haritası, Reading ve Writing alıştırmaları buna göre başlar. Hepsini sonradan <b className="text-ink">Ayarlar</b>’dan değiştirebilirsin.</p>

        <Card className="p-4 sm:p-6 mt-6">
          <ProfileFields value={form} onChange={setForm} levelNote="Emin değilsen bir alt seviyeyi seç; kolay gelen aşamaları hızla tamamlarsın." />
        </Card>

        <Card className="p-4 sm:p-5 mt-4 bg-soft">
          <div className="flex gap-3">
            <Ic n="ShieldCheck" className="text-accent shrink-0 mt-0.5" />
            <div className="text-[14px] leading-relaxed">
              <b>İlerlemen yalnızca bu cihazda, bu tarayıcıda saklanır.</b> Hesap veya şifre yok; başkası verini göremez.
              Tarayıcı geçmişini temizlersen ya da gizli sekme kullanırsan veri silinir. Bu yüzden uygulama haftada bir <b>JSON yedeği</b> almanı hatırlatır.
              {cloud?.enabled ? <> Daha rahatı: <b>e-postanla giriş yap</b>; ilerlemen buluta kaydedilir ve her cihazda aynı olur (istediğin zaman Ayarlar’dan).</> : <> Başka cihaza geçerken yedeği orada <b>JSON Yükle</b> ile açman yeterli.</>}
            </div>
          </div>
        </Card>

        <div className="flex flex-wrap items-center gap-3 mt-6">
          <Btn kind="primary" className="!min-h-[52px] !px-6 text-[17px]" onClick={start}><Ic n="Play" />Başla</Btn>
          {cloud?.enabled && !cloud.user && <Btn onClick={() => setLogin(v => !v)}><Ic n="LogIn" />Hesabım var, giriş yap</Btn>}
          <button className="underline text-mute hover:text-ink min-h-[44px]" onClick={onImport}>Başka cihazdan yedeğim var, onu yükle</button>
        </div>
        {cloud?.enabled && (login || cloud.user) && (
          <Card className="p-4 sm:p-5 mt-4">
            <h3 className="font-display font-extrabold text-[20px] mb-2">Hesabınla devam et</h3>
            {cloud.user && <p className="text-[14px] text-mute mb-2">Giriş yapıldı. Bu hesapta kayıtlı ilerleme varsa birkaç saniye içinde yüklenir; yoksa yukarıdan planını kurup <b>Başla</b>’ya bas.</p>}
            <CloudCard cloud={cloud} toast={toast} compact />
          </Card>
        )}
      </div>
    </div>
  );
};

/* =========================================================
   YEDEK HATIRLATICISI — son yedekten (ya da başlangıçtan) 7 gün geçtiyse
   ========================================================= */
export const backupDue = (data, cloud) => {
  if (!data.profile?.onboarded) return false;
  /* Bulut hesabıyla eşitleniyorsa ayrıca dosya yedeği hatırlatmaya gerek yok */
  if (cloud?.user && ['synced', 'pending', 'syncing'].includes(cloud.status)) return false;
  const today = todayStr();
  const meta = data.meta || {};
  if (meta.backupSnoozeUntil && meta.backupSnoozeUntil > today) return false;
  const from = meta.lastBackupAt || meta.createdAt || data.roadmap?.startedAt || today;
  const hasActivity = (data.practiceLog?.length || 0) + (data.writingExams?.length || 0) + Object.keys(data.grammarStats || {}).length + Object.keys(data.completed || {}).length > 0;
  return hasActivity && daysBetween(from, today) >= BACKUP_EVERY_DAYS;
};

export const BackupReminder = ({ data, update, onBackup, cloud }) => {
  if (!backupDue(data, cloud)) return null;
  const last = data.meta?.lastBackupAt;
  return (
    <div className="mb-4 rounded-xl border-2 border-accent bg-accentsoft p-3 sm:p-4 flex flex-wrap items-center gap-3" role="status">
      <Ic n="ShieldAlert" className="text-accent shrink-0" />
      <div className="flex-1 min-w-[220px] text-[15px]">
        <b>Yedek zamanı.</b> {last ? `Son yedeğin ${fmtDate(last)} tarihinde alındı.` : 'Henüz hiç yedek almadın.'} İlerlemen yalnızca bu tarayıcıda; bir dosya olarak indirirsen kaybolmaz.
      </div>
      <Btn kind="primary" onClick={onBackup}><Ic n="Download" />Şimdi yedekle</Btn>
      <button className="text-[14px] underline text-mute hover:text-ink min-h-[44px]" onClick={() => update(d => ({ ...d, meta: { ...(d.meta || {}), backupSnoozeUntil: addDays(3) } }))}>3 gün sonra hatırlat</button>
    </div>
  );
};

/* =========================================================
   AYARLAR SAYFASI
   ========================================================= */
export const SettingsPage = ({ data, update, toast, onBackup, onImport, cloud }) => {
  const p = data.profile;
  const [form, setForm] = useState({ name: p.name || '', targetBand: p.targetBand, examDate: p.examDate, level: p.level || 'A1', dailyMinutes: p.dailyMinutes || 30 });
  const [info, setInfo] = useState(null);
  const [confirm, setConfirm] = useState('');
  const refresh = () => storageInfo().then(setInfo);
  useEffect(() => { refresh(); }, []);
  const dirty = form.name !== (p.name || '') || form.targetBand !== p.targetBand || form.examDate !== p.examDate || form.level !== (p.level || 'A1') || form.dailyMinutes !== (p.dailyMinutes || 30);

  const save = () => {
    update(d => ({ ...d, profile: { ...d.profile, ...form, name: form.name.trim(), startStage: stageOfLevel(form.level) } }));
    toast('Profil kaydedildi');
  };
  const persist = async () => { const ok = await requestPersist(); toast(ok ? 'Depolama kalıcı yapıldı' : 'Tarayıcı kalıcı depolamayı onaylamadı; düzenli yedek almaya devam et'); refresh(); };
  const resetAll = () => {
    if (confirm.trim().toUpperCase() !== 'SIFIRLA') return;
    update(() => makeInitial());
    setConfirm('');
    toast('Tüm veriler silindi; karşılama ekranı açılıyor');
  };
  const last = data.meta?.lastBackupAt;

  return (
    <div className="space-y-5">
      <div><H2>Ayarlar</H2><p className="text-mute">Hedefini, sınav tarihini ve başlangıç seviyeni değiştir; verini güvenceye al.</p></div>

      <Card className="p-4 sm:p-6">
        <h3 className="font-display font-extrabold text-[22px] mb-4">Profil ve hedef</h3>
        <ProfileFields value={form} onChange={setForm} levelNote="Seviyeyi değiştirmek yalnızca yol haritasının hangi aşamadan başlayacağını belirler; tamamladığın görevler silinmez." />
        <div className="flex flex-wrap gap-2 mt-5">
          <Btn kind="primary" onClick={save} disabled={!dirty}><Ic n="Save" />Kaydet</Btn>
          {dirty && <Btn onClick={() => setForm({ name: p.name || '', targetBand: p.targetBand, examDate: p.examDate, level: p.level || 'A1', dailyMinutes: p.dailyMinutes || 30 })}>Vazgeç</Btn>}
        </div>
      </Card>

      <InstallCard toast={toast} />

      {cloud?.enabled && (
        <Card className="p-4 sm:p-6">
          <h3 className="font-display font-extrabold text-[22px] mb-2">Bulut hesabı</h3>
          <CloudCard cloud={cloud} toast={toast} />
        </Card>
      )}

      <Card className="p-4 sm:p-6">
        <h3 className="font-display font-extrabold text-[22px] mb-1">Verilerin güvende mi?</h3>
        <p className="text-[14px] text-mute mb-4">{cloud?.user ? 'İlerleme bu tarayıcıda ve bulut hesabında saklanır. Ek güvence için:' : 'Tüm ilerleme bu tarayıcıda saklanır; sunucuya gönderilmez. Kaybetmemek için iki önlem:'}</p>
        <ul className="space-y-3">
          <li className="flex flex-wrap items-center gap-3">
            <Ic n="HardDrive" className="text-accent shrink-0" />
            <div className="flex-1 min-w-[220px]">
              <div className="font-semibold">Kalıcı depolama {info?.persisted ? <Pill tone="ok">açık</Pill> : <Pill>kapalı</Pill>}</div>
              <div className="text-[13px] text-mute">Açıkken tarayıcı, yer darlığında bu sitenin verisini kendiliğinden silmez.{info ? ` Kullanılan alan: ${fmtBytes(info.usage)}.` : ''}</div>
            </div>
            {!info?.persisted && <Btn onClick={persist}><Ic n="Lock" />Kalıcı yap</Btn>}
          </li>
          <li className="flex flex-wrap items-center gap-3">
            <Ic n="Download" className="text-accent shrink-0" />
            <div className="flex-1 min-w-[220px]">
              <div className="font-semibold">JSON yedeği</div>
              <div className="text-[13px] text-mute">{last ? `Son yedek: ${fmtDate(last)}.` : 'Henüz yedek alınmadı.'} Haftada bir yedek almanı hatırlatırız. Başka cihaza geçerken yedeği orada yükle.</div>
            </div>
            <Btn kind="primary" onClick={onBackup}><Ic n="Download" />Yedekle</Btn>
            <Btn onClick={onImport}><Ic n="Upload" />Yedek yükle</Btn>
          </li>
        </ul>
        <p className="text-[13px] text-mute mt-4">Not: iPhone/iPad’de Safari, uzun süre açılmayan sitelerin verisini silebilir. Siteyi “Ana Ekrana Ekle” ile uygulama gibi kullanmak ve düzenli yedek almak bu riski azaltır.</p>
      </Card>

      <Card className="p-4 sm:p-6 border-accent">
        <h3 className="font-display font-extrabold text-[22px] mb-1">Sıfırdan başla</h3>
        <p className="text-[14px] text-mute mb-3">Bu tarayıcıdaki tüm ilerleme, sınavlar, kelimeler ve eklenen içerikler silinir; karşılama ekranı yeniden açılır. Geri alınamaz; önce yedek almanı öneririz. (PDF kitaplığındaki dosyalar ayrı tutulur ve silinmez.){cloud?.user ? ' Hesaba giriş yaptığın için buluttaki veri de sıfırlanır.' : ''}</p>
        <div className="flex flex-wrap items-end gap-2">
          <div className="min-w-[220px]"><Label htmlFor="reset-confirm">Onaylamak için SIFIRLA yaz</Label><Input id="reset-confirm" value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="SIFIRLA" autoComplete="off" /></div>
          <Btn kind="danger" onClick={resetAll} disabled={confirm.trim().toUpperCase() !== 'SIFIRLA'}><Ic n="Trash2" />Tüm verileri sil</Btn>
        </div>
      </Card>
    </div>
  );
};
