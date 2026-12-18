# teapoyamos

Demo del nuevo sitio de la Fundación TEApoyamos (Cali): migración desde Wix a Astro con tres direcciones de marca
intercambiables. Análisis en `docs/rebranding-analisis.md`; contexto de producto en `PRODUCT.md`.

## Stack

Astro 7 (estático) · TypeScript estricto · Tailwind CSS 4 · Biome · pnpm. Despliegue en Vercel con `noindex`
(`vercel.json`, que también trae las redirecciones 301 desde las URLs de Wix).

```sh
pnpm dev     # http://localhost:4321
pnpm lint    # Biome
pnpm build   # astro check + build
```

## Direcciones de marca

La barra superior cambia entre A · Rigor con calidez, B · Red de familias y C · Espectro, y activa el modo de baja
estimulación. El tema se guarda en `localStorage` y se puede compartir con `?tema=a|b|c`. `/direcciones` presenta la
comparativa.

- Tokens por tema: `src/styles/global.css` (`[data-theme="a|b|c"]`, `[data-calm="on"]`).
- Portadas distintas por tema: `src/components/home/HomeA|B|C.astro`; solo la activa queda visible.
- Datos de las direcciones: `src/data/directions.ts`.

## Contenido

- Datos estructurados: `src/data/` (fundación, equipo, aliados, producción, recursos).
- Blog: `src/content/blog/*.md` (colección `blog`).
- Imágenes migradas de Wix: `src/assets/wix/<página>/`; audios de Situaciones en `public/audio/situaciones/`.
