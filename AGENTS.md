# AGENTS.md

Agent guidance for working in this portfolio repository.

## Project Context

Single-page static portfolio for Wesley Coetzee. No database, no auth, no API routes.

## Commands

```bash
bun dev          # Start dev server with Turbopack
bun run build    # Production build (static export)
bun run lint     # ESLint with next/core-web-vitals
bun run format   # Prettier format
bun run format:check  # Check formatting
```

## Documentation

- [ARCHITECTURE.md](./ARCHITECTURE.md) — How the site is built and deployed, constraints and key decisions
- [docs/PRODUCT.md](./docs/PRODUCT.md) — Audience, purpose, brand and design principles

## Common Tasks

- **Projects**: `PROJECTS` in `src/data/projects.ts`, plus related projects in work and writing entries
- **Articles and talks**: `src/data/writing.ts` and `src/data/talks.ts`
- **Social links**: footer and `sameAs` in the Person schema (`src/app/page.tsx`)
- **SEO metadata**: `src/app/layout.tsx`
- **Security headers / redirects**: `public/_headers`, `public/_redirects`
- Keep `public/llms.txt` and `public/llms-full.txt` in step with content changes.

Run `bun run build` after changes to verify the static export.

## Styling

Tokens live in `src/app/globals.css`. Use semantic tokens, never raw colours. Dark is default; light is `html[data-theme='light']`.

## Deployment

Merge to `main` and `.github/workflows/cloudflare-pages.yml` lints, builds and deploys `./out` to Cloudflare Pages. PRs run lint, format check and build.

## Constraints

- Bun only (`bun install`, `bun run`, `bunx`)
- No `any`, `@ts-ignore` or `@ts-expect-error`
- No commented-out code
- Static export: no API routes, middleware, SSR or ISR
- Server components by default; add `'use client'` only for state or browser APIs
