# Projeto Final Mobile II — Achados & Perdidos (Aluno 10)

## 1. Situação-Problema
Garrafas, carregadores e documentos esquecidos nas bancadas dificilmente retornam aos donos por falta de divulgação centralizada.

## 2. Escopo Obrigatório do MVP
- **Autenticação:** Login e Cadastro via Supabase Auth
- **Banco de Dados (CRUD):** Persistência no PostgreSQL (Supabase)
- **Recurso Nativo (Capacitor):** Câmera + Notificações (@capacitor/camera & @capacitor/local-notifications)

## 3. Jornada de Telas (Mobile-First)
1. Login
2. Mural de Objetos
3. Cadastrar Objeto + Alerta

## 4. Modelagem SQL Inicial
```sql
create table objetos_encontrados (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users not null,
  objeto text not null,
  local_encontrado text not null,
  foto_base64 text,
  devolvido boolean default false
);
```
O SQL completo, com RLS, está em `supabase/schema.sql`.

## 5. Checklist Aula 17 (Kickoff)
- [x] Protótipo das telas principais desenhado (Thumb Zone)
- [x] Projeto React + Vite + Tailwind + Capacitor inicializado
- [x] Repositório `mvp-aluno10-achados-perdidos` público e sincronizado no GitHub

## Stack
React + Vite, Tailwind CSS v4, Capacitor (Android), Supabase.

## Como rodar
```bash
npm install
cp .env.example .env   # preencha com a URL e a anon key do Supabase
npm run dev            # navegador
npm run cap:sync       # build + sincroniza com o Android
```
O APK é gerado na nuvem pelo GitHub Actions (`.github/workflows/build-apk.yml`).
Em Settings > Secrets and variables > Actions, crie `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`.
