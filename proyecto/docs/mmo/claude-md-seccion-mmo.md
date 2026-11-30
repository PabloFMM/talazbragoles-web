# Texto para `CLAUDE.md` del repo (sección «Sección MMO»)

Las tarjetas Kanban no pueden editar `CLAUDE.md` (archivo protegido). Este es el cambio que dejó preparado MMO 6/6 (2026-11-30) para que una sesión con usuario lo pegue.

## 1. Sustituir las dos últimas filas de la tabla de rutas por

| Ruta | Qué es | Origen |
|------|--------|--------|
| `/mmo/wow-forever/<apartado>/` | Índice de un apartado (solo si tiene guías; `profesiones-y-oro` lista además las 10 guías de profesiones) | `src/pages/mmo/wow-forever/[apartado]/index.astro` |
| `/mmo/wow-forever/<apartado>/<slug>/` | Guía de WoW Forever: migas, índice interno, vídeos (solo enlaces), fuentes al pie, anterior/siguiente | colección `wow`, `[apartado]/[slug].astro` |
| `/mmo/wow-forever/guias` y `/guias/<slug>` | Guías de profesiones | colección `guides` |
| `/mmo/wow-forever/asesor/` | Asesor interactivo (JS + `localStorage`), por personaje | `public/…/asesor/index.html`, GENERADO |

## 2. Añadir en «Colecciones de contenido», tras `guides`

### `wow` — Guías de WoW Forever (MMO 1/6-6/6, 2026-11-30)

- Un Markdown por guía en `src/content/wow/<apartado>/<slug>.md` (la carpeta DEBE coincidir con `apartado`). Apartados (ids fijos, título, texto y lista `previsto` en `src/lib/wow-apartados.ts`): `empieza-aqui` (con `glosario`: un `###` por término = un ancla, con tildes tal cual), `tu-personaje`, `subir-de-nivel`, `mazmorras-y-bandas`, `profesiones-y-oro`, `accesorios`, `rol-en-azeroth`, `calendario`. La hermandad vive en la portada.
- Frontmatter `.strict()`: `apartado`, `orden` (da anterior/siguiente), `slug`, `titulo`, `resumen`, `comprobado`, `enJuego`, `fuentes[]` (≥1: `titulo`, `url`, `que`, `consultado`, `oficial?`), `videos[]` opcional (SOLO enlaces: el esquema rechaza `/embed/`), `draft`.
- Cuerpo desde `##`; sin `## Fuentes` ni `## Vídeos` (los pinta la página). Lo que falta: `(pendiente: texto plano)` (otro formato no se pinta). Un enlace dentro de `**…**` cae en la auditoría de 48 px: dejarlo fuera de la negrita.
- Enlaces al asesor: `/mmo/wow-forever/asesor/#<fissel|woldrik|mortem|tower>/<pestaña>` o `#mmo-<pestaña>` (pestañas de todos).
- Helpers: `getAllGuiasWow()`, `guiasDeApartado()` (`lib/collections.ts`), `APARTADOS`, `hrefApartadoWow()`, `hrefGuiaWow()`. CSS: `sistema.css` §4.17 nonies. Lo vigila `tests/wow-publicado.test.mjs`. Contexto y decisiones: `proyecto/docs/mmo/CONTEXTO-TARJETAS.md`.

## 3. En «Estructura del proyecto», añadir bajo `content/`

```
│   └── wow/                # MMO: guías de WoW Forever, una carpeta por apartado
```
