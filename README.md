# teapoyamos

Demo del nuevo sitio de la Fundación TEApoyamos (Cali): migración desde Wix a Astro con tres estructuras de página
sobre la marca actual. Spec y plan en `docs/spec-modernizacion.md`; contexto de producto en `PRODUCT.md`.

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

## Opciones de estructura

La barra superior cambia entre Opción A · Documento, Opción B · Rutas y Opción C · Mosaico, y activa el modo de baja
estimulación. La opción se guarda en `localStorage` y se comparte con `?opcion=a|b|c`. `/opciones` presenta la
comparativa (`/direcciones` redirige ahí).

- Paleta única y movimiento: `src/styles/global.css` (`[data-layout]`, `[data-calm="on"]`, `.reveal`, `.bento`).
- Piezas compartidas: `src/components/options/` (`DocLayout`, `Chapter`, `ActionCards`, `Accordion`).
- Portadas: `src/components/home/HomeA|B|C.astro`. Páginas con estructura propia: Quiénes somos, Acompañamiento a
  familias, Investigación y Recursos (bloques `.only-a|b|c`).
- Datos de las opciones: `src/data/options.ts`.

## Contenido

- Datos estructurados: `src/data/` (fundación, equipo, aliados, producción, recursos).
- Blog: `src/content/blog/*.md` (colección `blog`).
- Imágenes migradas de Wix: `src/assets/wix/<página>/`; audios de Situaciones en `public/audio/situaciones/`.
