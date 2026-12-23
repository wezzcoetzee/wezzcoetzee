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
    fontSize: '10.85cqw'
    fontWeight: 700
    letterSpacing: '-0.083em'
    lineHeight: 0.97
  title:
    fontFamily: 'Georgia, Times New Roman, serif'
    fontSize: '5.65cqw'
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
  gutter: '7cqw'
  row: '2.4cqw'
  page-top: '6cqw'
components:
  masthead:
    typography: '{typography.display}'
    textColor: '{colors.foreground}'
  feature:
    typography: '{typography.title}'
    backgroundColor: '{colors.photo}'
  note:
    typography: '{typography.body}'
    textColor: '{colors.foreground}'
---

# The Journal

Wesley’s name leads the page. One italic sentence follows it. Put the role, location and CV above the rule so that the introduction stays short.

The content sits in one centered column. The All view leads with a blue photograph, an event label, a serif headline and a link to the talk. A single row of filters serves every year. Use an underline as well as colour to mark the active choice.

Use ink on warm paper in light mode and warm white on midnight blue in dark mode. Apply the same deep blue to the photo in both themes. Use semantic tokens from `src/app/globals.css` for interface colours.

A year starts with an italic numeral and a horizontal rule. Each note has a monospaced month, a sans-serif title and an expansion indicator. Keep screenshots and related project links inside the note. Preserve keyboard focus indicators, readable contrast and native control behaviour.
