# Architecture

Wesley Coetzee's personal site, [wezzcoetzee.com](https://wezzcoetzee.com): one page with a dated journal of projects, work, talks and writing (audience and goals in [docs/PRODUCT.md](./docs/PRODUCT.md)). Next.js exports it to static files that Cloudflare Pages serves, so there is no server code, database or runtime data source. The repo's [README.md](./README.md) is Wesley's GitHub profile page, not part of the site.

## Topology

```mermaid
flowchart LR
    data["Content<br/>src/data"] -->|"imported at build"| app["Next.js app<br/>src/app, src/components"]
    app -->|"static export"| out["out/"]
    public["public/"] -->|"copied"| out
    actions["GitHub Actions"] -->|"wrangler pages deploy"| pages["Cloudflare Pages"]
    out -->|"uploaded"| pages
    browser["Visitor's browser"] -->|"requests page and assets"| pages
    browser -->|"gtag events"| ga["Google Analytics"]
    browser -->|"RUM metrics"| cfwa["Cloudflare Web Analytics"]
```

- **Content** (`src/data/`): typed entry lists, merged and sorted newest first in `src/data/index.ts`. Intro copy is in `src/data/intro.ts`.
- **App** (`src/app/`, `src/components/`): renders the journal, the Person JSON-LD, metadata, sitemap, robots and the social image.
- **Served files** (`public/`): response headers (`_headers`), redirects (`_redirects`), images, and the hand-written `llms.txt` and `llms-full.txt`.
- **Pipeline** (`.github/workflows/`): `pr-checks.yml` checks pull requests; `cloudflare-pages.yml` deploys every push to `main`.
- **Analytics**: Google Analytics is loaded by `src/app/layout.tsx`. The Cloudflare beacon is not in the source; Cloudflare Pages injects it (as of December 2026).

## Main flow

```mermaid
sequenceDiagram
    participant author as "Author"
    participant ci as "GitHub Actions"
    participant pages as "Cloudflare Pages"
    participant browser as "Browser"
    author->>ci: "Open a pull request"
    ci-->>author: "Lint, format check, build"
    author->>ci: "Merge to main"
    ci->>ci: "Lint, then build out/"
    ci->>pages: "Upload out/"
    browser->>pages: "GET /"
    pages-->>browser: "Prebuilt HTML with security headers"
    browser->>browser: "Inline script sets the theme before paint"
```

The whole journal is in the HTML. Filtering and expanding entries need no JavaScript: the filters are radio inputs matched by CSS `:has()` in `src/app/globals.css`, and each entry is a `<details>`. Only `ThemeToggle` and `Screenshot` (the image dialog) are client components.

## Boundaries and constraints

**Platform**

- The build is a static export (`next.config.ts`). API routes, middleware, SSR and ISR are unavailable, and redirects and headers set in `next.config.ts` would be ignored; use `public/_redirects` and `public/_headers`.
- The Content Security Policy in `public/_headers` blocks any origin it does not list, so a new script or API endpoint must be added there. It keeps `'unsafe-inline'` for scripts, which the theme and analytics snippets rely on.
- `tests/analytics-csp.test.mjs` pins the exact `script-src` and `connect-src` lists. Neither workflow runs it, so run `bun test` after editing the policy.
- In `public/_redirects` the first match wins, so specific `/work/...` rules must stay above the `/work/*` catch-all. They keep old, indexed URLs from returning 404.

**Content**

- `title` must be unique across all lists: it is the React key for an entry.
- "Recent projects" shows the four newest `Projects` entries that have a `summary`. An entry without one appears only in the full journal.
- The "Projects" filter matches any entry with a `projects` array, whatever its category. The other filters match `category`.
- Each filter except "All" has its own selector in `src/app/globals.css`. A new category needs one there too, or choosing it hides nothing.
- The talk featured above the journal is `GOTO` in `src/data/talks.ts`, but its description is written out in `src/components/Journal.tsx`.
- `llms.txt` and `llms-full.txt` are not generated from `src/data/`; edit them with the content or they drift.
- The "Tech lead at IDEXX" and Auckland line is repeated in `src/app/page.tsx` and `src/app/opengraph-image.tsx`.

**Theme**

- The inline script in `src/app/layout.tsx` and `getSnapshot` in `src/components/ThemeToggle.tsx` implement the same rule: the stored `theme` wins, otherwise the system preference. Change both together, or the toggle disagrees with what was painted.
- The social image cannot resolve CSS variables, so `opengraph-image.tsx` holds its own copies of the colours.
- The background colours are also copied into the `theme-color` tags in `src/app/layout.tsx`, and the dark one into `public/manifest.webmanifest`. Change them with the tokens in `src/app/globals.css`.

## Key decisions

| Decision                                  | Instead of                             | Why                                                                               |
| ----------------------------------------- | -------------------------------------- | --------------------------------------------------------------------------------- |
| Static export                             | A server-rendered app                  | There is no dynamic content; CDN-served HTML is fast and free of runtime failures |
| `_redirects` and `_headers`               | `next.config.ts` redirects and headers | Next.js ignores those under `output: 'export'`                                    |
| Native radio inputs and CSS for filtering | Client-side filter state               | The exported journal stays usable before hydration                                |
| Unoptimized images                        | Next.js image optimization             | A static export has no image optimization server                                  |
