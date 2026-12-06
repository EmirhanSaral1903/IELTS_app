-- IELTS Hazırlık Masası · bulut senkronizasyonu
-- Supabase → SQL Editor → New query → bu dosyanın tamamını yapıştır → Run
-- Her kullanıcının tüm uygulama verisi tek satırda (jsonb) tutulur.
-- Row Level Security: herkes yalnızca kendi satırını okuyup yazabilir.

create table if not exists public.user_data (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.user_data enable row level security;

-- Yeni Supabase projeleri SQL ile açılan tablolara Data API erişimini otomatik vermez: giriş yapmış kullanıcıya izin ver
-- (hangi satırlara erişebileceğini aşağıdaki RLS kuralları sınırlar; anonim kullanıcıya hiç izin yok)
grant select, insert, update, delete on public.user_data to authenticated;
revoke all on public.user_data from anon;

drop policy if exists "kendi verisini okur" on public.user_data;
create policy "kendi verisini okur" on public.user_data
  for select using (auth.uid() = user_id);

drop policy if exists "kendi verisini ekler" on public.user_data;
create policy "kendi verisini ekler" on public.user_data
  for insert with check (auth.uid() = user_id);

drop policy if exists "kendi verisini günceller" on public.user_data;
create policy "kendi verisini günceller" on public.user_data
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "kendi verisini siler" on public.user_data;
create policy "kendi verisini siler" on public.user_data
  for delete using (auth.uid() = user_id);

-- updated_at her yazımda sunucu saatiyle güncellenir (cihaz saatleri farklı olsa bile sıralama doğru kalır)
create or replace function public.touch_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists user_data_touch on public.user_data;
create trigger user_data_touch
  before insert or update on public.user_data
  for each row execute function public.touch_updated_at();

-- =========================================================
-- AI Writing puanlaması: kullanıcı başına günlük kullanım sayacı
-- (Vercel'deki /api/score-writing fonksiyonu her puanlamada bump_ai_usage() çağırır
--  ve dönen sayı günlük sınırı aşıyorsa isteği reddeder.)
-- Kullanıcı sayacını yalnızca okuyabilir; artırma yalnızca fonksiyonla, azaltma hiç yapılamaz.
-- =========================================================
create table if not exists public.ai_usage (
  user_id uuid not null references auth.users (id) on delete cascade,
  day     date not null,
  count   integer not null default 0,
  primary key (user_id, day)
);

alter table public.ai_usage enable row level security;
grant select on public.ai_usage to authenticated;
revoke all on public.ai_usage from anon;

drop policy if exists "kendi ai kullanımını okur" on public.ai_usage;
create policy "kendi ai kullanımını okur" on public.ai_usage
  for select using (auth.uid() = user_id);

create or replace function public.bump_ai_usage() returns integer
language plpgsql security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  today date := (now() at time zone 'utc')::date;
  n integer;
begin
  if uid is null then
    raise exception 'not authenticated';
  end if;
  insert into public.ai_usage (user_id, day, count) values (uid, today, 1)
  on conflict (user_id, day) do update set count = public.ai_usage.count + 1
  returning count into n;
  return n;
end $$;

revoke all on function public.bump_ai_usage() from public, anon;
grant execute on function public.bump_ai_usage() to authenticated;
