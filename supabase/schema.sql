-- Run once in the Supabase SQL Editor. Only the authenticated owner can read or append events.
create table if not exists public.study_events (
 id uuid primary key,
 user_id uuid not null references auth.users(id) on delete cascade,
 kind text not null check (kind in ('read','attempt','bookmark','card')),
 target text not null check (length(target) between 1 and 199),
 value text not null check (length(value) < 100),
 at timestamptz not null,
 created_at timestamptz not null default now(),
 constraint valid_event_value check (
   (kind='read' and value='done') or
   (kind='bookmark' and value in ('on','off')) or
   (kind in ('attempt','card') and value in ('correct','wrong'))
 )
);
create index if not exists study_events_user on public.study_events(user_id);
alter table public.study_events enable row level security;
revoke all on public.study_events from anon, authenticated;
grant select, insert on public.study_events to authenticated;
drop policy if exists "read_own_events" on public.study_events;
create policy "read_own_events" on public.study_events for select to authenticated using ((select auth.uid())=user_id);
drop policy if exists "append_own_events" on public.study_events;
create policy "append_own_events" on public.study_events for insert to authenticated with check ((select auth.uid())=user_id);
-- No UPDATE/DELETE grant or policy. Records are immutable; ID conflicts are ignored.
