/* TodayPlan.jsx — Dashboard'un en üstündeki "Bugün" kartı:
   günlük plan (kelime tekrarı, grammar, reading, writing), çalışma serisi ve haftalık süre hedefi */
import React from 'react';
import { Ic, Btn, Card } from '../lib/core.jsx';
import { ALL_READING, READING_LEVELS } from '../data/reading/index.js';
import { reviewQueue, dueMistakes, dayStats, isActiveDay, streakOf, weekDays, today, plusDays, dayStr } from '../lib/srs.js';
import { activeMistakes } from './Mistakes.jsx';
import { NEW_PER_DAY } from './VocabBook.jsx';

export const GRAMMAR_DAILY = 15;
const DAY_NAMES = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];

/* Seviyene uygun, henüz çözmediğin ilk Reading pasajı (o seviyede hepsi çözüldüyse bir üst seviye) */
const suggestReading = (data) => {
  const solved = new Set((data.practiceLog || []).filter(p => p.kind === 'reading').map(p => p.setId));
  const start = Math.max(0, READING_LEVELS.indexOf(data.profile?.level || 'A1'));
  for (let i = start; i < READING_LEVELS.length; i++) {
    const s = ALL_READING.find(x => x.lv === READING_LEVELS[i] && !solved.has(x.id));
    if (s) return s;
  }
  return ALL_READING.find(x => !solved.has(x.id)) || null;
};

const Task = ({ done, optional, icon, title, detail, action, onClick }) => (
  <li className="flex items-center gap-3 py-2.5">
    <span className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${done ? 'bg-ok text-white' : optional ? 'bg-soft text-mute' : 'bg-soft'}`} aria-hidden="true">
      <Ic n={done ? 'Check' : icon} size={18} />
    </span>
    <div className="flex-1 min-w-0">
      <div className={`font-semibold leading-tight ${done ? 'line-through decoration-2 text-mute' : ''}`}>{title}</div>
      <div className="text-[13px] text-mute leading-snug">{detail}</div>
    </div>
    {onClick && <Btn className="!min-h-[38px] text-[14px] shrink-0" kind={done ? undefined : 'ink'} onClick={onClick}>{action}</Btn>}
    <span className="sr-only">{done ? 'tamamlandı' : 'yapılmadı'}</span>
  </li>
);

/* Haftalık çubuk grafik: günlük aktif dakika, kesikli çizgi = günlük hedef */
const WeekBars = ({ data, goal }) => {
  const days = weekDays();
  const t = today();
  const stats = days.map(d => ({ d, ...dayStats(data, d) }));
  const max = Math.max(goal * 1.25, ...stats.map(s => s.min));
  const H = 96;
  return (
    <div>
      <div className="relative" style={{ height: H }}>
        <div className="absolute left-0 right-0 border-t-2 border-dashed border-ink/40" style={{ bottom: `${goal / max * 100}%` }} aria-hidden="true" />
        <div className="absolute inset-0 grid grid-cols-7 gap-1.5 items-end">
          {stats.map((s, i) => {
            const future = s.d > t;
            const h = s.min ? Math.max(4, s.min / max * H) : 0;
            const label = `${DAY_NAMES[i]} ${new Date(s.d + 'T00:00:00').toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' })}: ${s.min} dk${s.cards ? ` · ${s.cards} kart` : ''}${s.mist ? ` · ${s.mist} hata tekrarı` : ''}${s.grammar ? ` · ${s.grammar} grammar sorusu` : ''}${s.reading ? ` · ${s.reading} reading` : ''}${s.writing ? ` · ${s.writing} writing` : ''}${s.speaking ? ` · ${s.speaking} speaking` : ''}${s.listening ? ` · ${s.listening} listening` : ''}`;
            return (
              <div key={s.d} className="relative h-full flex flex-col justify-end items-center group" title={label}>
                {s.min > 0 && <span className="text-[11px] tabular-nums text-mute mb-0.5">{s.min}</span>}
                <div className={`w-full max-w-[28px] rounded-t ${s.d === t ? 'bg-accent' : s.min >= goal ? 'bg-ink' : 'bg-ink/45'}`} style={{ height: h }} />
                {!s.min && !future && isActiveDay(s) && <span className="w-2 h-2 rounded-full bg-ink mb-0.5" />}
              </div>
            );
          })}
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1.5 mt-1 border-t border-line pt-1">
        {stats.map((s, i) => <span key={s.d} className={`text-center text-[12px] ${s.d === t ? 'font-bold text-ink' : 'text-mute'}`}>{DAY_NAMES[i]}</span>)}
      </div>
    </div>
  );
};

export const TodayCard = ({ data, go }) => {
  const t = today();
  const st = dayStats(data, t);
  const goal = data.profile?.dailyMinutes || 30;
  const streak = streakOf(data);
  const activeToday = isActiveDay(st);
  const weekMin = weekDays().reduce((a, d) => a + dayStats(data, d).min, 0);

  const q = reviewQueue(data.vocab, NEW_PER_DAY);
  const vocabDone = q.all.length === 0 && (st.cards > 0 || data.vocab.length > 0);
  const nextDue = data.vocab.filter(v => v.box > 0 && v.due > t).map(v => v.due).sort()[0];

  const mistakesActive = activeMistakes(data);
  const mistakesDue = dueMistakes(mistakesActive).length;
  const reading = suggestReading(data);
  const lastWriting = (data.writingExams || []).map(e => e.date || (e.ts ? dayStr(new Date(e.ts)) : '')).filter(Boolean).sort().pop();
  const writingRecent = lastWriting && lastWriting >= plusDays(-2);

  const tasks = [
    {
      key: 'vocab', icon: 'Repeat', done: vocabDone,
      title: 'Kelime tekrarı',
      detail: q.all.length ? `${q.due.length ? `${q.due.length} kartın zamanı geldi` : ''}${q.due.length && q.fresh.length ? ' + ' : ''}${q.fresh.length ? `${q.fresh.length} yeni kart` : ''}` : st.cards ? `Bugün ${st.cards} kart tekrar ettin${nextDue ? ` · sıradaki tekrar ${new Date(nextDue + 'T00:00:00').toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' })}` : ''}` : 'Bugün tekrar edilecek kart yok',
      action: q.all.length ? `Başla (${q.all.length})` : 'Defter', onClick: () => go('vocab', q.all.length ? 'review' : undefined)
    },
    ...((mistakesActive.length || st.mist) ? [{
      key: 'mistakes', icon: 'AlertCircle', done: mistakesDue === 0,
      title: 'Hata tekrarı',
      detail: mistakesDue ? `Yanlış yaptığın ${mistakesDue} soru yeniden soruluyor` : st.mist ? `Bugün ${st.mist} hatayı tekrar ettin` : 'Bugün tekrar edilecek hata yok',
      action: mistakesDue ? `Başla (${mistakesDue})` : 'Defter', onClick: () => go('mistakes', mistakesDue ? 'review' : undefined)
    }] : []),
    {
      key: 'grammar', icon: 'Languages', done: st.grammar >= GRAMMAR_DAILY,
      title: `${GRAMMAR_DAILY} grammar sorusu`,
      detail: `Bugün ${Math.min(st.grammar, 999)}/${GRAMMAR_DAILY} soru`,
      action: 'Test çöz', onClick: () => go('grammar', 'grammar-test')
    },
    {
      key: 'reading', icon: 'BookOpen', done: st.reading > 0,
      title: 'Bir Reading pasajı',
      detail: st.reading > 0 ? `Bugün ${st.reading} pasaj çözdün` : reading ? `Öneri: ${reading.title} (${reading.lv})` : 'Tüm pasajları çözdün; birini tekrar et',
      action: st.reading > 0 ? 'Bir tane daha' : 'Aç', onClick: () => go('reading', st.reading > 0 ? undefined : reading?.id)
    },
    {
      key: 'writing', icon: 'PenLine', done: st.writing > 0, optional: !st.writing && writingRecent,
      title: writingRecent && !st.writing ? 'Writing (isteğe bağlı)' : 'Bir Writing görevi',
      detail: st.writing > 0 ? `Bugün ${st.writing} yazı teslim ettin` : writingRecent ? 'Son 3 günde yazdın; bugün atlayabilirsin' : lastWriting ? '3 günden uzun süredir yazmadın: bir Task 1 ya da Task 2 yaz' : 'İlk Task 1 ya da Task 2 yazını dene',
      action: 'Yaz', onClick: () => go('writing', 'exam')
    }
  ];
  const required = tasks.filter(x => !x.optional);
  const doneCount = required.filter(x => x.done).length;
  const pct = Math.min(100, Math.round(st.min / goal * 100));

  return (
    <Card className="p-4 sm:p-5">
      <div className="grid lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] gap-5">
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display font-extrabold text-[24px]">Bugünün planı</h3>
            <span className="text-[14px] text-mute">{new Date().toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long' })} · <b className="text-ink">{doneCount}/{required.length}</b> tamam</span>
          </div>
          <ul className="divide-y divide-line mt-1">
            {tasks.map(({ key, ...x }) => <Task key={key} {...x} />)}
          </ul>
        </div>

        <div className="lg:border-l lg:border-line lg:pl-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-soft p-3">
              <div className="text-[13px] font-semibold text-mute flex items-center gap-1"><Ic n="Flame" size={15} className={streak ? 'text-accent' : ''} />Çalışma serisi</div>
              <div className="font-display font-extrabold text-[32px] leading-none mt-1">{streak} <span className="text-[16px]">gün</span></div>
              <div className="text-[12px] text-mute mt-1 leading-snug">{activeToday ? 'Bugün sayıldı ✓' : streak ? 'Seriyi korumak için bugün çalış' : '5 dk çalış ya da bir görev bitir'}</div>
            </div>
            <div className="rounded-xl bg-soft p-3">
              <div className="text-[13px] font-semibold text-mute flex items-center gap-1"><Ic n="Timer" size={15} />Bugün</div>
              <div className="font-display font-extrabold text-[32px] leading-none mt-1">{st.min}<span className="text-[16px]"> / {goal} dk</span></div>
              <div className="h-2 rounded-full bg-card mt-2 overflow-hidden" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Günlük süre hedefi"><div className={`h-full ${pct >= 100 ? 'bg-ok' : 'bg-accent'}`} style={{ width: `${pct}%` }} /></div>
            </div>
          </div>
          <div>
            <div className="flex items-baseline justify-between gap-2 mb-2">
              <span className="text-[14px] font-semibold">Bu hafta</span>
              <span className="text-[13px] text-mute tabular-nums"><b className="text-ink">{weekMin}</b> / {goal * 7} dk {weekMin >= goal * 7 ? '· hedef tamam 🎉' : ''}</span>
            </div>
            <WeekBars data={data} goal={goal} />
            <p className="text-[12px] text-mute mt-2">Süre, uygulama açıkken ve sen etkileşimdeyken sayılır. Kesikli çizgi günlük hedefin; Ayarlar’dan değiştirebilirsin.</p>
          </div>
        </div>
      </div>
    </Card>
  );
};
