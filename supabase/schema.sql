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
