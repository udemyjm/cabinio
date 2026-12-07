-- Génération IA : journal des appels et quota quotidien.
-- À exécuter après app.sql. Aucune note ni aucun texte n'est stocké ici.

create table if not exists public.ai_generations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create index if not exists ai_generations_user_created_idx on public.ai_generations (user_id, created_at desc);
create index if not exists ai_generations_created_idx on public.ai_generations (created_at desc);

-- RLS sans règle : seule la clé serveur (service_role) accède à la table.
alter table public.ai_generations enable row level security;
revoke all on public.ai_generations from anon, authenticated;

-- Réserve une génération de façon atomique, sur 24 heures glissantes.
create or replace function public.reserve_generation(p_user uuid, p_user_limit int, p_global_limit int)
returns table (status text, generation_id uuid, remaining int)
language plpgsql
set search_path = ''
as $$
declare
  v_since timestamptz := now() - interval '24 hours';
  v_user int;
  v_global int;
  v_id uuid;
begin
  perform pg_advisory_xact_lock(hashtext('public.reserve_generation'));

  select count(*) into v_user from public.ai_generations g where g.user_id = p_user and g.created_at > v_since;
  if v_user >= p_user_limit then
    return query select 'user_limit'::text, null::uuid, 0;
    return;
  end if;

  select count(*) into v_global from public.ai_generations g where g.created_at > v_since;
  if v_global >= p_global_limit then
    return query select 'global_limit'::text, null::uuid, p_user_limit - v_user;
    return;
  end if;

  insert into public.ai_generations (user_id) values (p_user) returning id into v_id;
  return query select 'ok'::text, v_id, p_user_limit - v_user - 1;
end;
$$;

revoke all on function public.reserve_generation(uuid, int, int) from public, anon, authenticated;
grant execute on function public.reserve_generation(uuid, int, int) to service_role;
