# Rebranding y migración a Astro · Fundación TEApoyamos

**Tipo de documento:** análisis. Aquí no hay implementación.
**Fecha:** 18 de diciembre de 2026
**Fuente:** revisión técnica y de contenido de https://www.fundacionteapoyamos.org (HTML público, configuración de tema de Wix y páginas indexadas)

---

## 1. Resumen ejecutivo

- El sitio actual está en **Wix** (plantilla con edición en el editor, "Wix Thunderbolt"). Tiene **105 páginas registradas**, pero solo **unas 20 están en el menú**. El resto son copias ("copia-de-…"), pop-ups, páginas huérfanas o 404.
- La fundación **cambió de posicionamiento** entre 2023 y 2026. Antes se presentaba como red de familias con recursos caseros; ahora es **una organización de familias con un centro de investigación (CIIS) y un grupo registrado en MinCiencias (AINCU)**. El sitio mezcla las dos identidades y eso se nota en el tono, el diseño y el SEO.
- **No existe un sistema de marca.** La paleta del tema es la de Wix por defecto, conviven más de 7 tipografías y el logo es un PNG de 267×79 px sin versión vectorial.
- **Migrar a Astro es viable y muy recomendable.** Es un sitio de contenido casi estático, con 4 posts de blog, un formulario de contacto, un enlace externo de donación y algunas piezas interactivas sencillas. Lo único de Wix que no tiene equivalente directo (miembros, foro, wallet) **ya no funciona o no se usa**.
- **Propuesta:** construir un solo proyecto Astro con **3 direcciones de marca** (A, B y C, sección 6), desplegadas como **3 URLs de vista previa** para que la fundación las compare y elija una.

---

## 2. Diagnóstico del sitio actual

### 2.1 Inventario de contenido (lo que está en el menú)

| Sección del menú | URL actual | Contenido | Estado |
|---|---|---|---|
| ¿Quiénes somos? (inicio) | `/` | Origen (2018), misión, visión 2032, 5 principios | ✅ Bueno, actualizado |
| Historia | `/copia-de-quiénes-somos` | Línea de tiempo 2017–2026 | ⚠️ Conserva el **texto de ejemplo de la plantilla Wix** ("This is your About section…") |
| Equipo | `/copia-de-historia-1` | 5 personas con perfil | ✅ Bueno |
| Aliados y redes | `/copia-de-quiénes-somos-1` | 6 universidades, sector productivo, ONG y colegio | ✅ Bueno |
| CIIS – Investigación | `/copia-de-aliados-y-redes` | Qué es el CIIS, ética, alianzas | ✅ Bueno |
| Participaciones | `/copia-de-historia-3` | Registro de investigaciones, tesis, ponencias y programas | ✅ Es el contenido más rico del sitio |
| Grupo AINCU | `/copia-de-ciis-investigación` | Grupo, 3 líneas, investigadores | ✅ Bueno (repite el bloque de equipo) |
| Proyectos | `/copia-de-grupo-aincu` | Promete un "registro completo" | ❌ **El listado no aparece**: está vacío o sin publicar |
| Asesorías | `/copia-de-aliados-y-redes-1` | Intro y dos botones (Educativa, Especializada) | ⚠️ Muy delgado |
| Inclusión educativa | `/copia-de-asesorías` | Marco legal y 3 accesos (familias, colegios, profesionales) | ✅ Bueno |
| Conócenos | `/about-1` | Estadísticas interactivas (68 personas) | ❌ Valores de relleno (15 % en todo) y categorías obsoletas (Kanner, Asperger, Rett) |
| Investigación | `/single-project` | Un párrafo sobre el CIIS | ⚠️ Repite el contenido de la página del CIIS |
| Situaciones | `/situaciones` | Emociones en situaciones (ansioso, culpa, enojo, triste) | ⚠️ Las subpáginas de cada situación dan 404 |
| Habilidades de aprendizaje | `/estilos-de-aprendizaje` | Test de estilos de aprendizaje | ⚠️ Solo tiene títulos, sin contenido real |
| Ejercicios de habilidades | `/general-5` | — | ❌ Vacía |
| Documentación | `/documentación` | Índice: CAA y pragmática | ✅ |
| Comunicación CAA | `/comunicación-caa` | Texto explicativo | ✅ |
| Comunicación pragmática | `/comunicación-pragmatica` | Texto explicativo | ✅ |
| Herramientas para la comunidad | `/herramientas-para-la-comunidad` | Índice: videos, apps, actividades, material | ✅ |
| Para cuidadores (blog) | `/blog` | 4 posts (2023 y 2026) | ✅ Poco volumen |
| Eventos | `/event-list` | "No hay eventos" | ❌ Vacía |
| Contacto | `/contact-8` | Formulario, teléfono y correo | ✅ |
| Apóyanos | Enlace externo | Portal de pagos Davivienda | ✅ Se mantiene igual |

### 2.2 Contenido oculto que sí vale la pena

Estas páginas existen y tienen contenido útil, pero **no están en el menú**:

| URL | Contenido |
|---|---|
| `/actividades` | 11 actividades para casa (puzzle, juguetes sensoriales, pictogramas, bingo…) |
| `/videos` | Videos educativos: lenguaje, motricidad, experiencias sensoriales, autonomía |
| `/productos-digitales` | Apps recomendadas: Pictello, Proloquo2Go, Día a Día, Tuli Emociones, ABA Planet… |
| `/material-didáctico` | Descargables: cómics, pictogramas, puzles, títeres |
| `/reconocimiento` | 6 emociones básicas con descripción |

Además hay **unas 85 páginas basura**: alrededor de 40 "copia-de-…", 11 pop-ups, páginas de miembros, foro, wallet y notificaciones (el widget del foro ni siquiera carga) y subpáginas de situaciones que dan 404.

### 2.3 Problemas de marca y comunicación

1. **El SEO contradice el posicionamiento actual.** La meta descripción dice *"Terapias integradas para autismo… Evaluaciones Diagnósticas y Neuropsicológicas"* y el título dice *"terapias para autismo en Cali"*. Sin embargo, la fundación se presenta como **no asistencialista**, centrada en derechos, asesoría e investigación. En Google aparece como un centro de terapias que no es.
2. **Dos identidades conviven.** Una es la red de familias de 2023, con recursos caseros, tono informal y signos de exclamación. La otra es la del CIIS/AINCU de 2026, institucional, académica y con enfoque de derechos. Se necesita una **arquitectura de marca**: una marca madre y una submarca de investigación.
3. **Errores visibles:** "Qienes somos", "Cronstruye", "discpacidad", "Contactános", "Animate", "Mas documentación", "Asesorías" partido en dos ("A / sesorías") y "Apóyanos" partido ("A / póyanos").
4. **Datos de "Conócenos" no confiables.** Además usa clasificaciones superadas: desde el DSM-5 el Asperger y el Kanner ya no son categorías separadas, y el síndrome de Rett no se clasifica como TEA. Para una organización que investiga, **esto le resta credibilidad**.
5. **Hay dos correos de contacto** (teapoyamos@gmail.com y gerenciateapoyamos@gmail.com), ambos de Gmail. Un dominio propio (`contacto@fundacionteapoyamos.org`) daría más seriedad ante universidades y cooperantes.
6. **Imágenes generadas con IA** (archivos "ChatGPT Image 7 sept 2026…"). En una organización de familias reales esto le resta autenticidad. Conviene **fotografía real con consentimiento informado**: hay menores y personas con discapacidad, así que aplica la Ley 1581 de 2012 de habeas data. Si se sigue usando IA, debería ser solo para ilustración, no para retratos.

### 2.4 Problemas técnicos

| Problema | Impacto |
|---|---|
| Wix Thunderbolt: página de unos 750 KB de HTML más JS pesado | Carga lenta en móviles de gama media (el público objetivo usa celular y WhatsApp) |
| Las URLs no describen el contenido (`/copia-de-historia-3` corresponde a "Participaciones") | SEO pobre y enlaces confusos al compartir |
| Los `alt` de las imágenes son nombres de archivo ("lOgO.png", "Rectangle 57.png", "image 45.png") | **Accesibilidad deficiente**. Es grave en una organización de discapacidad. |
| 7+ familias tipográficas (Avenir, Lato, DIN Next, Proxima Nova, Poppins, Lulo, Bree) | Inconsistencia visual y peso extra |
| El título OG de la home es "¿Quiénes somos?" | Al compartir en WhatsApp o redes no aparece el nombre de la fundación |
| Hay estadísticas que dependen de interacción para mostrar datos | No son accesibles con teclado ni lector de pantalla |

---

## 3. Marca actual

### 3.1 Logo

- **Símbolo:** una forma orgánica que parece **mariposa o flor**, con pétalos en degradado multicolor (magenta, rosa, violeta, azul, turquesa, verde y naranja).
- **Logotipo:** "TEApoyamos" en sans-serif geométrica gris oscuro. Juega con la sigla **TEA** (Trastorno del Espectro Autista) dentro de "te apoyamos".
- **Archivo:** solo hay un PNG de 267×79 px. **No hay SVG, versión monocroma, versión para fondo oscuro ni ícono cuadrado** para redes o favicon.

**Lo que funciona:** el símbolo multicolor conecta con el **espectro** y con el arcoíris que usa la comunidad neurodivergente (infinito arcoíris), y **evita la pieza de rompecabezas**, que gran parte de la comunidad autista rechaza. Es una buena base y conviene **conservarla y evolucionarla**, no reemplazarla.

**Lo que no funciona:** el degradado complejo se pierde en tamaños pequeños y en impresión a una tinta, y el logotipo es genérico.

### 3.2 Colores actuales

El tema de Wix no tiene una paleta propia. Estos son los colores más usados:

| Color | Hex | Origen |
|---|---|---|
| Azul Wix | `#155DE9` / `#116DFF` | Predeterminado del tema |
| Azul claro | `#83A8F0`, `#7FCCF7`, `#34CAFC` | Tema |
| Naranja | `#F49B4D`, `#FF8044` | Uso puntual |
| Verde | `rgb(63,118,82)` = `#3F7652` | Uso puntual |
| Grises | `#2B2B2B`, `#8F8F8F`, `#E2E2E2` | Texto y bordes |
| Del tema sin usar | rojo `#ED1C24`, azul `#0088CB`, amarillo `#FFCB05` | Restos de la plantilla |

**Conclusión:** la paleta no sale del logo. Hay que construirla **desde el símbolo**.

### 3.3 Activos existentes

- Redes: Facebook `TEApoyamosCali` e Instagram `@tea.poyamos`, más un video de YouTube embebido.
- Unas 54 imágenes en el CDN de Wix (`static.wixstatic.com`). Se pueden descargar en resolución original para la migración, pero hay que **verificar derechos y consentimiento** de cada foto.
- Ilustraciones de emociones (Culpable, Asco, Miedo…) y gráficos de estadísticas.

---

## 4. Estrategia de rebranding

### 4.1 Arquitectura de marca propuesta

```
Fundación TEApoyamos            ← marca madre (familias, derechos, acompañamiento)
 ├── CIIS TEApoyamos            ← submarca investigación (mismo símbolo, variante sobria)
 │    └── Grupo AINCU           ← sello académico (para publicaciones / GrupLAC)
 └── Ruta Inclusión             ← programa / servicio para colegios
```

### 4.2 Mensaje central

**Propuesta de eslogan:** *"Familias que investigan, acompañan y transforman."*

Otras opciones:
- *"Del derecho a la vida cotidiana."*
- *"Autismo y neurodiversidad: conocimiento hecho con las familias."*

**Lineamientos de tono:**
- Hablar desde los derechos y no desde la caridad: "acompañamos", no "ayudamos a los necesitados".
- Lenguaje respetuoso y actual. Usar "personas autistas" o "personas con autismo" según la preferencia de la comunidad y evitar "padecer" o "sufrir de".
- Cálido pero riguroso: frases cortas, sin exceso de signos de exclamación.
- Explicar las siglas siempre la primera vez que aparecen (TEA, PIAR, CAA, CIIS).

### 4.3 Nueva estructura del sitio y redirecciones

| Nueva sección | URL nueva | Viene de |
|---|---|---|
| Inicio | `/` | `/home`, `/` |
| Quiénes somos | `/quienes-somos` | `/` (misión y visión) |
| — Historia | `/quienes-somos/historia` | `/copia-de-quiénes-somos` |
| — Equipo | `/quienes-somos/equipo` | `/copia-de-historia-1` |
| — Aliados | `/quienes-somos/aliados` | `/copia-de-quiénes-somos-1` |
| Qué hacemos | `/que-hacemos` | — (nueva) |
| — Acompañamiento a familias | `/que-hacemos/familias` | Contenido repartido |
| — Asesoría en inclusión educativa | `/que-hacemos/inclusion-educativa` | `/copia-de-asesorías`, `/copia-de-aliados-y-redes-1` |
| — Ruta Inclusión (colegios) | `/que-hacemos/ruta-inclusion` | Participaciones |
| Investigación (CIIS) | `/investigacion` | `/copia-de-aliados-y-redes`, `/single-project` |
| — Grupo AINCU | `/investigacion/aincu` | `/copia-de-ciis-investigación` |
| — Producción y participaciones | `/investigacion/produccion` | `/copia-de-historia-3` |
| — Proyectos | `/investigacion/proyectos` | `/copia-de-grupo-aincu` (**falta el contenido**) |
| Recursos para familias | `/recursos` | `/herramientas-para-la-comunidad`, `/documentación` |
| — Comunicación (CAA y pragmática) | `/recursos/comunicacion` | `/comunicación-caa`, `/comunicación-pragmatica` |
| — Emociones | `/recursos/emociones` | `/situaciones`, `/reconocimiento` |
| — Actividades y material | `/recursos/actividades` | `/actividades`, `/material-didáctico` |
| — Videos y apps | `/recursos/videos`, `/recursos/apps` | `/videos`, `/productos-digitales` |
| Blog / guías | `/blog` | `/blog`, `/post/*` |
| Apóyanos | `/apoyanos` | Donación, alianzas y voluntariado |
| Contacto | `/contacto` | `/contact-8` |

**Se eliminan:** `/about-1` (hasta tener datos reales del estudio de caracterización de 2026), `/general-5`, `/event-list` (hasta que haya eventos), foro, miembros, wallet y todas las páginas "copia-de" restantes.

**Se reemplaza:** el "test de estilos de aprendizaje" se rediseña o se retira. No tiene contenido y, como test sin validación, puede chocar con el principio de "prácticas basadas en evidencia".

**Importante:** todas las URLs viejas deben tener **redirección 301** para no perder el posicionamiento ni romper enlaces compartidos en WhatsApp.

---

## 5. ¿Es viable en Astro?

**Sí. Viabilidad alta.** Así se resuelve cada funcionalidad de Wix:

| Funcionalidad Wix | Equivalente en Astro | Complejidad |
|---|---|---|
| Páginas de contenido (~25 reales) | Páginas `.astro` y Markdown/MDX | Baja |
| Blog (4 posts) | Content Collections (Markdown) y RSS con `@astrojs/rss` | Baja |
| Formulario de contacto | Formspree, Web3Forms o el formulario nativo de Netlify/Cloudflare (sin servidor propio) | Baja |
| Donaciones | Se mantiene el enlace al portal Davivienda | Nula |
| Línea de tiempo, equipo, aliados | Colecciones de datos (JSON/YAML) y componentes | Baja |
| Estadísticas interactivas | Gráficos SVG estáticos y accesibles, sin JS | Baja |
| Emociones y situaciones (flujo con opciones) | Páginas estáticas o una "isla" pequeña de JS | Media |
| Videos de YouTube | `lite-youtube-embed` (no carga YouTube hasta el clic) | Baja |
| Imágenes | `astro:assets` (AVIF/WebP, tamaños responsivos) | Baja |
| Eventos | Colección de contenido si se reactivan | Baja |
| Miembros, foro, wallet | **No se migran**: hoy no funcionan | — |
| SEO (sitemap, OG, schema) | `@astrojs/sitemap` y Schema.org `NGO` / `ResearchOrganization` | Baja |
| Redirecciones 301 | `redirects` en `astro.config` o archivo `_redirects` del hosting | Baja |

### 5.1 El punto crítico: ¿quién edita el sitio?

En Wix, el equipo (Gina y Betsy) puede editar sin programar. **Si esto se pierde, el sitio vuelve a quedar desactualizado.** Hay que incluir un CMS:

| Opción | Cómo funciona | Pros | Contras |
|---|---|---|---|
| **Keystatic** (recomendado) | Panel visual que guarda en el repo de GitHub | Gratis, integración nativa con Astro, edición amigable | Quien edita necesita cuenta de GitHub, o usar Keystatic Cloud (tiene plan gratuito) |
| Decap CMS / Sveltia CMS | Panel `/admin` basado en git | Gratis y maduro | Configuración en YAML, interfaz más austera |
| TinaCMS | Edición visual | Muy amigable | Servicio en la nube con límites en el plan gratuito |
| Sin CMS | El desarrollador edita el Markdown | Cero costo | Dependencia total de un técnico |

### 5.2 Hosting y dominio

| Hosting | Costo | Comentario |
|---|---|---|
| **Cloudflare Pages** (recomendado) | Gratis | Ancho de banda ilimitado, vistas previas por rama, redirecciones y formularios con Workers |
| Netlify | Gratis (con límites) | Formularios nativos y vistas previas por rama |
| Vercel | Gratis (Hobby) | El plan Hobby es para uso **no comercial**; con donaciones conviene revisar los términos |
| GitHub Pages | Gratis | Sin vistas previas por rama ni redirecciones de servidor |

- **Dominio:** `fundacionteapoyamos.org` está conectado a un plan premium de Wix. Hay que confirmar **dónde está registrado**. Si se compró en Wix, toca transferirlo; si es externo, basta con cambiar el DNS. **No se debe cancelar Wix hasta que el sitio nuevo esté en producción y las redirecciones estén probadas.**
- **Ahorro:** se deja de pagar el plan premium de Wix.
- **Correo con dominio propio:** Cloudflare Email Routing es gratis para reenviar `contacto@` a los Gmail actuales.

### 5.3 Metas de calidad

- Lighthouse ≥ 95 en rendimiento, accesibilidad, buenas prácticas y SEO.
- **WCAG 2.2 AA** como mínimo. Para esta organización es parte de la marca, no un extra:
  - contraste 4.5:1;
  - navegación completa con teclado;
  - `alt` reales;
  - respeto a `prefers-reduced-motion`;
  - nada de animaciones automáticas ni autoplay;
  - tipografía legible.
- **Diseño sensorialmente amable:** sin destellos, sin carruseles automáticos, con espacios amplios, jerarquía predecible y un modo de "baja estimulación" opcional.
- Peso de la página de inicio menor a 200 KB de transferencia, frente a los más de 750 KB de HTML actuales antes de cargar el JS.

---

## 6. Tres direcciones de marca y de página

Las tres comparten el mismo contenido y la misma estructura (sección 4.3). Lo que cambia es **la personalidad visual, la paleta, la tipografía, el tratamiento del logo y el orden de la página de inicio**. Cada una se desplegaría en su propia URL de vista previa.

### Opción A · "Rigor con calidez" (institucional y académica)

**Para quién:** universidades, cooperantes, MinCiencias, secretarías de educación y salud. Pone al frente al **CIIS y la investigación**.

**Personalidad:** seria, confiable y sobria, con un toque humano.

**Paleta:**

| Rol | Color | Hex |
|---|---|---|
| Primario (títulos, botones) | Azul petróleo | `#0B3C5D` |
| Secundario | Turquesa | `#1B998B` |
| Acento (CTA donación) | Coral | `#E4572E` |
| Fondo cálido | Arena | `#F6F1E9` |
| Texto | Tinta | `#1F2933` |
| Bordes y apoyo | Gris azulado | `#D9E2EC` |

**Tipografía:** *Source Serif 4* en títulos (tono académico) y *Atkinson Hyperlegible* en el texto, una fuente diseñada para máxima legibilidad.

**Logo:** el símbolo multicolor se mantiene **solo como sello**; en la interfaz se usa una versión monocroma azul petróleo. Logotipo en serif. Para la submarca, "CIIS TEApoyamos" va debajo con una línea fina.

**Inicio:**
1. Hero con titular y cifras: "Desde 2018 · 6 universidades aliadas · Grupo registrado en MinCiencias".
2. Tres pilares: acompañar, formar, investigar.
3. Investigación destacada (estudio de caracterización 2026).
4. Línea de tiempo.
5. Aliados (logos).
6. Publicaciones y blog.
7. CTA "Investiga con nosotros".

**Referencias:** sitios de centros de investigación de universidades y de think tanks sociales.

**Riesgo:** puede sentirse fría para las familias. La solución es usar fotografía real y cálida.

---

### Opción B · "Red de familias" (comunitaria y cálida)

**Para quién:** familias y cuidadores de Cali y del Valle. Pone al frente el **acompañamiento y los recursos**.

**Personalidad:** cercana, acogedora, de "aquí te entendemos", sin infantilizar.

**Paleta:**

| Rol | Color | Hex |
|---|---|---|
| Primario | Terracota | `#B4532A` (versión oscura para texto); `#D9734E` para superficies |
| Secundario | Verde salvia | `#5E8C6A` |
| Acento | Mostaza | `#E9A623` (solo en superficies grandes, nunca en texto sobre claro) |
| Fondo | Crema | `#FFF8EF` |
| Texto | Café profundo | `#2E2A26` |
| Apoyo | Durazno claro | `#FBE3D3` |

**Tipografía:** *Nunito* o *Lexend* en títulos (redondeada y amable) y *Atkinson Hyperlegible* en el texto.

**Logo:** el símbolo **se simplifica a 5 pétalos de color plano** (sin degradado) usando la paleta cálida. Logotipo en sans redondeada. La sílaba "TEA" va en peso bold para reforzar el juego de palabras.

**Inicio:**
1. Hero con foto real de familia (con consentimiento) y el texto "¿Tu hijo o hija acaba de recibir un diagnóstico? No estás sola, no estás solo".
2. Accesos rápidos: "Soy familia", "Soy colegio", "Soy profesional".
3. Recursos destacados: CAA, emociones, actividades.
4. Guías del blog (derechos, PIAR, signos de alarma).
5. Testimonios de familias.
6. Botón grande de WhatsApp.
7. Apóyanos.

**Referencias:** sitios de organizaciones de familias y ONG comunitarias.

**Riesgo:** puede opacar la apuesta investigativa de 2026. La solución es una franja fija de "Investigación CIIS" en el inicio.

---

### Opción C · "Espectro" (neurodiversidad, contemporánea)

**Para quién:** todos los públicos, con una marca **más distintiva y memorable**. Pone al frente la **identidad neurodivergente** y el símbolo.

**Personalidad:** moderna, luminosa y orgullosa. Neurodiversidad como identidad, no como déficit.

**Paleta (sale directamente de los pétalos del logo):**

| Rol | Color | Hex |
|---|---|---|
| Magenta | Pétalo 1 | `#C2185B` |
| Violeta | Pétalo 2 | `#6A4C93` |
| Azul | Pétalo 3 | `#1982C4` |
| Turquesa | Pétalo 4 | `#0E9594` |
| Naranja | Pétalo 5 | `#F08A24` |
| Base | Blanco | `#FFFFFF` |
| Texto | Tinta violeta | `#1A1A2E` |

Cada sección del sitio tiene asignado **un color del espectro**: Familias → naranja, Inclusión educativa → azul, Investigación → violeta, Recursos → turquesa, Apóyanos → magenta. Así el color también orienta la navegación, lo que ayuda a la previsibilidad.

**Tipografía:** *Lexend* (diseñada para facilitar la lectura y con buena recepción en comunidades neurodivergentes) en títulos y texto, o *Atkinson Hyperlegible* en el texto.

**Logo:** **redibujado vectorial** del símbolo actual, con pétalos más limpios y geométricos y un degradado controlado de 5 tonos. Incluye una versión animada **solo al cargar y respetando `prefers-reduced-motion`**, ícono cuadrado para redes y favicon.

**Inicio:**
1. Hero con el símbolo grande y el mensaje "El autismo es un espectro. El apoyo también".
2. Cinco tarjetas de color (una por área).
3. Principios en formato visual (modelo social, presunción de competencia…).
4. Investigación.
5. Recursos.
6. Aliados.
7. Contacto.

**Referencias:** marcas de organizaciones de autodefensa neurodivergente con identidades contemporáneas.

**Riesgos:**
- Con muchos colores, la página puede resultar **sobreestimulante**. Por eso el fondo debe ser blanco, solo un color por pantalla, sin degradados grandes y con un interruptor de "baja estimulación" que pase a monocromo.
- Es la opción que más trabajo de diseño de logo requiere.

---

### 6.1 Comparativa

| Criterio | A · Rigor con calidez | B · Red de familias | C · Espectro |
|---|---|---|---|
| Credibilidad ante academia y cooperantes | ⭐⭐⭐ | ⭐ | ⭐⭐ |
| Cercanía con familias | ⭐⭐ | ⭐⭐⭐ | ⭐⭐ |
| Distintividad y recordación | ⭐ | ⭐⭐ | ⭐⭐⭐ |
| Coherencia con el logo actual | ⭐⭐ | ⭐⭐ | ⭐⭐⭐ |
| Coherencia con el posicionamiento 2026 | ⭐⭐⭐ | ⭐ | ⭐⭐ |
| Facilidad de mantener AA de contraste | ⭐⭐⭐ | ⭐⭐ | ⭐⭐ |
| Esfuerzo de diseño | Bajo | Medio | Alto |

**Recomendación preliminar:** la **C con la estructura de la A**. Es decir, la identidad de espectro (diferenciadora y fiel al logo) con un inicio que priorice la credibilidad institucional e incluya los accesos rápidos por perfil de la B. Aun así, la idea es **mostrar las tres** y que la fundación decida.

### 6.2 Cómo desplegar las 3 opciones para mostrarlas

- **Un solo repositorio Astro**, con el contenido compartido en Content Collections y **3 temas** (tokens de color, tipografía y variante de logo) más 3 variantes de la página de inicio.
- **Tres ramas** (`opcion-a`, `opcion-b`, `opcion-c`) en Cloudflare Pages, cada una con su URL de vista previa. Por ejemplo: `opcion-a.teapoyamos.pages.dev`.
- Estas vistas previas deben estar en **`noindex`** para que Google no las indexe.
- Se presentan a la fundación con una **página comparativa** de las tres URLs y se recoge el feedback antes de elegir.
- La opción elegida pasa a `main`, se conecta al dominio y se activan las redirecciones 301.

---

## 7. Entregables de marca necesarios (independientes de la opción)

- [ ] Logo vectorial (SVG) en versión principal, horizontal, vertical, solo símbolo, monocroma (positiva y negativa) y favicon/ícono de app.
- [ ] Submarca **CIIS TEApoyamos** y sello **AINCU**.
- [ ] Paleta con tokens: primario, secundario, acento, fondos y estados, cada uno con su contraste verificado.
- [ ] Sistema tipográfico: 2 familias como máximo, autoalojadas.
- [ ] Guía de tono y vocabulario (lenguaje respetuoso sobre autismo y discapacidad).
- [ ] Plantillas para redes (Instagram y Facebook) y para presentaciones académicas.
- [ ] Banco de fotografía real con formato de **consentimiento y asentimiento** (Ley 1581 de 2012).
- [ ] Imagen OG para compartir en WhatsApp y redes.

## 8. Contenido que la fundación debe entregar o validar

1. **El listado de proyectos** (más de 30 actividades desde 2017), que hoy no se ve en el sitio.
2. Las fechas exactas que faltan en la línea de tiempo, como el Foro Regional de Capacidad Legal.
3. **Fotos del equipo** y fotos reales de actividades, con su autorización.
4. Logos de aliados y permiso para usarlos.
5. La decisión sobre la meta descripción: ¿ofrecen terapias o evaluaciones diagnósticas? Hoy el SEO dice que sí y el contenido dice que no.
6. Los datos reales para reemplazar "Conócenos", idealmente los resultados del estudio de caracterización de 2026.
7. El detalle de las asesorías "Educativa" y "Especializada": qué incluyen y a quién van dirigidas.
8. Dónde está registrado el dominio y quién tiene acceso.
9. Quién va a editar el sitio y con qué frecuencia (esto define el CMS).

## 9. Fases sugeridas

| Fase | Contenido | Resultado |
|---|---|---|
| 0. Validación | Revisar este documento con Gina y Betsy y recoger el contenido de la sección 8 | Alcance cerrado |
| 1. Marca | Bocetos de logo y paletas de las 3 opciones | 3 moodboards |
| 2. Prototipos | Proyecto Astro con contenido real y 3 temas desplegados | 3 URLs de vista previa |
| 3. Decisión | Presentación y feedback | Opción elegida |
| 4. Producción | Pulir la opción elegida, conectar el CMS, el formulario, el SEO y las redirecciones | Sitio listo |
| 5. Lanzamiento | Cambio de DNS, monitoreo de 404 y Search Console | Sitio en producción |
| 6. Cierre de Wix | Tras 2 a 4 semanas estables, cancelar el plan de Wix | Ahorro |

## 10. Riesgos

| Riesgo | Mitigación |
|---|---|
| El equipo no puede editar el sitio sin ayuda técnica | CMS (Keystatic o Decap) y una capacitación corta |
| Pérdida de SEO al cambiar las URLs | Redirecciones 301 completas, envío del sitemap y seguimiento en Search Console |
| Fotos de menores sin consentimiento | Formato de consentimiento antes de publicar e ilustración como alternativa |
| Dominio bloqueado en Wix | Verificar el registrador antes de empezar |
| Sobreestimulación visual (opción C) | Reglas de uso de color, modo de baja estimulación y pruebas con personas autistas de la red |
| Contenido incompleto (Proyectos, Asesorías) | Lanzar con lo que hay y marcar esas secciones como prioridad de contenido |
