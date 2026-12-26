# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro (fully static) · TypeScript strict · Tailwind CSS 4 · Biome · pnpm, copied from the owner's other Astro
projects (finca-HunabKu, djeddy). Demo deploys to Vercel with `noindex`; production host still open (Cloudflare Pages
recommended in `docs/rebranding-analisis.md` §5.2). CMS (Keystatic) still open.

## Users

- **Families and caregivers** of autistic people and people with other neurodevelopmental conditions in Cali and Valle
  del Cauca. Often on a mid-range phone, arriving from WhatsApp or Facebook, sometimes right after a diagnosis. Job:
  understand rights (PIAR, inclusion law), find practical resources, reach the foundation.
- **Schools and professionals** looking for inclusion advice (Ruta Inclusión, teacher training, case supervision).
- **Academia, funders and public bodies** (universities, MinCiencias, cooperation agencies, education and health
  secretariats) evaluating the CIIS and the AINCU research group as partners.
- **Immediate audience of this demo:** the foundation's leadership (Gina Motta, Betsy Velásquez), who compared three page
  structures and chose option B, Rutas (December 2026).

## Product Purpose

Website of Fundación TEApoyamos, a non-profit founded in 2018 by families of autistic people. It accompanies families,
advises on educational inclusion and does research through its own centre (CIIS) and MinCiencias-registered group
(AINCU). Replaces a Wix site. Success: families find help fast, and academic partners read it as a credible research organisation.

## Positioning

An organisation of families that produces research with autistic people and families as co-researchers, not subjects.
Rights-based and explicitly non-assistentialist: it does not offer therapies or diagnosis.

## Operating Context

The demo is one Astro site with the chosen structure (Rutas) on the existing brand, plus a low-stimulation toggle. Content is migrated from the
current Wix site as completely as possible (pages, 7 blog posts, hidden resource pages). Donations stay on the external
Davivienda payment portal.

## Capabilities and Constraints

- No therapies, diagnosis or clinical services may be claimed (current Wix SEO wrongly says so).
- "Conócenos" statistics are filler on the current site and use outdated categories: do not migrate them as data.
- "Proyectos y eventos" is built from the evidence the foundation shared in December 2026 (`src/data/events.ts`). Pending
  from them: the year of the family breakfast and what the "Especializada" advisory service includes.
- Contact form not wired in the demo; WhatsApp (+57 321 415 3026) and email are the real channels.
- Undecided: final host, CMS, own-domain email.

## Brand Commitments

- Name "TEApoyamos" plays on TEA (Trastorno del Espectro Autista); keep the wordplay.
- Keep and evolve the multicolour petal/butterfly symbol; never use the puzzle piece.
- Keep the logo and the current site's colors (`docs/spec-modernizacion.md` §2.1); this is a modernisation, not a
  rebrand.
- Voice: rights not charity, respectful current language ("personas autistas"), warm but rigorous, acronyms spelled
  out on first use (TEA, PIAR, CAA, CIIS, AINCU).

## Evidence on Hand

Real content from the Wix site (mission, vision 2032, principles, timeline 2017–2026, team of 5–6 people, allies,
AINCU research lines, participations, legal framework, resources, 7 blog posts). Real team photos and ally logos from
the current site. Event and family photos in `src/assets/events/`: the foundation reports having image permissions
(December 2026); keep the written consents, especially for minors, on file. Some images migrated from Wix
(`src/assets/wix/`) are AI-generated. No testimonials, no verified statistics beyond the exploratory data on 21 families: do not fabricate these.

## Product Principles

1. Families first, evidence always: warmth and academic credibility in the same page.
2. Sensory-friendly by default: predictable, calm, no autoplay or flashing; motion is optional. Only
   exception, at the owner's request: the ally logo strip, which has its own pause button.
3. Truthful: no invented figures, testimonials or services.
4. The content belongs to the foundation: migrate it faithfully, mark what is missing.

## Accessibility & Inclusion

WCAG 2.2 AA minimum (4.5:1 text contrast, full keyboard use, real alt text, `prefers-reduced-motion`), Lighthouse ≥ 95,
home under 200 KB transferred, one readable typeface (Figtree; Atkinson Hyperlegible was dropped because its slashed zero hurts the many dates in the content), optional low-stimulation mode.
