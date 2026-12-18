---
name: TEApoyamos
description: One component system, three switchable brand worlds (A Rigor con calidez, B Red de familias, C Espectro) plus a low-stimulation overlay.
colors:
  a-bg: "#f6f1e9"
  a-surface: "#fffdf8"
  a-soft: "#ebe3d3"
  a-ink: "#1f2933"
  a-muted: "#4a5763"
  a-line: "rgb(31 41 51 / 0.16)"
  a-primary: "#0b3c5d"
  a-secondary: "#13756a"
  a-accent: "#c2412a"
  a-deco: "#1b998b"
  a-petal-mid: "#1d567c"
  a-petal-light: "#2f6e98"
  b-bg: "#fff8ef"
  b-surface: "#ffffff"
  b-soft: "#fbe3d3"
  b-ink: "#2e2a26"
  b-muted: "#5e5249"
  b-line: "rgb(46 42 38 / 0.15)"
  b-primary: "#b4532a"
  b-secondary: "#4a7355"
  b-accent: "#e9a623"
  b-deco: "#d9734e"
  b-area-investigacion: "#5c4033"
  b-petal-salvia: "#5e8c6a"
  b-petal-peach: "#f2a97e"
  c-bg: "#ffffff"
  c-surface: "#f7f6fb"
  c-soft: "#f0edf7"
  c-ink: "#1a1a2e"
  c-muted: "#4b4b63"
  c-line: "rgb(26 26 46 / 0.13)"
  c-primary: "#6a4c93"
  c-secondary: "#1670a8"
  c-accent: "#c2185b"
  c-deco: "#0e9594"
  c-area-familias: "#f08a24"
  c-area-recursos: "#0b7b7a"
  c-petal-blue: "#1982c4"
  on-dark: "#ffffff"
  chrome-bar: "#14141f"
  chrome-bar-text: "#f3f2f7"
typography:
  display:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "clamp(2.6rem, 5.6vw, 4.4rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "clamp(2rem, 3.6vw, 2.8rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.2
  meta:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    fontFeature: "\"tnum\", \"lnum\""
  b-display:
    fontFamily: "Nunito, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 5.4vw, 4.2rem)"
    fontWeight: 850
    lineHeight: 1.06
    letterSpacing: "-0.01em"
  b-body:
    fontFamily: "Nunito Sans, system-ui, sans-serif"
    fontSize: "1.03rem"
    fontWeight: 400
    lineHeight: 1.6
  c-display:
    fontFamily: "Lexend, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 6vw, 4.6rem)"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  c-body:
    fontFamily: "Lexend, system-ui, sans-serif"
    fontSize: "0.97rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  a-sm: "2px"
  a-lg: "4px"
  b-sm: "14px"
  b-lg: "28px"
  pill: "999px"
  c-sm: "12px"
  c-lg: "24px"
spacing:
  gutter: "1rem"
  gutter-sm: "1.5rem"
  container: "74rem"
  section: "5rem"
  section-c: "7rem"
  stack: "1.5rem"
components:
  button-primary:
    backgroundColor: "{colors.a-primary}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.a-sm}"
    padding: "0.6rem 1.15rem"
    height: "2.75rem"
  button-primary-hover:
    backgroundColor: "color-mix(in oklab, #0b3c5d 85%, black)"
  button-accent:
    backgroundColor: "{colors.a-accent}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.a-sm}"
    padding: "0.6rem 1.15rem"
    height: "2.75rem"
  button-accent-b:
    backgroundColor: "{colors.b-accent}"
    textColor: "{colors.b-ink}"
    rounded: "{rounded.pill}"
    padding: "0.6rem 1.15rem"
  button-primary-b:
    backgroundColor: "{colors.b-primary}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.pill}"
    padding: "0.6rem 1.15rem"
  button-primary-c:
    backgroundColor: "{colors.c-primary}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.c-sm}"
    padding: "0.6rem 1.15rem"
  area-tile-c-familias:
    backgroundColor: "{colors.c-area-familias}"
    textColor: "{colors.c-ink}"
    rounded: "{rounded.c-lg}"
    padding: "1.75rem"
  path-tile-b:
    backgroundColor: "{colors.b-primary}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.b-lg}"
    padding: "1.75rem"
  theme-bar:
    backgroundColor: "{colors.chrome-bar}"
    textColor: "{colors.chrome-bar-text}"
---

# Design System: TEApoyamos

## Overview

**Creative North Star: "One Family, Three Voices"**

This system is one set of components, layouts and content that speaks in three complete brand worlds. The worlds are chosen live from a top bar via `[data-theme="a|b|c"]` on the root element. Every component reads role tokens (`bg`, `surface`, `soft`, `ink`, `muted`, `line`, `primary`, `secondary`, `accent`, `deco`, five `area-*`, five `petal-*`, radius, display weight and tracking, type pair), so a world is just a token set plus a few scoped overrides. **A · Rigor con calidez** is the institutional record: a petroleum band on a sand ground, serif display, hairline rules and near-square corners. **B · Red de familias** is warm and drenched: a cream ground, terracota, salvia and mostaza fields, a heavy rounded display, pill buttons and generously rounded tiles. **C · Espectro** is luminous: a white ground, Lexend throughout, and five spectrum colours that each own one area of work, carried into colour-field page headers.

A shared butterfly symbol made of five petals (`petal-1..5`) is tinted per world and is the one mark all three worlds share. Over any world, the low-stimulation overlay `[data-calm="on"]` collapses the palette to one hue, desaturates photos and removes all motion. The density is calm and editorial: wide sections, one idea per band, real photos or labelled placeholders, and no fabricated data.

**Key Characteristics:**
- Role tokens, not per-world components: a world changes tokens and only a few scoped rules (header rule, nav pill, page-header field, logo weight).
- Text colours are darkened until they pass WCAG AA. The original brighter hues survive only as decorative petal and `deco` values.
- A root font size of 106.25% (1rem = 17px), with a body size set per world.
- One shared symbol, five petals, with the petal and area colour mapping defined per world.
- Calm mode is a first-class overlay, not a separate theme.

## Colors

Each world has a full role palette. Prose names roles; the frontmatter holds the values. Contrast figures are WCAG 2 ratios computed from the shipped hex values.

### Primary
- **Petroleum** (`a-primary`): A's page-header band, hero, footer, closing CTA panel and the 1px rule under the header. White on it is 11.5:1. On the sand ground it is 10.3:1, so it works for links and years.
- **Terracota** (`b-primary`): B's H1 colour, primary buttons, footer and the "Soy familia" path tile. White on it is 5.0:1. On cream it is 4.7:1, and on the soft peach field only 4.0:1, so terracota on the soft field is for display-size text only (B page-header H1).
- **Violeta** (`c-primary`): C's primary, the "investigación" area and the hero H1 second clause. White on it is 6.8:1, and on white it is 6.8:1.

### Secondary
- **Deep Teal** (`a-secondary`): role lines under names and pillars. 4.9:1 on sand, 5.6:1 under white. It drops to 4.4:1 on `a-soft`, so keep it off the soft field for body text.
- **Salvia** (`b-secondary`): role text and the "Soy colegio" tile. 5.1:1 on cream, 5.4:1 white-on.
- **Inclusion Blue** (`c-secondary`): role text and the "inclusión" area. 5.4:1 on white, 5.4:1 white-on.

### Tertiary
- **Coral Brick** (`a-accent`): the "Apóyanos" donation button and the alliance CTA only. White on it is 5.1:1.
- **Mostaza** (`b-accent`): donation button and the "Soy profesional" tile, **always with ink text** (6.7:1). White on mostaza is 2.1:1 and is forbidden.
- **Magenta** (`c-accent`): donation button and the "apoyo" area. White on it is 5.9:1.

### Area colours (`--area-*`)
Five areas: familias, inclusión, investigación, recursos, apoyo. Each maps to a colour per world.
- **A** reuses its three hues: familias and apoyo use coral brick, inclusión and recursos use deep teal, investigación uses petroleum.
- **B**: familias and apoyo use terracota, inclusión uses salvia, investigación uses **Cacao** (`b-area-investigacion`, white-on 9.4:1, which is the B CIIS strip), and recursos uses mostaza.
- **C**: familias uses **Spectrum Orange** (`c-area-familias`, ink-on 6.8:1, white-on 2.5:1, so `--on-area-familias` is ink), inclusión uses inclusion blue, investigación uses violeta, recursos uses **Deep Turquoise** (`c-area-recursos`, white-on 5.1:1), and apoyo uses magenta.

### Petal colours (`--petal-1..5`)
- **A**: a monochrome petroleum-to-teal ramp: petroleum, `a-petal-mid`, `a-petal-light`, deep teal, `a-deco`.
- **B**: flat warm petals: `b-deco`, mostaza, `b-petal-salvia`, terracota, `b-petal-peach`.
- **C**: the original undarkened spectrum: magenta, violeta, `c-petal-blue`, `c-deco`, spectrum orange. The petals are decorative, so the darkening that text needs does not apply here.

### Neutral
- **Grounds** (`*-bg`): A is warm sand, B is cream, C is pure white.
- **Surfaces** (`*-surface`): alternate bands (allies, study section). **Soft fields** (`*-soft`) hold B's page header, placeholders, icon discs and the C contact panel.
- **Ink / Muted** (`*-ink`, `*-muted`): body copy. Muted measures 6.6, 7.2 and 8.4:1 on the A, B and C grounds.
- **Line** (`*-line`): ink at 13–16% alpha, used for hairline rules, card tops and table rows.
- **Demo chrome** (`chrome-bar`): the theme bar sits outside every world on purpose, because it is the switcher and not part of any brand.

### Named Rules
**The Darkened Text Rule.** Any colour that carries text or sits under text must reach 4.5:1. If the brand hue fails, darken it for text and keep the original only as a petal or `deco` value.
**The One Hue Calm Rule.** Under `[data-calm="on"]`, accent, every area and on-familias collapse to primary. Secondary collapses to ink and deco to muted. Petals become primary mixed 82% and 64% with the ground.
**The Ink On Bright Rule.** Mostaza (B) and spectrum orange (C) always take ink text, never white.

## Typography

**Display Font:** Source Serif 4 (A) / Nunito (B) / Lexend (C)
**Body Font:** Source Sans 3 (A) / Nunito Sans (B) / Lexend (C)

**Character:** Each world pairs fonts from one family. A uses a serif/sans superfamily for academic sobriety, B uses rounded Nunito titles over neutral Nunito Sans for warmth, and C uses a single fluency-oriented face for everything. All are self-hosted through Astro fonts with `display: swap` and Latin subset.

### Hierarchy
- **Display** (A 600 / B 850 / C 600; home H1 `clamp(2.4–2.6rem, ~5.5vw, 4.2–4.6rem)`; line-height 1.05–1.08): appears once per page. On interior pages the H1 is `clamp(2.2rem, 5vw, 3.9rem)`. Tracking is -0.015em for A, -0.01em for B and -0.03em for C.
- **Headline** (same weight and tracking as display; `clamp(2rem, 3.6vw, 2.8rem)`, B scales to 2.7rem and C to 3rem; line-height 1.15): section H2s. Smaller H2s (`clamp(1.6rem, 2.6vw, 2.1rem)`) head resource sheets.
- **Title** (display face; 1.25–1.9rem): card, person, pillar and tile headings. Prose H3 is 1.25rem.
- **Body** (400; A 1.0625rem / B 1.03rem / C 0.97rem; line-height 1.6, prose 1.65; `max-width: 68ch` in prose): leads are 1.125–1.25rem with relaxed leading.
- **Label** (600–700, 1rem): nav links, buttons (700), role lines and "Ver más" links. No uppercase labels outside the logo lockup.
- **Meta** (0.875rem, tabular lining numerals via `.num`): dates and years.

### Named Rules
**The Accent Headroom Rule.** H1 line-height never goes below 1.05, because Spanish capitals carry accents (Á, É, Ó).
**The Tabular Dates Rule.** Years, dates and records use `.num` (tabular, lining). No faces with a slashed zero: Atkinson Hyperlegible was dropped for exactly that reason.
**The Display Class Rule.** Any non-heading text that should speak in the display voice (logo word, timeline years, tile titles, mobile nav) uses `.display` so that it inherits the world's face, weight and tracking.

## Layout

The layout uses a single centred container (`max-width: 74rem`) with 1rem gutters that grow to 1.5rem from 640px. Sections are full-bleed bands (primary, surface, soft or area colour) with a contained inner grid. Vertical rhythm is about 5rem per section in A and B, and C uses 6–7rem gaps between sections. Grids are asymmetric two-column splits from 1024px (`1.25fr/1fr`, `1.1fr/1fr`, `1.05fr/1fr`) and three-column card rows from 768px. C uses a six-column area mosaic (two wide tiles, then three). Breakpoints are Tailwind defaults (sm 640, md 768, lg 1024). Every world uses a sticky header with a 95% ground and a light backdrop blur. `scroll-padding-top` is 6rem.

## Elevation & Depth

The system is flat by default and conveys depth through tonal bands (ground → surface → soft → primary field) and hairline rules. Shadows appear only on state or overlay.

### Shadow Vocabulary
- **Tile lift** (`box-shadow: 0 14px 28px -16px rgb(46 42 38 / 0.45)` with `translateY(-3px)`): hover on B path tiles only.
- **Menu drop** (`box-shadow: 0 18px 30px -18px rgb(0 0 0 / 0.35)`): the mobile menu sheet under the header.

### Named Rules
**The Flat At Rest Rule.** Nothing is elevated at rest. Depth comes from colour fields and rules, and a soft diffuse shadow appears only on hover or when an overlay opens.

## Shapes

Radius is a world token used through `rounded-theme` (small) and `rounded-theme-lg` (large). A is near-square at 2/4px, B is generously rounded at 14/28px, and B buttons and nav links become pills (999px). C uses 12/24px. Focus rings use a 2px radius everywhere. Borders are 1px hairlines in `line`, and placeholders use 2px dashed borders. A marks pillars with a 2px primary top rule. Pills (`rounded-full`) appear in swatches, the calm switch, B icon discs and C principle bars.

## Components

### Buttons
- **Shape:** world small radius; pill in B.
- **Primary:** primary background with on-primary text, 700 weight, `0.6rem 1.15rem` padding, 2.75rem minimum height, and icon gap 0.5rem.
- **Accent:** accent background with on-accent text. It is reserved for "Apóyanos" and alliance CTAs.
- **Ghost:** a 1.5px inset ring in currentColor. On hover it gets an 8% currentColor wash. It is used on dark bands and as the secondary action.
- **Inverted:** on primary and area bands, a ground or white button with primary or area text.
- **Hover / Focus:** the background mixes 85% with black over 160ms `cubic-bezier(0.16, 1, 0.3, 1)`. Hover only applies on hover-capable pointers. Focus is a 3px primary outline at 3px offset.

### Cards / Containers
- **Corner Style:** `rounded-theme-lg` for photos, tiles and panels. Text cards (blog teasers, pillars, people) have no box: a top hairline and 1.25–1.5rem top padding.
- **Background:** colour tiles (B path tiles, C area tiles) take an area colour with the matching on-colour. Panels use soft or primary.
- **Internal Padding:** tiles 1.75rem; panels 2–3.5rem.

### Navigation
- **Header:** logo left, nav right from 1024px, 600-weight links with a soft background on hover, and primary text for the current page. B nav links are pills. A adds a primary rule under the header. Below 1024px a `details` menu opens a two-column sheet that uses the display face.
- **Page subnav:** horizontal tabs under the page header, with a 3px currentColor bottom border on the current page.

### Page Header (signature)
The page header is a title band whose field depends on the world. A uses the petroleum band with white text. B uses the soft peach field with a terracota H1. C fills the header with the area colour of the section (`data-area`), and its subnav darkens it by 12% (or lightens familias by 15%).

### Butterfly Symbol (signature)
The butterfly is a five-petal SVG filled with `--petal-1..5`, and petal 3 is a stroked antenna curve. In C's hero, hovering or focusing an area link dims every other petal to 0.14 opacity over 260ms. That way the symbol works as a site map.

### Theme Bar (demo chrome)
The theme bar is a dark strip (`chrome-bar`) with radio pills for A, B and C, swatch dots and a calm switch. The selection persists to localStorage and the `?tema=` query parameter.

### Photo
A photo has a large-radius frame on a soft background. When a photo is missing, the frame shows a dashed placeholder labelled "Foto real con consentimiento". AI images carry a caption in an ink chip.

## Do's and Don'ts

### Do:
- **Do** style through role tokens (`primary`, `area-*`, `petal-*`, `rounded-theme`) so that one component renders correctly in A, B, C and calm mode.
- **Do** verify 4.5:1 for every new text and background pair in all three worlds. Keep `b-primary` on `b-soft` and `a-secondary` on `a-soft` for display-size text only.
- **Do** use ink text on mostaza and spectrum orange.
- **Do** keep motion short and ease-out (160–260ms, `cubic-bezier(0.16, 1, 0.3, 1)`), and gate decorative motion such as the petal fade behind `prefers-reduced-motion: no-preference`. Calm mode removes all transitions.
- **Do** use `.num` for years and dates.
- **Do** label missing real photos and testimonials with dashed placeholders instead of filling them.

### Don't:
- **Don't** put white text on mostaza (2.1:1) or spectrum orange (2.5:1).
- **Don't** use the bright petal hues (`a-deco`, `c-petal-blue`, `c-deco`) for text.
- **Don't** add shadows at rest or shadows with a hard offset.
- **Don't** add uppercase tracked labels above headings. Uppercase belongs only to the "Fundación" line in the logo lockup.
- **Don't** use the puzzle piece; the butterfly is the only symbol.
- **Don't** choose typefaces with a slashed zero for body or data.
