# teapoyamos

Demo del nuevo sitio de la Fundación TEApoyamos (Cali): migración desde Wix a Astro sobre la marca
actual, con la estructura elegida por la fundación (opción B, Rutas). Spec y plan en `docs/spec-modernizacion.md`; contexto de producto en `PRODUCT.md`.

## Stack

Astro 7 (estático) · TypeScript estricto · Tailwind CSS 4 · Biome · pnpm. Despliegue en Vercel con `noindex`
(`vercel.json`, que también trae las redirecciones 301 desde las URLs de Wix).

```sh
pnpm dev         # http://localhost:4321
pnpm lint        # Biome
pnpm typecheck   # astro check
pnpm build       # astro build
pnpm ci:check    # lint + typecheck + build
```

## Estructura

La barra superior activa el modo de baja estimulación (se guarda en `localStorage`, o se comparte con `?calma=1`).

- Paleta y movimiento: `src/styles/global.css` (`[data-calm="on"]`, `.reveal`).
- Portada: `src/components/home/Home.astro`. Eventos: `src/data/events.ts`.
- Las opciones A y C se descartaron; siguen en el historial de git (hasta el commit anterior a su retiro).

## Idiomas

Español en `/` e inglés en `/en/` (mismos slugs: `/quienes-somos` ↔ `/en/quienes-somos`), generados desde el mismo
archivo de `src/pages/[...lang]/`.

- Utilidades y textos compartidos: `src/lib/i18n.ts` (`getLang`, `localize`, `ui`). Cada página define sus textos como
  `es` / `en: typeof es` y enlaza con `localize(href, lang)`.
- Datos por idioma: `foundation[lang]`, `team[lang]`, `nav[lang]`, etc. Blog: `src/content/blog/es|en/` con el mismo
  nombre de archivo.
- Primera visita: el script del `<head>` en `Layout.astro` elige idioma según `navigator.languages` (español si no
  hay español ni inglés) y redirige. Al usar el selector del encabezado la elección se guarda en `localStorage`
  (`lang`) y manda sobre el navegador. Los bots no se redirigen.

## Contenido

- Datos estructurados: `src/data/` (fundación, equipo, aliados, producción, recursos).
- Blog: `src/content/blog/es|en/*.md` (colección `blog`).
- Imágenes migradas de Wix: `src/assets/wix/<página>/`; audios de Situaciones en `public/audio/situaciones/`.
