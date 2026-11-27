<div align="center">

<img src="docs/icone-app.png" alt="Ícone do app Achados & Perdidos" width="110" />

# Achados & Perdidos

**Projeto Final — Mobile II · Aluno 10**
App mobile para divulgar objetos esquecidos nas bancadas e devolvê-los aos donos.

![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-4-38bdf8?logo=tailwindcss&logoColor=white)
![Capacitor](https://img.shields.io/badge/Capacitor-8-119eff?logo=capacitor&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Auth%20%2B%20DB-3ecf8e?logo=supabase&logoColor=white)

</div>

---

## 📱 Telas

<div align="center">

| Login | Mural de objetos | Cadastrar objeto |
| :---: | :---: | :---: |
| <img src="docs/telas/01-login.png" width="230" /> | <img src="docs/telas/02-mural.png" width="230" /> | <img src="docs/telas/03-cadastrar.png" width="230" /> |

</div>

## 🎯 Situação-Problema

Garrafas, carregadores e documentos esquecidos nas bancadas dificilmente retornam aos donos por falta de divulgação centralizada.

**A solução:** um mural no celular onde qualquer aluno fotografa o que achou, diz onde encontrou e avisa a turma. Quando o dono aparece, o objeto é marcado como devolvido.

## ✅ Escopo do MVP

| Requisito | Como foi feito |
| --- | --- |
| **Autenticação** | Login e cadastro com Supabase Auth (e-mail e senha), sessão mantida ao reabrir o app |
| **CRUD (PostgreSQL)** | Cadastrar, listar, marcar como devolvido e excluir na tabela `objetos_encontrados`, protegida por RLS |
| **Recurso nativo** | Câmera (`@capacitor/camera`) e notificação local (`@capacitor/local-notifications`) |

### Funcionalidades
- Mural com filtros: **Todos**, **Sem dono** e **Devolvidos**
- Foto do objeto salva em base64 (reduzida para ~800 px antes de enviar)
- Notificação local ao cadastrar um objeto
- Cada usuário só edita e exclui os **próprios** objetos
- Interface mobile-first, com os botões principais na zona do polegar

## 🗺️ Jornada de Telas

```
Login / Cadastro  →  Mural de Objetos  →  Cadastrar Objeto (câmera + alerta)
                          ↑___________________________|
```

## 🗄️ Modelagem SQL

```sql
create table objetos_encontrados (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users not null,
  objeto text not null,
  local_encontrado text not null,
  foto_base64 text,
  devolvido boolean default false,
  created_at timestamptz default now()
);
```

O script completo, com as políticas de RLS, está em [`supabase/schema.sql`](supabase/schema.sql).

| Política | Quem pode |
| --- | --- |
| Ler | Qualquer usuário logado |
| Inserir, editar e apagar | Somente o dono do registro (`auth.uid() = user_id`) |

## 🧰 Stack

| Camada | Tecnologia |
| --- | --- |
| Interface | React + Vite |
| Estilo | Tailwind CSS v4 |
| Nativo (Android) | Capacitor |
| Backend | Supabase (Auth + PostgreSQL) |
| Build do APK | GitHub Actions |

## 📂 Estrutura

```
├── android/                 # projeto Android gerado pelo Capacitor
├── docs/                    # prints e ícone usados neste README
├── supabase/schema.sql      # tabela + RLS
├── src/
│   ├── lib/
│   │   ├── supabase.js      # cliente Supabase
│   │   └── nativo.js        # câmera e notificações (Capacitor)
│   ├── screens/             # Login, Mural, Cadastrar
│   ├── components/Icons.jsx
│   └── App.jsx              # sessão e navegação entre telas
└── .github/workflows/build-apk.yml
```

## 🚀 Como rodar

```bash
git clone https://github.com/SEU-USUARIO/mvp-aluno10-achados-perdidos.git
cd mvp-aluno10-achados-perdidos
npm install
cp .env.example .env     # preencha com a URL e a anon key do Supabase
npm run dev
```

> Depois de criar ou editar o `.env`, pare o `npm run dev` e rode de novo.

**Configurar o Supabase**
1. Crie um projeto no [Supabase](https://supabase.com).
2. Rode o conteúdo de `supabase/schema.sql` no **SQL Editor**.
3. Para testar sem confirmar e-mail: *Authentication → Providers → Email → desligar "Confirm email"*.

## 🤖 Gerando o APK

O APK é compilado na nuvem pelo GitHub Actions, sem precisar do Android Studio.

1. No repositório: *Settings → Secrets and variables → Actions* e crie `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`.
2. Vá em *Actions → Build APK → Run workflow*.
3. Ao terminar, baixe o `app-debug` em **Artifacts**.

Para testar no celular com Android Studio: `npm run cap:sync` e depois `npx cap open android`.

## 📝 Checklist — Aula 17 (Kickoff)

- [x] Protótipo das telas principais (Thumb Zone)
- [x] Projeto React + Vite + Tailwind + Capacitor inicializado
- [x] Repositório `mvp-aluno10-achados-perdidos` público e sincronizado no GitHub
