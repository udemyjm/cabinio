-- À exécuter dans l'éditeur SQL de Supabase.
create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  profession text not null check (profession in ('avocat', 'expert-comptable', 'autre')),
  created_at timestamptz not null default now()
);

create unique index if not exists waitlist_email_lower_idx
  on public.waitlist (lower(email));

-- RLS activée sans politique : seul le serveur (clé service_role) peut écrire.
alter table public.waitlist enable row level security;
