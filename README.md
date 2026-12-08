# Portfólio Pessoal & API Serverless — Higor do Amaral Fritz

Aplicação full-stack desenvolvida com **React 19 + Vite + TypeScript + Tailwind CSS v4 + Framer Motion** no front-end e **Vercel Serverless Functions (`api/`)** no back-end — tudo no mesmo repositório, **sem Next.js**, pronto para deploy em 1 clique na Vercel.

---

## Arquitetura & Destaques

- **Front-end SPA:** React 19, React Router DOM, Tailwind CSS v4 e Framer Motion com **transições variadas por página** (*Zoom-Blur*, *Slide 3D*, *Íris Circular*, *Cortina*, *Wipe Diagonal*) e seletor interativo na barra superior.
- **Back-end Serverless (`api/`):**
  - `GET /api/healthz` — Health check e telemetria do armazenamento.
  - `GET / POST /api/recados` — Mural de recados com sanitização, honeypot, rate limiting e suporte opcional a PostgreSQL (`DATABASE_URL`) com fallback automático em memória.
  - `POST /api/contato` — Formulário de contato com validação e envio opcional via webhook (`CONTACT_WEBHOOK_URL`).
  - `GET /api/openapi` — Especificação OpenAPI 3.0 em JSON.
- **Dev Unificado:** O `vite.config.ts` inclui um middleware local que executa os handlers de `api/` diretamente durante `npm run dev`.

---

## Como Rodar Localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`.

### Build & Typecheck

```bash
npm run typecheck
npm run build
```

---

## Deploy na Vercel

1. Conecte o repositório na [Vercel](https://vercel.com).
2. A Vercel detecta automaticamente o `vercel.json` (`framework: vite`) e publica tanto o front-end (`dist/`) quanto os endpoints em `api/*`.
3. *(Opcional)* Adicione `DATABASE_URL` (Neon/Supabase PostgreSQL) e `CONTACT_WEBHOOK_URL` nas variáveis de ambiente do projeto.
