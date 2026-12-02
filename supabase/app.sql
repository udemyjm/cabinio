-- Espace compte : dossiers (affaires) et documents (historique).
-- À exécuter dans l'éditeur SQL de Supabase, après schema.sql.

create table if not exists public.dossiers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 200),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  dossier_id uuid not null references public.dossiers (id) on delete cascade,
  type text not null check (type in ('compte-rendu', 'mail-suivi', 'courrier')),
  title text not null check (char_length(title) between 1 and 200),
  notes text not null default '' check (char_length(notes) <= 50000),
  content text not null default '' check (char_length(content) <= 50000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists dossiers_user_updated_idx on public.dossiers (user_id, updated_at desc);
create index if not exists documents_dossier_created_idx on public.documents (dossier_id, created_at desc);

alter table public.dossiers enable row level security;
alter table public.documents enable row level security;

-- Chaque utilisateur ne voit et ne modifie que ses propres lignes.
drop policy if exists "dossiers : propriétaire" on public.dossiers;
create policy "dossiers : propriétaire" on public.dossiers
  for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

drop policy if exists "documents : propriétaire" on public.documents;
create policy "documents : propriétaire" on public.documents
  for all to authenticated
  using (user_id = (select auth.uid()))
  with check (
    user_id = (select auth.uid())
    and exists (
      select 1 from public.dossiers d
      where d.id = dossier_id and d.user_id = (select auth.uid())
    )
  );
