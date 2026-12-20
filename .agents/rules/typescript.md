---
trigger: model_decision
description: TypeScript, React and Next.js conventions for LKS_academia/ (the study app and its HTB extractor). Read only when the task touches LKS_academia/ or a new TypeScript file.
---

# TypeScript, React and Next.js

Control instructions are in English; everything the code says to a human (identifiers with natural-language meaning, comments, UI text, log and error messages) is in Brazilian Portuguese (`pt-BR`), per `.agents/rules/language.md` and `.agents/rules/code.md`.

## 1. Toolchain

- **Package manager:** `npm` only, with the committed `package-lock.json`. Do not introduce `pnpm`, `yarn` or `bun` without an explicit request from the user.
- **One project:** `LKS_academia/` is a single npm project. The Next.js app and the extractor CLI (`LKS_academia/extrator/`) share one `package.json`; scripts run with `npm run <script>`.
- **Run locally:** the app is never deployed. It reads and writes files on disk (`conteudo/`, `dados/`) and uses the saved HTB session, so features may rely on the Node.js runtime of `next dev` / `next start`.
- **Verify, do not recall:** Next.js changes between major versions (App Router APIs, caching defaults, async `params`). Check the installed version in `package.json` and the docs bundled in `node_modules/next/dist/docs/` (when present) before using an API from memory.

## 2. Typing

- `strict` mode stays on. No `any`: use `unknown` and narrow it, or write the type.
- The content contract (`modulo.json`, front matter) is typed once, in `LKS_academia/src/conteudo/tipos.ts`, and every reader and writer imports from there. Data read from disk is validated at the boundary before it is trusted.
- Prefer `type` aliases for data shapes and explicit return types on exported functions.

## 3. Naming

- Domain names in `pt-BR`: `carregarModulo`, `secaoAtual`, `ProgressoDoModulo`. English only where the framework or the industry fixes it (`page.tsx`, `layout.tsx`, `route.ts`, `props`, `children`, `useEffect`, `slug`, `endpoint`).
- Components in `PascalCase`, functions and variables in `camelCase`, constants in `SCREAMING_SNAKE_CASE`, files in `kebab-case` except Next.js reserved names.
- The no-abbreviation rule of `.agents/rules/code.md` applies: `evento`, not `e` or `evt`; `requisicao`, not `req`.

## 4. React and Next.js

- Server Components by default; add `"use client"` only to the component that needs state, effects or browser events, as low in the tree as possible.
- Read content from disk only on the server (`LKS_academia/src/conteudo/`), never from a client component.
- Writes (progress, sync) go through Route Handlers (`app/api/.../route.ts`) and validate their input.
- Accessible UI: semantic elements, visible focus, real `<button>` and `<a>`; the neon theme must keep body text at high contrast.

## 5. Secrets in the extractor

- `LKS_academia/.env` holds `HTB_EMAIL` and `HTB_SENHA`. The agent **never** opens, prints or copies this file; it only checks that it exists.
- The code never logs the password, cookies or the saved session (`LKS_academia/.sessao/`). Log lines name the step and the outcome (`Login concluído`, `Sessão expirada, refazendo login`), never the secret.
- `.env` and `.sessao/` are gitignored; `.env.example` (empty values) is the only committed reference.

## 6. Documentation

- Exported functions and non-obvious modules get a short JSDoc in `pt-BR` explaining the why, not a restatement of the code.
- Commands that a human runs (`npm run htb:mapear`, ...) are documented in `LKS_academia/README.md`.
