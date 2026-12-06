-- Bulut eşitlemesini daha önce kurduysan yalnızca bu dosyayı çalıştır:
-- Supabase → SQL Editor → New query → yapıştır → Run
-- (schema.sql dosyasının sonundaki "AI Writing puanlaması" bölümüyle aynıdır.)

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
