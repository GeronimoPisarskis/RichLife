-- RichLife: Esquema de Supabase para Play Store (Auth + Perfil + RLS + Eliminación de cuenta)
-- Ejecutá este script en el SQL Editor de tu proyecto Supabase.

-- 1. Perfil público/privado por usuario (se crea automáticamente al registrarse con Email o Google)
create table if not exists public.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  email text,
  full_name text,
  currency text default 'USD',
  language text default 'es',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. Tablas financieras personales
create table if not exists public.transactions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  type text not null check (type in ('income', 'expense')),
  amount numeric not null,
  category text,
  description text,
  date timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table if not exists public.dreams (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  target_amount numeric not null default 0,
  current_amount numeric not null default 0,
  monthly_contribution numeric not null default 0,
  description text,
  created_at timestamptz not null default now()
);

create table if not exists public.goals (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  target_amount numeric not null default 0,
  current_amount numeric not null default 0,
  monthly_contribution numeric not null default 0,
  description text,
  created_at timestamptz not null default now()
);

create table if not exists public.credits (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  total_amount numeric not null default 0,
  paid_amount numeric not null default 0,
  remaining_months integer not null default 0,
  monthly_payment numeric not null default 0,
  start_date timestamptz not null default now(),
  description text,
  created_at timestamptz not null default now()
);

-- 3. Índices para consultas rápidas por usuario
create index if not exists idx_transactions_user_date on public.transactions (user_id, date desc);
create index if not exists idx_dreams_user on public.dreams (user_id);
create index if not exists idx_goals_user on public.goals (user_id);
create index if not exists idx_credits_user on public.credits (user_id);

-- 4. Row Level Security (aislamiento total entre usuarios)
alter table public.profiles enable row level security;
alter table public.transactions enable row level security;
alter table public.dreams enable row level security;
alter table public.goals enable row level security;
alter table public.credits enable row level security;

drop policy if exists "Users manage own profile" on public.profiles;
create policy "Users manage own profile" on public.profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "Users manage own transactions" on public.transactions;
create policy "Users manage own transactions" on public.transactions
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "Users manage own dreams" on public.dreams;
create policy "Users manage own dreams" on public.dreams
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "Users manage own goals" on public.goals;
create policy "Users manage own goals" on public.goals
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "Users manage own credits" on public.credits;
create policy "Users manage own credits" on public.credits
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);


-- 7. Eliminación segura de cuenta por el propio usuario (requisito Play Store)
create or replace function public.delete_user_account()
returns void
language plpgsql
security definer set search_path = public
as $$
declare
  current_uid uuid := auth.uid();
begin
  if current_uid is null then
    raise exception 'Not authenticated';
  end if;
  delete from auth.users where id = current_uid;
end;
$$;

revoke all on function public.delete_user_account() from public;
grant execute on function public.delete_user_account() to authenticated;
