---
name: Wesley Coetzee
description: A personal engineering journal with a typographic masthead, a featured talk and dated notes.
colors:
  background: '#101421'
  foreground: '#faf7f0'
  muted-foreground: '#b6bac9'
  border: '#42495e'
  accent: '#9ab5ff'
  photo: '#192655'
  background-light: '#faf7f0'
  foreground-light: '#161a27'
  muted-foreground-light: '#505871'
  border-light: '#b6bac9'
  accent-light: '#244bbb'
typography:
  display:
    fontFamily: 'Arial, sans-serif'
    fontSize: '11.6cqw'
    fontWeight: 700
    letterSpacing: '-0.08em'
    lineHeight: 0.97
  title:
    fontFamily: 'Georgia, Times New Roman, serif'
    fontSize: '5.8cqw'
    fontWeight: 400
    letterSpacing: '-0.055em'
    lineHeight: 1
  body:
    fontFamily: 'Arial, sans-serif'
    fontSize: 'clamp(1rem, 2.3cqw, 1.25rem)'
    lineHeight: 1.46
    fontWeight: 400
  meta:
    fontFamily: 'Courier New, monospace'
    fontSize: 'clamp(0.75rem, 1.85cqw, 1rem)'
    lineHeight: 1.35
    fontWeight: 400
spacing:
  measure: '960px'
  gutter: 'max(8cqw, 36px)'
  row: '2.4cqw'
  page-top: '6cqw'
components:
  masthead:
    typography: '{typography.display}'
    textColor: '{colors.foreground}'
  cover:
    backgroundColor: '{colors.photo}'
  feature:
    typography: '{typography.title}'
  note:
    typography: '{typography.body}'
    textColor: '{colors.foreground}'
---

# The Journal

Keep the role, location and CV above the rule. Follow Wesley’s name with an italic lead about IDEXX and a short introduction to his work at Eneco.

The wide blue conference photograph sits above the “On my mind” note. Use a monospaced caption with a link to the talk below the recent projects. Mark the note with an accent rule. Show a short summary under each recent project title and keep the full journal in a native disclosure below the talk.

Use one filter row inside the archive. Mark the active category with an underline and colour.

Use ink on warm paper in light mode and warm white on midnight blue in dark mode. Apply the same deep blue to the photo in both themes. Use semantic tokens from `src/app/globals.css` for interface colours.

A year starts with an italic numeral and a horizontal rule. Each note has a monospaced month, a sans-serif title and an expansion indicator. Keep screenshots and related project links inside the note. Preserve keyboard focus indicators, readable contrast and native control behaviour.

Avoid shadows, card grids and continuous animation.

## Motion

Page entrances run once on load. All of this motion needs `prefers-reduced-motion: no-preference`.

| Element               | Timing                                                            | Effect                  |
| --------------------- | ----------------------------------------------------------------- | ----------------------- |
| Masthead rule         | 480ms ease-out                                                    | Draws from the left     |
| Each word of the name | 540ms `cubic-bezier(0.2, 0.75, 0.25, 1)`, second word 100ms later | Rises 35% and fades in  |
| Conference photo      | 950ms ease-out                                                    | Settles from 1.09 scale |
| Theme icon            | 150ms transform                                                   | Rotates on hover        |

## Breakpoint

One container query at `560px` (the `.sheet` container) switches to the compact layout. Everything else scales with `cqw` units.

## Components

- **Masthead:** a ruled, uppercase metadata line, then the name at `11.6cqw` bold and the italic serif `.lead`.
- **Conference photo:** `.cover` crops to a 2.85 ratio over `--color-photo`. The image is greyscale with `mix-blend-mode: luminosity`, and its caption links to the talk.
- **Featured talk:** `.feature` holds a `5.8cqw` serif headline and a `.watch` link, below the recent projects.
- **Journal note:** a native `<details>` whose summary is a grid of month, title and a `+` / `−` indicator, with an optional `.description` under the title.
