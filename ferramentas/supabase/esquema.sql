-- Zênite: tabela onde fica o progresso de cada aluno com conta.
-- Rodar uma vez no Supabase: SQL Editor → New query → colar tudo → Run.
-- Pode rodar de novo sem problema (não apaga nada).

create table if not exists public.progresso (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  doc        jsonb not null,                 -- o documento D da Store (docs/CONTRATOS.md §3)
  atualizado timestamptz not null default now(),
  aparelho   text                            -- último aparelho que enviou (só informativo)
);

-- Cada aluno só enxerga e altera a própria linha.
alter table public.progresso enable row level security;

drop policy if exists "progresso: ler o meu" on public.progresso;
create policy "progresso: ler o meu" on public.progresso
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "progresso: criar o meu" on public.progresso;
create policy "progresso: criar o meu" on public.progresso
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "progresso: alterar o meu" on public.progresso;
create policy "progresso: alterar o meu" on public.progresso
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

grant select, insert, update on public.progresso to authenticated;
revoke all on public.progresso from anon;
