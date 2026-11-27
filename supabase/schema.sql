create table objetos_encontrados (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users not null,
  objeto text not null,
  local_encontrado text not null,
  foto_base64 text,
  devolvido boolean default false
);

alter table objetos_encontrados enable row level security;

-- Todos os usuários logados veem o mural
create policy "ler mural" on objetos_encontrados
  for select to authenticated using (true);

-- Cada usuário só cria/edita/apaga os próprios registros
create policy "inserir proprio" on objetos_encontrados
  for insert to authenticated with check (auth.uid() = user_id);

create policy "editar proprio" on objetos_encontrados
  for update to authenticated using (auth.uid() = user_id);

create policy "apagar proprio" on objetos_encontrados
  for delete to authenticated using (auth.uid() = user_id);

-- OPCIONAL (recomendado): data de cadastro para ordenar o mural do mais novo pro mais antigo
alter table objetos_encontrados add column if not exists created_at timestamptz default now();
