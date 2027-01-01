---
name: portafolio
description: Brief del portafolio personal (objetivo, secciones, reglas de contenido y calidad). Úsalo antes de diseñar, escribir o revisar cualquier parte del sitio.
---

# Portafolio de experiencia y proyectos

**Objetivo:** que un reclutador o cliente entienda en menos de un minuto qué hace la persona, qué ha construido y cómo contactarla.

## Estructura
- La vista extendida es la de por defecto.
- Vista simple (`/simple/`, `/es/simple/`): una sola página con todo el contenido: presentación y contacto, experiencia, proyectos personales, habilidades, educación y certificados.
- Vista extendida (`/`, `/es/`, más `/experience/`, `/projects/`, `/skills/`, `/education/`): la portada llena la pantalla con nombre, menú e introducción; cada sección (`experience`, `projects`, `skills`, `education` con certificados) es su propia página Astro; los enlaces funcionan sin JS.
- Proyectos laborales (GS1, Alertandote, Monopolio, Coppel): dentro de su empleo en Experiencia, sin repetirlos en viñetas.
- Proyectos personales: sección propia (`personalProjects` en `src/data/cv.ts`); sin datos se muestra un `TODO:`. No inventarlos ni deducirlos de carpetas o repositorios.
- Cada proyecto: qué hace, rol propio, stack (con iconos de `devicons` y siempre el nombre), resultado y enlace cuando existan.
- Previews solo en la vista extendida (campo `preview`, imagen en `public/previews/`, escala de grises). Solo de páginas públicas propias; los proyectos laborales van sin captura hasta tener permiso.
- Los selectores de idioma y de Simple/Extendido llevan a la vista equivalente; el tema persiste.

## Contenido
- Puestos, títulos y encabezados con mayúscula inicial en cada palabra, en ambos idiomas (en minúscula artículos, preposiciones y conjunciones). Las frases, viñetas y tecnologías no cambian.
- El título principal es "Senior Full Stack Developer" / "Desarrollador Full Stack Senior".
- No inventar experiencia, métricas, clientes ni testimonios. Si falta un dato, pedirlo o dejar `TODO:` visible.
- No publicar código, capturas ni datos de proyectos privados o de clientes sin confirmación.
- Autorizado nombrar a los clientes: Alertandote, GS1, Monopolio y Coppel.
- CV: el texto vive en `cv/cv.en.md` y `cv/cv.es.md`; `python3 cv/build.py` genera `public/Jose-Angel-Sanchez-Morales-CV.pdf` (inglés) y `-CV-ES.pdf`. Sin teléfono ni correo personal. Si cambia la experiencia, actualizar también `src/data/cv.ts`.
- No publicar teléfono ni dirección. Correo de contacto: hola@iamangelsm.me (alias: hi@iamangelsm.me).

## Diseño
- Paleta: solo blancos, grises y negro; aspecto sofisticado. Sin colores de acento.
- Iconos monocromos incrustados en build: `simple-icons` para el de GitHub del contacto y `lucide-static` para la interfaz. Siempre junto a texto, salvo el botón de tema (solo icono, con `aria-label` y `title`).
- Excepción pedida por el dueño: los iconos de tecnologías van con sus colores originales, del paquete `devicons` (devicons.io), incrustados en build; sin recolorear la marca (en tema oscuro llevan un fondo claro). Si devicons no tiene el icono, solo texto.
- Dirección visual: usar la skill `frontend-design:frontend-design`.
- Paletas, tipografías y patrones UX: usar las skills de `ui-ux-pro-max`.
- Sin animaciones, con estas excepciones pedidas por el dueño: transición entre páginas sin recarga (`ClientRouter` de `astro:transitions`; los scripts van una sola vez en el `head` con eventos delegados; con `prefers-reduced-motion` queda un fundido corto sin desplazamiento, no se desactiva), hover en la vista extendida y en el botón de descargar CV de ambas vistas (solo `@media (hover: hover)`, con equivalente en foco) y el botón de volver arriba.
- La vista simple es un CV de corrido sin navegación; solo la extendida tiene menú.
- Proyectos personales y certificaciones tienen su propia sección.
- Dos idiomas: `/` en inglés (hi@) y `/es/` en español (hola@). Todo texto nuevo va en ambos. Tema claro y oscuro.

## Calidad mínima
- Responsive desde 360px, sin scroll horizontal.
- WCAG 2.1 AA: contraste, teclado, foco visible, texto alternativo, `prefers-reduced-motion`.
- Lighthouse 90+ en rendimiento, accesibilidad y SEO.
- `title`, descripción y Open Graph en cada página.
