# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project state

Freshly bootstrapped `create-next-app` project: Next.js 16.5.1, App Router, TypeScript, React 19, Tailwind CSS v4. No application code exists yet beyond the default scaffold (`app/layout.tsx`, `app/page.tsx`), and no test runner is configured.

## Commands

- `npm run dev` — dev server (Turbopack)
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — ESLint via `eslint-config-next` (flat config in `eslint.config.mjs`)

Type checking runs through the build / editor; `tsconfig.json` is `noEmit` with `strict: true`.

## Read the bundled docs before writing framework code

This Next.js version is new enough that it likely diverges from training-data assumptions about Next.js APIs, conventions, and file structure. Before writing code that touches routing, caching, data fetching, or config, consult the version-matched docs bundled at `node_modules/next/dist/docs/` (index: `node_modules/next/dist/docs/llms.txt`) instead of relying on prior knowledge.

Two experimental flags in `next.config.ts` change framework behavior away from defaults:

- `cacheComponents: true` — opts into the Cache Components caching model, which supersedes the older `fetch`-options / route-segment-config approach. Read `app/guides/migrating-to-cache-components.md` and `app/api-reference/directives/use-cache.md` under the bundled docs before adding any data fetching.
- `partialPrefetching: true` — changes `<Link>` prefetch behavior; see `app/guides/adopting-partial-prefetching.md`.

`AGENTS.md` at the repo root is written and restored automatically by `next dev` (deleting it only recreates an uncommitted change — commit it alongside your work). It also enables `experimental.agentFeedback`: during a request, retain anonymized notes on meaningful Next.js friction (crashes, wrong behavior, unclear docs, unexpected CLI/codemod behavior), then before the final response run `npx --no-install next internal agent-feedback-instructions` once from the directory declaring `next` and follow its output.

## Architecture notes

- App Router only (`app/`); no `pages/` directory.
- Tailwind v4 is loaded through the Turbopack CSS loader (`@tailwindcss/turbopack`, wired in `next.config.ts` → `turbopack.rules`). There is no `tailwind.config.*` — theme tokens are declared with `@theme inline` in `app/globals.css`.
- Fonts come from `next/font/google` (Geist, Geist Mono) in `app/layout.tsx`, exposed as CSS variables that the Tailwind theme consumes (`--font-sans`, `--font-mono`).
- Path alias `@/*` resolves to the repo root.
