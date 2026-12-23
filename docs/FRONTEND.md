# Frontend

The home page renders a masthead, the journal and a footer. The 404 and metadata routes are also statically exported. Cloudflare handles retired URLs through `public/_redirects`.

## Editing the journal

Add an `Entry` in `src/data/projects.ts`, `work.ts`, `writing.ts` or `talks.ts`. Use the first public release month when available, otherwise the repository creation month. A year alone is valid for undated milestones. The index sorts by descending date. Entries in the same month keep their source order.

The Projects filter matches every entry with a nonempty `projects` list, including client work and article companion code. Group related repositories within one entry. Give each project a name and optionally a repository slug and short description. List each once so the Person schema stays accurate.

The feature uses the named GOTO entry. Its first link is the full recording. The photo comes from the GOTO Conferences video thumbnail. The other images in `public/journal` come from the linked project READMEs. Preserve image dimensions and alt text when changing assets.

## Behaviour

The skip link targets the main journal. Native radio inputs filter the journal through CSS. Each year contains expandable details elements, and empty years disappear under a filter. The feature appears under All. The page is usable without JavaScript.

Only the screenshot dialog and footer theme control use client components. The dialog restores focus on close. The theme script applies a saved choice or the system preference before paint.

## Discovery

Metadata and analytics live in `layout.tsx`. Footer links and Person JSON-LD live in `page.tsx`. The social image, robots file and sitemap are generated at build time. Update both public LLM files with the journal.
