# Portfólio Pessoal & API Serverless — Higor do Amaral Fritz

**Em produção na Vercel:** [portfolio-higor-livid.vercel.app](https://portfolio-higor-livid.vercel.app/)  
**Health Check:** [/api/healthz](https://portfolio-higor-livid.vercel.app/api/healthz) · **OpenAPI 3.0:** [/api/openapi](https://portfolio-higor-livid.vercel.app/api/openapi)

Aplicação full-stack desenvolvida com **React 19 + Vite + TypeScript + Tailwind CSS v4 + Framer Motion** no front-end e **Vercel Serverless Functions (`api/`)** no back-end — tudo no mesmo repositório, **sem Next.js**, pronto para deploy em 1 clique na Vercel.

---

## Destaques da Arquitetura

- **Estética Swiss Editorial:** Tipografia *Syne* + *Instrument Serif* + *IBM Plex Mono*, tema duplo (**Escuro / Claro**) e transições variadas por rota.
- **Bilíngue 100% (PT / EN):** Alternância instantânea entre Português e Inglês em todas as páginas, projetos, estudos de caso, trajetória e formulários.
- **Previews Reais & Deep Linking:** Capturas de tela dos 8 projetos em `public/previews/` e compartilhamento direto de estudos de caso via `?projeto=<slug>`.
- **Página 404 Dedicada:** Tratamento editorial para rotas inexistentes.
- **Back-end Serverless (`api/`):**
  - `GET /api/healthz` — Health check e telemetria do armazenamento.
  - `GET / POST /api/recados` — Mural de recados com sanitização, honeypot, rate limiting e persistência em **PostgreSQL (Neon)** via `DATABASE_URL` (com fallback automático em memória).
  - `POST /api/contato` — Formulário de contato com envio real via **Resend API** (`RESEND_API_KEY`) ou Webhook (`CONTACT_WEBHOOK_URL`).
  - `GET /api/openapi` — Especificação OpenAPI 3.0 em JSON.

---

## Projetos Incluídos (8)

1. **GestãoPro — ERP & CRM Corporativo** (22 módulos integrados)
2. **Forno & Mesa — Gestão Gastronômica** (PDV, KDS, Cardápio QR, DRE)
3. **Marsupi — Copiloto Pedagógico Inclusivo** (Hackathon 24h IFC 2026 · IA + OCR)
4. **DATA Jr. — Gestão Empresarial & Sheets** (Empresa Júnior IFC Araquari)
5. **ProcessLens — Analisador de Processos com IA** (Django REST + Gemini + Nuxt 3)
6. **AURA OS 5.0 — Assistente Pessoal** (Quadro Maestri 2D, HUD, Acesso Remoto 4G/5G)
7. **SWOT Kahoot — Dinâmica Interativa** (Tempo real em sala de aula)
8. **Pesquisa BSI: Microprocessos, BPM & LaTeX** (Revisão sistemática de 50 artigos, BPMN, PEMM, 5W2H)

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

## Deploy na Vercel + Banco Neon

1. Conecte o repositório na [Vercel](https://vercel.com) (ou rode `vercel --prod`).
2. A Vercel detecta o `vercel.json` (`framework: vite`) e publica tanto o front-end (`dist/`) quanto as funções em `api/*`.
3. Adicione o **Neon Postgres** (via Vercel Marketplace ou `DATABASE_URL`) para persistir os recados do mural — a tabela `portfolio_recados` é criada automaticamente na primeira requisição.
4. *(Opcional)* Configure `RESEND_API_KEY` e `CONTACT_TO_EMAIL` para receber e-mails pelo formulário de contato.
