/* Profile.jsx — karşılama ekranı (ilk açılış), Ayarlar sayfası ve yedek hatırlatıcısı
   Her kullanıcının verisi yalnızca kendi tarayıcısında tutulur; bu dosya ilk kurulumu,
   hedeflerin sonradan düzenlenmesini ve verinin kaybolmaması için önlemleri içerir. */
import React, { useEffect, useState } from 'react';
import { START_LEVELS, stageOfLevel, makeInitial, todayStr, addDays, parseLocal, fmtDate, fmtBand, Ic, Btn, Card, H2, Label, Input, Select, Pill } from '../lib/core.jsx';
import { storageInfo, requestPersist, fmtBytes } from '../lib/pdf.js';

const BANDS = []; for (let b = 9; b >= 4; b -= 0.5) BANDS.push(b);
export const BACKUP_EVERY_DAYS = 7;
const daysBetween = (a, b) => Math.round((parseLocal(b) - parseLocal(a)) / 86400000);

/* Ortak profil formu: ad, hedef band, sınav tarihi, başlangıç seviyesi */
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
   KARŞILAMA EKRANI — profile.onboarded false iken tam ekran gösterilir
   ========================================================= */
export const Onboarding = ({ data, update, onImport }) => {
  const [form, setForm] = useState({ name: data.profile.name || '', targetBand: data.profile.targetBand || 7, examDate: data.profile.examDate || addDays(90), level: data.profile.level || 'A1' });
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
          <span className="w-11 h-11 rounded-lg bg-accent text-white grid place-items-center font-display font-extrabold text-[24px]">9</span>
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
              Başka cihaza geçerken yedeği orada <b>JSON Yükle</b> ile açman yeterli.
            </div>
          </div>
        </Card>

        <div className="flex flex-wrap items-center gap-3 mt-6">
          <Btn kind="primary" className="!min-h-[52px] !px-6 text-[17px]" onClick={start}><Ic n="Play" />Başla</Btn>
          <button className="underline text-mute hover:text-ink min-h-[44px]" onClick={onImport}>Başka cihazdan yedeğim var, onu yükle</button>
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   YEDEK HATIRLATICISI — son yedekten (ya da başlangıçtan) 7 gün geçtiyse
   ========================================================= */
export const backupDue = (data) => {
  if (!data.profile?.onboarded) return false;
  const today = todayStr();
  const meta = data.meta || {};
  if (meta.backupSnoozeUntil && meta.backupSnoozeUntil > today) return false;
  const from = meta.lastBackupAt || meta.createdAt || data.roadmap?.startedAt || today;
  const hasActivity = (data.practiceLog?.length || 0) + (data.writingExams?.length || 0) + Object.keys(data.grammarStats || {}).length + Object.keys(data.completed || {}).length > 0;
  return hasActivity && daysBetween(from, today) >= BACKUP_EVERY_DAYS;
};

export const BackupReminder = ({ data, update, onBackup }) => {
  if (!backupDue(data)) return null;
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
export const SettingsPage = ({ data, update, toast, onBackup, onImport }) => {
  const p = data.profile;
  const [form, setForm] = useState({ name: p.name || '', targetBand: p.targetBand, examDate: p.examDate, level: p.level || 'A1' });
  const [info, setInfo] = useState(null);
  const [confirm, setConfirm] = useState('');
  const refresh = () => storageInfo().then(setInfo);
  useEffect(() => { refresh(); }, []);
  const dirty = form.name !== (p.name || '') || form.targetBand !== p.targetBand || form.examDate !== p.examDate || form.level !== (p.level || 'A1');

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
          {dirty && <Btn onClick={() => setForm({ name: p.name || '', targetBand: p.targetBand, examDate: p.examDate, level: p.level || 'A1' })}>Vazgeç</Btn>}
        </div>
      </Card>

      <Card className="p-4 sm:p-6">
        <h3 className="font-display font-extrabold text-[22px] mb-1">Verilerin güvende mi?</h3>
        <p className="text-[14px] text-mute mb-4">Tüm ilerleme bu tarayıcıda saklanır; sunucuya gönderilmez. Kaybetmemek için iki önlem:</p>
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
        <p className="text-[14px] text-mute mb-3">Bu tarayıcıdaki tüm ilerleme, sınavlar, kelimeler ve eklenen içerikler silinir; karşılama ekranı yeniden açılır. Geri alınamaz; önce yedek almanı öneririz. (PDF kitaplığındaki dosyalar ayrı tutulur ve silinmez.)</p>
        <div className="flex flex-wrap items-end gap-2">
          <div className="min-w-[220px]"><Label htmlFor="reset-confirm">Onaylamak için SIFIRLA yaz</Label><Input id="reset-confirm" value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="SIFIRLA" autoComplete="off" /></div>
          <Btn kind="danger" onClick={resetAll} disabled={confirm.trim().toUpperCase() !== 'SIFIRLA'}><Ic n="Trash2" />Tüm verileri sil</Btn>
        </div>
      </Card>
    </div>
  );
};
