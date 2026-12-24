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
  pet: '#ef9063'
  pet-ink: '#101421'
  bubble: '#1d2335'
  bubble-light: '#fffdf8'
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
  tokengochi:
    backgroundColor: '{colors.bubble}'
    textColor: '{colors.foreground}'
  feature:
    typography: '{typography.title}'
  note:
    typography: '{typography.body}'
    textColor: '{colors.foreground}'
---

# The Journal

Keep the role, location and CV above the rule. Follow Wesley’s name with an italic lead and a short personal introduction.

The wide blue conference photograph sits above the current work note. Use a monospaced caption with a link to the talk below the recent projects. Mark current work with an accent rule. Show a short summary under each recent project title and keep the full journal in a native disclosure below the talk.

Tokengochi starts on the photo. Leave the margins clear for the orange pet and reserve space above the footer rule. Three activations reveal its project link in a speech bubble that follows the page theme.

Use one filter row inside the archive. Mark the active category with an underline and colour.

Use ink on warm paper in light mode and warm white on midnight blue in dark mode. Apply the same deep blue to the photo in both themes. Use semantic tokens from `src/app/globals.css` for interface colours.

A year starts with an italic numeral and a horizontal rule. Each note has a monospaced month, a sans-serif title and an expansion indicator. Keep screenshots and related project links inside the note. Preserve keyboard focus indicators, readable contrast and native control behaviour.
