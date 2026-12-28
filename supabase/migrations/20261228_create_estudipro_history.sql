create table if not exists public.estudipro_history (
    user_id uuid primary key references auth.users(id) on delete cascade,
    historial jsonb not null default '[]'::jsonb,
    constraint estudipro_history_historial_is_array
        check (jsonb_typeof(historial) = 'array')
);

alter table public.estudipro_history enable row level security;

drop policy if exists "estudipro_history_select_own" on public.estudipro_history;
create policy "estudipro_history_select_own"
on public.estudipro_history
for select
to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "estudipro_history_insert_own" on public.estudipro_history;
create policy "estudipro_history_insert_own"
on public.estudipro_history
for insert
to authenticated
with check ((select auth.uid()) = user_id);

drop policy if exists "estudipro_history_update_own" on public.estudipro_history;
create policy "estudipro_history_update_own"
on public.estudipro_history
for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

grant select, insert, update on table public.estudipro_history to authenticated;
