-- VK — Violão com Kaio
-- Execute no SQL Editor do projeto Supabase depois de criar o primeiro usuário
-- administrativo em Authentication > Users.
create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  id boolean primary key default true check (id = true),
  whatsapp text,
  address text,
  updated_at timestamptz not null default now()
);

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  age integer check (age is null or (age between 5 and 100)),
  level text not null default 'Iniciante',
  availability text not null,
  message text,
  status text not null default 'Novo' check (status in ('Novo','Em contato','Convertido','Arquivado')),
  created_at timestamptz not null default now()
);

create table if not exists public.students (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text,
  level text not null default 'Iniciante',
  status text not null default 'Ativo' check (status in ('Ativo','Inativo')),
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.teachers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text,
  email text,
  bio text,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references public.students(id) on delete set null,
  title text not null,
  starts_at timestamptz not null,
  duration_minutes integer not null default 50,
  status text not null default 'Agendada' check (status in ('Agendada','Concluída','Cancelada')),
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  description text not null,
  amount numeric(10,2) not null check (amount >= 0),
  due_date date not null,
  paid_at timestamptz,
  status text not null default 'Pendente' check (status in ('Pendente','Pago','Atrasado')),
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;
alter table public.site_settings enable row level security;
alter table public.leads enable row level security;
alter table public.students enable row level security;
alter table public.teachers enable row level security;
alter table public.lessons enable row level security;
alter table public.payments enable row level security;

-- Helper SECURITY DEFINER evita recursão na policy de admin_users.
create or replace function public.is_vk_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_users
    where user_id = auth.uid()
  );
$$;

revoke all on function public.is_vk_admin() from public;
grant execute on function public.is_vk_admin() to authenticated;

create policy "Admins read own admin record" on public.admin_users
for select to authenticated using (user_id = auth.uid());
create policy "Public can read public settings" on public.site_settings
for select to anon, authenticated using (true);
create policy "Admins manage settings" on public.site_settings
for all to authenticated using (public.is_vk_admin()) with check (public.is_vk_admin());

-- O visitante pode apenas enviar um lead. Não pode consultar os leads enviados.
create policy "Visitors can submit interest" on public.leads
for insert to anon, authenticated with check (
  length(trim(name)) between 2 and 120
  and length(trim(phone)) between 8 and 30
  and length(trim(availability)) between 2 and 120
);
create policy "Admins manage leads" on public.leads
for all to authenticated using (public.is_vk_admin()) with check (public.is_vk_admin());

create policy "Admins manage students" on public.students
for all to authenticated using (public.is_vk_admin()) with check (public.is_vk_admin());
create policy "Admins manage teachers" on public.teachers
for all to authenticated using (public.is_vk_admin()) with check (public.is_vk_admin());
create policy "Admins manage lessons" on public.lessons
for all to authenticated using (public.is_vk_admin()) with check (public.is_vk_admin());
create policy "Admins manage payments" on public.payments
for all to authenticated using (public.is_vk_admin()) with check (public.is_vk_admin());

grant insert on public.leads to anon, authenticated;
grant select, insert, update, delete on public.admin_users, public.site_settings, public.students, public.teachers, public.lessons, public.payments to authenticated;
grant select, update, delete on public.leads to authenticated;
grant select on public.site_settings to anon;

-- Criação do primeiro administrador (execute uma vez):
-- 1. Crie seu usuário com e-mail e senha em Authentication > Users.
-- 2. Copie o UUID desse usuário.
-- 3. Execute a linha abaixo substituindo o UUID.
-- insert into public.admin_users (user_id) values ('UUID-DO-SEU-USUARIO');
-- Nunca coloque senha ou chave service_role no código do site.