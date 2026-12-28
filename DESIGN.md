---
name: TEApoyamos
description: One brand (the current site's colors and the official logo), one page structure (Rutas) plus a low-stimulation overlay.
colors:
  bg: "#ffffff"
  surface: "#f7f7f7"
  soft: "#eef3fd"
  ink: "#2b2b2b"
  muted: "#4d4d4d"
  line: "#e2e2e2"
  line-strong: "#c7c7c7"
  primary: "#155de9"
  on-primary: "#ffffff"
  deep: "#23324f"
  secondary: "#3f7652"
  accent: "#f49b4d"
  on-accent: "#2b2b2b"
  sky: "#34cafc"
  chrome-bar: "#14141f"
  chrome-bar-text: "#f3f2f7"
typography:
  display:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "clamp(2.3rem, 5vw, 3.5rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "clamp(1.8rem, 3.2vw, 2.5rem)"
    fontWeight: 700
    lineHeight: 1.15
  title:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  meta:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    fontFeature: "\"tnum\", \"lnum\""
rounded:
  sm: "10px"
  lg: "20px"
  pill: "999px"
spacing:
  gutter: "1rem"
  gutter-sm: "1.5rem"
  container: "74rem"
  chapter: "5rem"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
    padding: "0.6rem 1.15rem"
    height: "2.75rem"
  button-accent:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.sm}"
    padding: "0.6rem 1.15rem"
    height: "2.75rem"
  action-card:
    backgroundColor: "{colors.bg}"
    borderColor: "{colors.line}"
    rounded: "{rounded.lg}"
    padding: "1.5rem"
  band-deep:
    backgroundColor: "{colors.deep}"
    textColor: "#ffffff"
  theme-bar:
    backgroundColor: "{colors.chrome-bar}"
    textColor: "{colors.chrome-bar-text}"
---

# Design System: TEApoyamos

## Overview

Not a rebrand: the logo and the colors of the current Wix site stay. The foundation compared three page structures and
chose **Rutas**: profile cards (`ActionCards`), numbered steps, accordions (`Accordion`) and event cards with real photos
(`EventCards`), made for families on a phone. Rationale and research in `docs/spec-modernizacion.md`.

Shared components live in `src/components/`; the home is `src/components/home/Home.astro`.

## Colors

Measured on the current site (spec §2.1). One action color per screen; everything else is neutral.

- **Primary `#155DE9`:** buttons, links, numbers, active states. 5.6:1 with white.
- **Deep `#23324F`:** the only large dark surface (footer, research bands).
- **Accent `#F49B4D`:** "Apóyanos" only, always with ink text.
- **Secondary `#3F7652`, sky `#34CAFC`:** small details, never surfaces.
- **Neutrals:** white, `#F7F7F7` bands, `#E2E2E2` borders, `#2B2B2B` text.
- **Logo hues:** exist only inside the official butterfly image (`src/assets/brand/butterfly.png`). Never as block backgrounds, gradients or text.

## Typography

One family, Figtree. The logo wordmark alone uses Comfortaa, as in the official logo. Body ≥ 17 px, line height 1.6, measure ≤ 68 ch. Titles capped at
3.5 rem; no negative tracking on body; tabular numbers (`.num`) for years and dates.

## Motion

Little and short: motion only answers an action or softens a change. Content never waits for an animation, so nothing
fades in on scroll and there is no progress bar. Links answer hover with color; cards add a blue border, a soft shadow and a filled icon, and they do not move; buttons
and cards shrink 2% while pressed. The phone menu slides 12px out of the header (260 ms in, 160 ms out). On phones, two
things on the home page follow the scroll: the line that joins the first steps and the resource icons; text never moves. The
path card at the middle of the screen takes the same highlight that hover gives on a computer. Page changes cross-fade (220 ms), accordions open in 260 ms. Everything stops with
`prefers-reduced-motion` or calm mode. No autoplay, loops, parallax or scroll-jacking.

## Low-stimulation mode

`[data-calm="on"]`: accent and secondary collapse to primary, images desaturate, all motion stops. The logo never changes.

## Do's and Don'ts

### Do:
- Keep one action color visible per screen.
- Use neutral cards with an icon instead of colored blocks.
- Mark AI-generated images with their caption.

### Don't:
- Use the logo hues outside the butterfly.
- Add gradients, glows or saturated full-bleed sections.
- Hide content behind animation (nothing starts at `opacity: 0` in the base state).
- Use the puzzle piece in new graphics.
