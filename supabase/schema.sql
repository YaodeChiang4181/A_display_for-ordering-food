-- 一起訂 MVP：使用 Supabase SQL Editor 執行一次。
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  placed_at timestamptz not null default now(),
  status text not null default 'submitted' check (status in ('submitted','cancelled')),
  total_amount integer not null check (total_amount >= 0),
  items jsonb not null check (jsonb_typeof(items) = 'array')
);

create table if not exists public.weekly_feedback (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  target_week_id text not null,
  status text not null check (status in ('submitted','skipped')),
  store_id text,
  store_name text,
  target_day text,
  item_name text,
  note varchar(120) not null default '',
  created_at timestamptz not null default now(),
  unique (user_id, target_week_id)
);

alter table public.orders enable row level security;
alter table public.weekly_feedback enable row level security;
revoke all on public.orders, public.weekly_feedback from anon, authenticated;
grant select, insert on public.orders to authenticated;
grant select, insert, update on public.weekly_feedback to authenticated;

drop policy if exists "Users read their orders" on public.orders;
create policy "Users read their orders" on public.orders for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "Users create their orders" on public.orders;
create policy "Users create their orders" on public.orders for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "Users manage their feedback" on public.weekly_feedback;
create policy "Users manage their feedback" on public.weekly_feedback for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

create index if not exists orders_user_placed_idx on public.orders (user_id, placed_at desc);
create index if not exists feedback_week_store_idx on public.weekly_feedback (target_week_id, store_id) where status = 'submitted';
