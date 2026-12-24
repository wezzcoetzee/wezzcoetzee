# Architecture

Single-page static portfolio, exported by Next.js and served from Cloudflare Pages.

## Tech Stack

| Layer     | Technology                                                                          |
| --------- | ----------------------------------------------------------------------------------- |
| Framework | Next.js 16 (App Router, `output: export`)                                           |
| UI        | React 19                                                                            |
| Styling   | Tailwind CSS v4 (`@theme` in globals.css)                                           |
| Font      | System sans, serif and monospace                                                    |
| Tooling   | Bun, ESLint, Prettier, TypeScript                                                   |
| Hosting   | Cloudflare Pages                                                                    |
| Analytics | Google Analytics (gtag, lazy-loaded) and Cloudflare Web Analytics (Pages injection) |

Cloudflare Pages injects the Web Analytics beacon from `static.cloudflareinsights.com`.
The beacon sends metrics to same-origin `/cdn-cgi/rum`, covered by the existing `connect-src 'self'`.
[Cloudflare Web Analytics documentation](https://developers.cloudflare.com/web-analytics/data-metrics/data-origin-and-collection/)

## Directory Structure

```
src/
├── app/
│   ├── layout.tsx          # Metadata, theme first-paint script, analytics, skip link
│   ├── page.tsx            # Home: Person JSON-LD + section composition
│   ├── not-found.tsx       # 404 page
│   ├── opengraph-image.tsx # Static OG image
│   ├── sitemap.ts / robots.ts
│   └── globals.css         # Design tokens, base styles, journal layout
├── components/
│   ├── Journal.tsx         # Featured talk, filters and dated entries
│   ├── Office.tsx          # Meeting room illustration
│   ├── Onboarding.tsx      # Battery onboarding chart
│   ├── Screenshot.tsx      # Client image dialog
│   ├── Tokengochi.tsx      # Pet and project dialog
│   ├── followJournal.ts    # Scroll positions and pet animation
│   └── ThemeToggle.tsx     # Client theme switch
└── data/                   # Typed lists combined in index.ts
public/
├── _headers                # Cloudflare security headers
├── _redirects              # 301s for the retired /work/* routes
├── llms.txt, llms-full.txt # LLM-readable site summary
└── avatar, favicons, manifest, IndexNow key
```

## Build and Deploy

```mermaid
flowchart LR
  A[push to main] --> B[bun install --frozen-lockfile]
  B --> C[bun run lint]
  C --> D[bun run build]
  D --> E[out/]
  E --> F[wrangler pages deploy]
```

PRs run lint, `format:check` and build (`.github/workflows/pr-checks.yml`).

## Key Decisions

| Decision                | Rationale                                                                |
| ----------------------- | ------------------------------------------------------------------------ |
| Static export           | No dynamic content; CDN-served HTML is fast and free of runtime failures |
| `_redirects`/`_headers` | `next.config` redirects and headers are ignored under `output: export`   |
| Dark-first theme        | `data-theme='light'` override, set before paint by an inline script      |
| Server components first | Theme, screenshot and Tokengochi controls use browser APIs               |
| Unoptimized images      | Static export has no image optimization server                           |
