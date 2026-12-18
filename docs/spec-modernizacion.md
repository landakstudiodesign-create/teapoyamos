# Spec y plan · Modernización del sitio (3 estructuras, misma marca)

**Estado:** propuesta para aprobar. No hay implementación.
**Fecha:** 18 de diciembre de 2026
**Reemplaza:** el enfoque de "3 direcciones de marca" de `docs/rebranding-analisis.md` §6 y `DESIGN.md`.

---

## 1. Qué se entendió mal y cómo se corrige

| Lo que pidió el proyecto | Lo que se hizo |
|---|---|
| Modernizar la página. **No** cambiar logo ni colores. | Se crearon 3 "direcciones de marca": paletas nuevas (A azul petróleo, B terracota, C fucsia/violeta), tipografías nuevas y logo "evolucionado". |
| 3 opciones con **estructuras distintas**. | Las 3 comparten la misma estructura (hero, tarjetas, línea de tiempo, CTA). Solo cambian colores, tipografía y radios. |

**Corrección:** una sola identidad (la actual) y tres **arquitecturas de página** distintas. Lo que cambia entre A, B y C es el esqueleto, el ritmo de lectura y la navegación, no la marca.

### Hallazgo sobre la opción C actual
Es la peor para una persona autista, y la causa es medible en el código (`global.css`, `[data-theme="c"]`):

- Fucsia `#c2128a`, violeta `#8a24c9`, azul `#1f4fd8`, cian `#19a7f0`, coral `#f47a55` y amarillo `#ffc83d` **a la vez**, a saturación máxima y como bloques de color completos (`area-tile` con fondo sólido).
- Fondos con tres gradientes radiales de colores distintos (`--t-glow`) detrás del título.
- Títulos de hasta 6 rem con interletraje apretado (`-0.035em`).
- Seis colores de acento compitiendo en el primer viewport: no hay un foco único.

Esto contradice el propio `PRODUCT.md` ("sensory-friendly by default") y la guía consultada (§3). La opción "Baja estimulación" existe, pero un modo calmado **opcional** no arregla un diseño estridente **por defecto**.

---

## 2. Decisiones de marca (fijas)

1. **Logo:** el oficial, sin tocar (mariposa multicolor + "TEApoyamos"). Ya está así en `Logo.astro`/`Butterfly.astro`; no se modifica.
2. **Colores:** los del sitio actual y los del logo, **una sola paleta para las tres opciones**.
   - Neutros y base: grises del sitio `#2B2B2B` (texto), `#8F8F8F`, `#E2E2E2` (bordes), blanco.
   - Color de acción: el azul del sitio actual `#155DE9` (ya pasa 5.6:1 con blanco).
   - Celeste `#34CAFC`, naranja `#F49B4D` y verde `#3F7652` del sitio actual: apoyos puntuales (tabla §2.1).
   - Los colores del logo (magenta, violeta, azul, turquesa, naranja) **solo aparecen en la mariposa**, a tamaño pequeño o mediano. Nunca como fondo de bloques, texto ni gradientes de página.
3. **Tipografía:** una sola familia legible para las tres opciones (hoy hay seis cargadas). Propuesta: Figtree, que ya usa el logotipo. Peso 400/600/700, sin interletraje negativo en cuerpo.
4. **Se elimina** `data-theme` como selector de paleta. Se reemplaza por `data-layout="a|b|c"` que solo cambia estructura.

### 2.1 Tokens definitivos (Fase 0, verificados el 18-12-2026)

Medidos con estilos calculados en https://www.fundacionteapoyamos.org (área pintada por color) y en el tema de Wix (`--color_N`).

| Token | Hex | Origen en Wix | Uso | Contraste |
|---|---|---|---|---|
| `bg` | `#FFFFFF` | color_11 (≈70 % del área) | Fondo | — |
| `surface` | `#F7F7F7` | color_12 (≈20 % del área) | Bandas y bloques | — |
| `line` | `#E2E2E2` / `#C7C7C7` | color_13 | Bordes | — |
| `ink` | `#2B2B2B` | color_15 | Texto | 14.4:1 sobre blanco |
| `muted` | `#4D4D4D` | color_14 | Texto secundario | 8.5:1 |
| `primary` | `#155DE9` | color_18 | Botones, enlaces | 5.6:1 con blanco, **sin oscurecer** |
| `deep` | `#23324F` | color_20 | Bandas oscuras puntuales | 12.6:1 con blanco |
| `sky` | `#34CAFC` | color_44 (acento visible) | Solo decorativo o con texto `ink` | — |
| `orange` | `#F49B4D` | acento visible | Solo decorativo o con texto `ink` (CTA Apóyanos) | 6.1:1 con `ink` |
| `green` | `#3F7652` | acento puntual | Detalles | 5.3:1 con blanco |

Tipografía del sitio Wix: Avenir y Lato (más DIN, Proxima, Lulo). Avenir es de licencia; se usa **Figtree** (geométrica de la misma familia visual, ya usada por el logotipo) y se descartan las demás.

### 2.2 Respuestas del proyecto (18-12-2026)

1. Colores = los del sitio Wix actual; los del logo solo en la mariposa. **Confirmado.**
2. Cambian de estructura la home y las páginas importantes: **Quiénes somos, Acompañamiento a familias, Investigación (CIIS) y Recursos.** El resto comparte una plantilla común.
3. Se mantiene el selector en la demo con nombres claros: **Opción A · Documento, Opción B · Rutas, Opción C · Mosaico.**

---

## 3. Investigación

### 3.1 Diseño para personas autistas (fuentes)

Resumen de lo que coincide en las guías. Ojo: la evidencia específica para web es escasa y la mayoría es guía de práctica, no estudios; por eso se trata como criterio de diseño prudente, no como norma.

| Principio | Qué implica aquí | Fuente |
|---|---|---|
| Colores naturales, apagados y de menor brillo; evitar combinaciones que "chocan". | Fondos claros neutros, un solo color de acción, saturación baja en superficies. | [Universidad de St Andrews](https://digitalcommunications.wp.st-andrews.ac.uk/2019/07/08/designing-for-users-on-the-autistic-spectrum/), [Aspect Autism Friendly Design Guide 2025](https://www.aspect.org.au/uploads/documents/Aspect-Autism-Friendly-Design-Guide-July-2025.pdf) |
| El movimiento y las imágenes animadas distraen mucho. | Sin autoplay, sin parallax agresivo, sin carruseles automáticos. | [Universidad de Melbourne](https://unimelb.edu.au/accessibility/web-design-for-autism) |
| Layout consistente, navegación clara y predecible. | Mismo header y footer en las 3 opciones; la estructura cambia dentro del contenido. | [Aspect](https://www.aspect.org.au/uploads/documents/Aspect-Autism-Friendly-Design-Guide-July-2025.pdf) |
| Evitar bloques grandes de texto; apoyarse en visuales. | Párrafos cortos, listas, iconos de Phosphor ya instalados. | [Melbourne](https://unimelb.edu.au/accessibility/web-design-for-autism) |
| Que el usuario sepa qué hay en la página sin adivinar. | Índice visible o resumen al inicio de cada página larga. | [AASPIRE (PMC6485264)](https://pmc.ncbi.nlm.nih.gov/articles/PMC6485264) |
| Control sensorial por el usuario (paletas claro/oscuro, bajar color). | Se mantiene y mejora el modo "Baja estimulación". | [AASPIRE](https://pmc.ncbi.nlm.nih.gov/articles/PMC6485264), [Built In](https://builtin.com/design-ux/autism-designs) |
| Contraste mínimo 4.5:1. | Ya es política del repo (WCAG 2.2 AA). | [St Andrews](https://digitalcommunications.wp.st-andrews.ac.uk/2019/07/08/designing-for-users-on-the-autistic-spectrum/) |

Referencias de sitios del sector citadas por estas fuentes: Autistica (rediseño con meta explícita de diseño amigable para autismo, [caso DBA](https://effectivedesign.org.uk/sites/default/files/409%20-%20Autistica%20Website%20Redevelopment.pdf)) y National Autistic Society (personalización, según [Built In](https://builtin.com/design-ux/autism-designs)).

### 3.2 Patrones modernos para ONG (tendencias 2026)

Fuentes: roundups de agencias (sesgo promocional, útiles solo como mapa de patrones): [Krishaweb](https://www.krishaweb.com/blog/best-nonprofit-website-designs/), [Dorik](https://dorik.com/blog/best-nonprofit-website-examples), [Elevation Web](https://elevationweb.org/best-nonprofit-websites/), [Azuro](https://azurodigital.com/nonprofit-website-examples/).

Patrones que se repiten y son compatibles con baja estimulación:
- Hero con **una** idea y **una** acción, no un collage.
- Secciones con una intención por pantalla, separadas por mucho espacio en blanco.
- Rejillas modulares tipo bento para agrupar servicios.
- Cifras y línea de tiempo como elementos visuales, no como párrafos.
- Selector por perfil ("soy familia / colegio / investigador").
- Fotografía real grande en lugar de ilustración decorativa.

Patrones que se **descartan** por riesgo sensorial: carruseles automáticos, parallax profundo, texto que se mueve, cursores personalizados, vídeo de fondo, scroll-jacking, `scroll-snap: mandatory` a pantalla completa.

### 3.3 Animación y scroll (cómo hacerlo ligero)

- **CSS puro, sin librerías.** `animation-timeline: view()` y `animation-range` están en las tres engines según reportes de finales de 2026 (Firefox 159 sería la última pieza; hay una fuente anterior que la daba aún tras un flag, así que **hay que verificar en MDN/caniuse antes de depender de ello**). Fuentes: [WebKit](https://www.webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/), [Chrome](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/scroll-entry-exit-effects), [InfoQ](https://infoq.com/news/2026/12/firefox-159-scroll-animations).
- **Degradación segura:** el estado visible es el estado base. La animación solo se añade dentro de `@supports (animation-timeline: view())` **y** `@media (prefers-reduced-motion: no-preference)` **y** `html:not([data-calm="on"])`. Si algo falla, el contenido se ve; nunca queda en `opacity: 0`.
- **Qué animar:** solo `opacity` y `transform` (≤ 16 px, 400–600 ms, `ease-out`). Nada de rebotes ni giros.
- **Scroll bonito sin movimiento:** `scroll-behavior: smooth` (ya existe), `scroll-margin-top`, barra de progreso fina, índice lateral con sección activa, `position: sticky` para títulos y paneles, `scroll-snap-type: x proximity` solo en carruseles horizontales opcionales.

---

## 4. Las tres estructuras

Misma marca, mismo header/footer base, mismo contenido (`src/data/*`). Cambian la arquitectura y el ritmo de la página.

### A · Documento (editorial)
**Para:** universidades, MinCiencias, cooperantes, secretarías. **Idea:** se lee como un informe bien diseñado.

- **Hero:** columna izquierda de texto (título + 2 líneas + 1 botón); derecha una ficha de datos (hoy `record` en HomeA) sobre fondo blanco, **sin** bloque de color grande.
- **Estructura:** capítulos numerados `01 — 06`, cada uno con título a la izquierda (sticky) y contenido a la derecha (rejilla 4/8). En escritorio, **índice lateral fijo** con la sección activa resaltada.
- **Secciones:** 01 Quiénes somos · 02 Ejes · 03 Investigación (CIIS/AINCU, estudio 2026) · 04 Trayectoria (línea de tiempo vertical con línea que se dibuja al bajar) · 05 Aliados · 06 Publicaciones · cierre "Investiga con nosotros".
- **Animación:** aparición suave de cada capítulo (fade + 12 px), línea de tiempo que se dibuja, barra de progreso de lectura. Nada más.
- **Móvil:** el índice lateral pasa a un `<details>` "En esta página" arriba.

### B · Rutas (guía por perfil)
**Para:** familias, recién diagnosticadas o buscando ayuda rápida, desde celular. **Idea:** "dime quién eres y te llevo".

- **Hero:** título corto y pregunta "¿Cómo podemos ayudarte?" con **4 tarjetas grandes de perfil**: Soy familia · Soy docente o colegio · Soy profesional · Quiero investigar con ustedes. Cada una lleva a su ruta. WhatsApp siempre visible.
- **Estructura:** después del hero, una sección por perfil con "primeros pasos" en 3 pasos numerados (horizontal en escritorio, vertical en móvil). Franja fija de CIIS/AINCU para no perder el perfil académico.
- **Recursos:** una fila horizontal con `scroll-snap-type: x proximity` y flechas de teclado (guías, CAA, emociones, videos, apps). Manual, sin autoplay.
- **Secciones:** Rutas · Primeros pasos · Recursos destacados · Historias/Blog · Quiénes somos en 1 pantalla · Cómo apoyar.
- **Animación:** tarjetas que suben 8 px al hover/focus; resaltado del paso activo al bajar.
- **Móvil:** es la versión principal; las tarjetas de perfil ocupan todo el ancho.

### C · Mosaico (bento)
**Para:** público general, redes sociales, quien llega por curiosidad. **Idea:** una pantalla de vistazo, todo en bloques.

- **Hero:** título + mariposa (única fuente de color de la portada) sobre fondo neutro muy claro. **Sin gradientes de color.**
- **Estructura:** rejilla bento de bloques de distinta medida, todos con **fondo neutro** (blanco / gris muy claro) y borde fino. Cada bloque lleva un icono y, a lo sumo, un detalle de color de la paleta original. Bloques: 5 áreas, una cifra clave (fundación 2018, 6 universidades), foto real, último post, WhatsApp, "Apóyanos".
- **Secciones:** Mosaico de áreas · Foto + misión · Investigación (bloque ancho) · Línea de tiempo horizontal compacta · Aliados · Blog.
- **Animación:** bloques que aparecen en cascada corta (≤ 60 ms de diferencia, máx. 6 elementos), elevación de 2 px al hover.
- **Móvil:** el bento colapsa a una columna con los bloques más importantes primero.

### Qué cambia y qué no

| | A Documento | B Rutas | C Mosaico |
|---|---|---|---|
| Navegación interna | Índice lateral sticky | Selector de perfil | Rejilla de bloques |
| Lectura | Lineal, por capítulos | Por tarea | De vistazo |
| Densidad | Media | Baja | Media-alta (ordenada) |
| Scroll | Vertical con progreso | Vertical + carril horizontal manual | Vertical corto |
| Color | Neutro + 1 acción | Neutro + 1 acción | Neutro + 1 acción |
| Marca/logo/colores | Idénticos | Idénticos | Idénticos |

---

## 5. Reglas de color y movimiento (criterio de aceptación)

**Color**
- Máximo **un color de acción** visible por pantalla, más neutros.
- Prohibido: fondos de bloque en los colores del logo, gradientes de página, más de 3 matices distintos en un viewport (la mariposa no cuenta).
- Superficies: blanco, gris muy claro, borde `#E2E2E2`. Texto `#2B2B2B`.
- Todo texto ≥ 4.5:1; elementos de UI ≥ 3:1.

**Movimiento**
- Cero autoplay, cero bucles, cero parpadeo. Ninguna animación dura más de 600 ms ni se repite.
- Respeta `prefers-reduced-motion` **y** el interruptor "Baja estimulación" (ya existente).
- El modo "Baja estimulación" mantiene la estructura y: quita animaciones, baja saturación de imágenes y vuelve el naranja y el verde al azul. El logo no cambia nunca.

**Texto**
- Cuerpo ≥ 17 px, interlineado 1.6, ancho máximo ~68 ch, sin MAYÚSCULAS largas ni interletraje negativo en cuerpo.
- Títulos como máximo `clamp(2.2rem, 5vw, 3.5rem)` (hoy C llega a 6 rem).

---

## 6. Plan de implementación

**Avance (18-12-2026, rama `modernizacion-estructuras`):** Fases 0 a 5 hechas. Fase 6 verificada en local:
Lighthouse móvil en la home de las 3 opciones: rendimiento, accesibilidad y buenas prácticas 100 (SEO 63 solo por el
`noindex` de la demo); accesibilidad 100 en las 4 páginas importantes y `/opciones` para A, B y C; ~50 KB transferidos
en la home; teclado (orden de foco, selector con flechas, interruptor de calma con espacio) y modo calma comprobados en
Chrome. Pendiente: lector de pantalla, celular real y revisión con familias o personas autistas.

Cada fase termina en algo revisable. Orden pensado para validar con las directivas pronto.

### Fase 0 · Validar marca original (0.5 día)
- Capturar el sitio Wix actual (home y 2 páginas internas), extraer colores reales con cuentagotas y registrar los hex finales en este documento.
- Confirmar que el logo SVG actual (`Butterfly.astro`) coincide con el PNG oficial. No cambiarlo.
- **Salida:** tabla de tokens definitiva.

### Fase 1 · Base común (1 día)
- `global.css`: una sola paleta; eliminar `[data-theme="a|b|c"]` de colores, fuentes y radios; renombrar a `data-layout`.
- Una sola familia tipográfica; quitar `<Font>` sobrantes en `Layout.astro` (reduce peso de la home).
- Utilidades de movimiento compartidas: `.reveal`, `.draw-y`, `.read-progress`, todas dentro de `@supports` + `prefers-reduced-motion` + `data-calm`.
- `ThemeBar`: selector de **estructura** (A Documento · B Rutas · C Mosaico), sin muestras de color; mantiene el interruptor de calma.
- Actualizar `directions.ts` y `/direcciones` para describir estructuras (sin paletas).
- **Salida:** las 3 opciones se ven iguales en color y tipografía; solo falta la estructura.

### Fase 2 · Opción A Documento (1.5 días)
- Nuevo `HomeA.astro`: rejilla 4/8, índice lateral sticky con `IntersectionObserver` mínimo (sección activa) o CSS `animation-timeline` donde exista, barra de progreso.
- Línea de tiempo vertical animada; versión `<details>` del índice para móvil.

### Fase 3 · Opción B Rutas (1.5 días)
- Nuevo `HomeB.astro`: 4 tarjetas de perfil, pasos numerados, carril horizontal con `scroll-snap` y soporte de teclado.
- Datos de rutas en `src/data/` (reutilizando `pillars`, `site.nav`).

### Fase 4 · Opción C Mosaico (1.5 días)
- Nuevo `HomeC.astro`: rejilla bento (`grid-template-areas` por breakpoint), bloques neutros, cascada corta.
- Retirar `--t-glow`, `area-tile` de color pleno y tamaños 6 rem.

### Fase 5 · Páginas importantes e internas (2 días)
- **Con estructura propia por opción:** Quiénes somos, Acompañamiento a familias, Investigación (CIIS) y Recursos. A: capítulos + índice lateral. B: "qué necesitas" + pasos + siguiente acción. C: mosaico de bloques.
- **Resto:** un solo `PageHeader`/`Page` común. Contenido idéntico en todas.
- Reemplazar usos de `--area-*` de color por neutros + icono.

### Fase 6 · Calidad (1 día)
- Verificación: `pnpm build` (incluye `astro check`), `pnpm lint`, Lighthouse ≥ 95 en móvil, home < 200 KB, axe sin errores, navegación completa por teclado, `prefers-reduced-motion` y calma activados (no queda nada oculto ni moviéndose).
- Prueba en un celular de gama media real y revisión con una persona autista o su familia de la fundación, antes de que decidan.
- Actualizar `DESIGN.md`, `PRODUCT.md`, `README.md` y `.impeccable/` (hoy describen las 3 marcas).

**Total estimado:** 7–8 días de trabajo.

---

## 7. Archivos afectados

| Archivo | Cambio |
|---|---|
| `src/styles/global.css` | Paleta única, fuera `[data-theme]`; tokens de movimiento; `data-layout` |
| `src/layouts/Layout.astro` | Script de `?tema=` → `?estructura=`; una sola fuente |
| `src/components/ThemeBar.astro` | Selector de estructura |
| `src/components/home/HomeA/B/C.astro` | Reescritura completa (A, B, C distintos) |
| `src/components/Header.astro`, `PageHeader.astro`, `Footer.astro` | Quitar variantes de color por tema |
| `src/data/directions.ts`, `src/pages/direcciones.astro` | Describir estructuras |
| `DESIGN.md`, `PRODUCT.md`, `.impeccable/design.json` | Reescribir |
| `Logo.astro`, `Butterfly.astro`, `public/favicon*` | **Sin cambios** |

---

## 8. Riesgos

| Riesgo | Mitigación |
|---|---|
| Hex "originales" mal tomados | Fase 0 con captura real y aprobación. |
| Scroll-driven CSS no soportado en algún navegador | Contenido visible por defecto; animación como mejora progresiva. |
| Diferencias entre A/B/C se vuelven solo visuales | Cada una se evalúa por cómo se **navega**, no por cómo se ve (tabla §4). |
| Evidencia limitada sobre diseño web para autismo | Pedir revisión a personas autistas de la red antes de decidir. |
| Alcance: 25+ páginas internas | Solo la home difiere por completo; internas comparten componentes (Fase 5). |

---

## 9. Preguntas abiertas

Resueltas en §2.2. Ninguna pendiente.
