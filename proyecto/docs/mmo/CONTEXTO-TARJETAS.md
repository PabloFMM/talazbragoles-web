# MMO · WoW Forever: contenido de La Barbarie — contexto para las tarjetas

Lo leen PRIMERO todas las tarjetas «MMO n/6». Manda sobre el cuerpo de las tarjetas. Si llega una decisión nueva del grupo, se añade aquí (sección 6) y como comentario en las tarjetas abiertas.

## 1. Encargo (2026-11-30)

Llenar de contenido `/mmo/wow-forever/` con guías, vídeos y material útil, con esta estructura (aprobada: «Me parece muy bien lo que propones: pues empieza a integrar todo esto»):

1. **Empieza aquí**: qué es WoW Forever, instalar, crear personaje de la Horda, interfaz y controles, chat y canales, **glosario**.
2. **Tu personaje**: guía corta por clase de los miembros (talentos, qué pulsar y en qué orden, atributos, equipo por tramos).
3. **Subir de nivel**: ruta de zonas de la Horda por tramos y mazmorras de cada tramo.
4. **Mazmorras y bandas**: ficha por mazmorra (nivel, sitio, cómo llegar, jefes, botín destacado, misiones que llevar); bandas con sus requisitos (ya hay bloque de bandas en la portada: se mueve aquí).
5. **Profesiones, oro y subasta**: las 10 guías que ya existen + ganar oro sin agobios + uso de la subasta, enlazado con el asesor.
6. **Accesorios e interfaz**: complementos (addons) útiles, cómo instalarlos, si el servidor los permite.
7. **Rol en Azeroth**: historia de la Horda en corto, normas básicas de rol en el juego, ideas para dar vida al personaje; enlace a `/rol/`.
8. **Calendario**: parches, apertura de bandas, eventos del juego, quedadas (horario de la hermandad: pendiente).
9. **La hermandad**: lo que ya hay (miembros, propósito, mensajes para reclutar, cómo unirse).

Orden en la portada `/mmo/wow-forever/`: arriba DOS accesos grandes (el asesor y «Empieza aquí»); debajo bloques grandes con titular y enlaces anchos (Tu personaje · Subir de nivel · Mazmorras y bandas · Profesiones y oro · Accesorios · Rol en Azeroth); al final Calendario y La hermandad. Cada guía en su página, con índice interno, fuentes al pie y anterior/siguiente.

## 2. La hermandad (datos del grupo, 2026-11-30)

Todos van por el **nivel 23-25**.

| Personaje | Clase y raza | Papel en grupo |
|---|---|---|
| Fissel Kasteaya | Chamán orco | **Sanador** (healer) → rama Restauración (antes figuraba «Mejora»: corregir en la web y en el asesor si lo muestra; para SUBIR de nivel solo puede convenir otra rama: decirlo con fuente) |
| Woldrik Wulf | Pícaro trol, Combate | Daño (DPS) |
| Mortem Freeman | **Bruja no-muerta** (brujo/bruja) | Daño (DPS); rama: pendiente (proponer la que las fuentes den para subir y para mazmorras, sin afirmarla como la suya) |
| Towerbrünnen Hightower | **Guerrero tauren** | **Tanque**; rama de tanque = Protección |

Grupo de 4: falta un quinto para mazmorras de 5 (ya decía la portada). Prioridad de contenido por niveles: **20-40** primero (ruta, mazmorras de ese tramo), luego 40-60.

## 3. Reglas (no saltarse)

- Leer antes: `repo-mmo/CLAUDE.md`, skill `talazbragoles-web` (y su `references/fuentes-wow-forever.md`: ORDEN DE CONFIANZA de fuentes), `docs/asesoria.md` (datos ya comprobados), `docs/guias/_REGLAS.md` (cómo se escriben las guías).
- **Solo lo que vale para WoW Forever** (salió el 2026-11-04; no es Classic Era ni Retail). Fuente de otra versión = no se usa, o se marca «dato de Classic, sin confirmar en Forever». Lo publicado tras el lanzamiento manda sobre la beta.
- Cada guía: fuente y fecha en cada dato, y «comprobado en el juego: no» (salvo que el grupo lo confirme). Nada inventado: lo que falta, «pendiente».
- Castellano llano, sin jerga; cada término del juego enlaza o remite al **glosario**. Nombres de zonas, PNJ, hechizos: en castellano del cliente español si la fuente lo da (Wowhead tiene `/es/`); si no, el inglés entre comillas y «nombre en español: pendiente».
- **Vídeos: SOLO enlaces, nunca incrustados** (sin iframes, sin JS de terceros). Cada vídeo: título, canal, idioma, duración, fecha, una línea de qué enseña, y la versión del juego que muestra. Primero los de castellano. Solo canales con trayectoria; nada de webs/canales que venden oro o servicios como única fuente.
- **Imágenes**: ninguna por ahora (no capturas de Blizzard; el grupo puede aportar ilustraciones propias más adelante). Bloques solo tipográficos. Pendiente preguntar.
- Diseño: «Papel y tinta» (`proyecto/docs/diseno.md`); portadas e índices llamativos (bloques grandes, titulares grandes, enlaces anchos con recuento; títulos con nombre propio, nunca «Por dónde seguir»). Hay una PROPUESTA aparte de rediseño visual de la sección (pergamino, `docs/mmo/propuesta-wow-v4/`), NO aprobada: no la apliques; escribe el contenido en Markdown/colecciones para que sobreviva a un cambio de estilo.
- Accesibilidad: texto ≥16 px, toques ≥48 px, contraste ≥7:1, sin animaciones, sin JS de cliente (salvo el asesor). Probar 320/360/390/768/1024/1280 y zoom de texto 200 %.
- Asesor: NO tocar `public/mmo/wow-forever/asesor/` a mano ni la clave `wowf-chaman-v1`. Si hay que cambiar datos del asesor (rama de Fissel), es en `web/index.html` + `tools/sync-repo.py` (ver skill); si no es imprescindible, déjalo anotado como pendiente.
- Nunca nombrar a PabloFM en lo publicado.

## 4. Dónde se trabaja

- Worktree `repo-mmo/` (rama base `hermes/mmo-contenido`, desde origin/main 56d3c04; `node_modules` enlazado a `repo-rediseno/`). Cada tarjeta: `git fetch` con la App y `git checkout -B hermes/mmo-<n>-<tema> origin/main`, trabaja, `npm test` (o `npx playwright test -g "mmo"` + `node --test`), PR, checks `build` en verde (el «Workers Builds» de una rama que no es main falla en 0 s: no cuenta), fusiona, verifica producción (curl 200 + check «Workers Builds» de main en success). Receta exacta en la skill («Publicación y Kanban»).
- Comandos prohibidos: `pkill -f`, `kill $(pgrep …)` (matan la propia shell). Parar servidores por PID.
- Arquitectura de contenido (la decide MMO 1/6 y la documenta aquí, sección 5): probablemente una colección nueva `wow` (Markdown, `src/content/wow/<apartado>/<slug>.md`) con frontmatter `apartado`, `orden`, `titulo`, `resumen`, `comprobado`, `fuentes[]` (url, que, consultado), `videos[]` (titulo, canal, url, idioma, duracion, fecha, que, version); y páginas `src/pages/mmo/wow-forever/[apartado]/index.astro` y `[apartado]/[slug].astro`. Las guías de profesiones existentes (`guides`) se quedan donde están (rutas no cambian).

## 5. Arquitectura decidida (la rellena MMO 1/6)

Decidida y publicada por MMO 1/6 (2026-11-30, rama `hermes/mmo-1-portada`). Las demás tarjetas **solo añaden archivos `.md`**; no hace falta tocar páginas ni esquema salvo para algo nuevo.

**Fuentes de datos del juego:** `docs/mmo/fuentes-base.md` (qué es Forever, parches, hoja de ruta, nombres oficiales en castellano de mazmorras y bandas, fuentes fiables por tipo y vídeos ya localizados). Leerlo antes de redactar.

### Colección `wow`

- Un archivo por guía: `src/content/wow/<apartado>/<slug>.md` → página `/mmo/wow-forever/<apartado>/<slug>/`. La carpeta DEBE coincidir con `apartado` (lo comprueba el test).
- Apartados (ids fijos, en `src/lib/wow-apartados.ts` con su título, texto y lista «previsto»): `empieza-aqui`, `tu-personaje`, `subir-de-nivel`, `mazmorras-y-bandas`, `profesiones-y-oro`, `accesorios`, `rol-en-azeroth`, `calendario`. La hermandad NO es apartado: vive en la portada.
- Frontmatter (`.strict()`: un campo de más rompe el build):

```yaml
---
apartado: subir-de-nivel          # uno de los ids de arriba
orden: 1                          # orden dentro del apartado (anterior/siguiente sale de aquí)
slug: ruta-20-30                  # [a-z0-9-]
titulo: "Del 20 al 30 con la Horda"
resumen: "Una o dos frases: sale en el índice del apartado y como entradilla."
comprobado: 2026-11-30            # fecha en que se repasaron las fuentes
enJuego: false                    # true solo si el grupo lo ha comprobado jugando
fuentes:                          # mínimo 1; se pintan al pie («Fuentes»)
  - titulo: "Blizzard: Explora las nuevas mazmorras de World of Warcraft: Forever"
    url: "https://news.blizzard.com/es-es/article/24301455/…"
    que: "Qué datos de la guía salen de aquí."
    consultado: 2026-11-30
    oficial: true                 # solo Blizzard (noticias, mensaje azul)
videos:                           # opcional; SOLO enlaces (el esquema rechaza /embed/)
  - titulo: "…"
    canal: "…"
    url: "https://www.youtube.com/watch?v=…"
    idioma: es                    # es | en (primero los de castellano)
    duracion: "16:08"
    fecha: 2026-10-21
    que: "Una línea: qué enseña."
    version: "beta (anterior al lanzamiento)"   # o «lanzamiento», «parche 1.60.1»…
---
```

- Cuerpo en Markdown, empezando en `##` (el h1 lo pone la página; un `# Título` se quita solo). No escribir `## Fuentes` ni `## Vídeos` en el cuerpo: los pinta la página (y chocarían las anclas `#fuentes` / `#videos`). Cada dato del texto con su fuente («según Blizzard», «Wowhead, 2026-11-30») y, si viene de Classic o de la beta, dicho al lado. Lo que falta: `(pendiente: qué)` → se pinta como el «pendiente» del sitio (rehype-guias). Tablas Markdown normales: se apilan solas a 320 px. Nada de HTML incrustado, iframes ni imágenes.
- `draft: true` = no se publica.

### Páginas

- `/mmo/wow-forever/` (portada, `src/pages/mmo/wow-forever/index.astro`): 01 El asesor y 02 Empieza aquí arriba (puertas grandes); 03-08 un bloque por apartado (Tu personaje, Subir de nivel, Mazmorras y bandas, Profesiones y oro, Accesorios, Rol en Azeroth) con sus guías como enlaces anchos y «Todo …» con recuento; si un apartado no tiene guías, «En preparación. Llegará: …» (lista `previsto`) **sin enlace**; 09 Calendario (fechas con fuente); 10 La hermandad (miembros corregidos, propósito, mensajes para reclutar). Las listas «previsto» de `wow-apartados.ts` se actualizan al publicar guías (quitar lo ya hecho).
- `/mmo/wow-forever/<apartado>/` (`[apartado]/index.astro`): se genera solo si el apartado tiene guías (y siempre `profesiones-y-oro`, que lista además las 10 guías de profesiones y el asesor). Debajo, «En preparación» con lo previsto que aún no tiene guía (se compara por título exacto).
- `/mmo/wow-forever/<apartado>/<slug>/` (`[apartado]/[slug].astro`): migas (MMO › La Barbarie › Apartado › Guía), «Fuentes repasadas el … · comprobado en el juego: no», índice interno (## y ###; plegado por debajo de 64rem), texto, Vídeos (lista de enlaces con canal, idioma, duración, fecha, versión), Fuentes al pie, anterior/siguiente dentro del apartado.
- Rutas que NO cambian: `/mmo/wow-forever/guias/` y `/guias/<slug>` (colección `guides`), `/mmo/wow-forever/asesor/`.
- CSS: `sistema.css` §4.17 nonies (`.tz-puertas--sin-imagen`, `.tz-wow-bloques`, `.tz-wow-preparacion`, `.tz-wow-previsto`, `.tz-wow-videos`, `.tz-wow-fuentes`); reutiliza `.tz-puerta*`, `.tz-lista-enlaces`, `.tz-modulo-paso`, `.tz-modulo-plegable`.
- Helpers: `getAllGuiasWow()`, `guiasDeApartado()` (`lib/collections.ts`), `APARTADOS`, `hrefApartadoWow()`, `hrefGuiaWow()` (`lib/wow-apartados.ts`).

### Tests

`tests/wow-publicado.test.mjs` (node, sobre `dist/`, corre en `npm test` tras el build): cada guía publicada con fecha, «comprobado en el juego», sección Fuentes con enlaces y fecha de consulta, migas, índice y anterior/siguiente; ninguna página de `/mmo/` con `<iframe>`, `<embed>`, `<object>`, `<video>` ni URL de reproductor; todos los enlaces internos de la portada y las guías existen en `dist/`; portada con el asesor y «Empieza aquí» primero, sin enlaces a apartados vacíos, hermandad con los cuatro papeles; nadie nombrado como fuente. Los specs de Playwright (lectura, axe, teclado) recorren solos las páginas nuevas.

### Hecho en MMO 1/6

- Guía `mazmorras-y-bandas/bandas` («Las bandas del 9 de diciembre»): el bloque de bandas de la portada pasa aquí, con los nombres oficiales en castellano (Cavernas del Túmulo, Cima Hyjal, Guarida de Onyxia, amuleto Pirodraco) y la cadena de armonización de la Horda.
- Miembros corregidos en la portada y en la pestaña «Hermandad» del asesor (`web/index.html`, regenerado con `sync-repo.py`). El estado guardado del asesor (`rama:'Mejora'` por defecto en `defS()`) NO se ha tocado: pendiente decidir en MMO 3/6 si el asesor debe mostrar Restauración para Fissel (sus consejos de subida de Mejora siguen siendo válidos con fuente).

### Hecho en MMO 2/6 (2026-11-30, rama `hermes/mmo-2-empieza`)

- Apartado **Empieza aquí** completo: 6 guías en `src/content/wow/empieza-aqui/` (`que-es-wow-forever`, `instalar-y-entrar`, `crear-personaje-horda`, `pantalla-y-controles`, `chat-canales-hermandad`, `glosario`). Su lista `previsto` quedó vacía.
- **Glosario: un ancla por término** (`### Término` → id que genera Astro, con tildes tal cual). Enlazar así desde las demás guías: `[tanque](/mmo/wow-forever/empieza-aqui/glosario/#tanque)`. Anclas disponibles: `tanque`, `sanador`, `dps`, `grupo`, `mazmorra`, `banda`, `jefe`, `élite`, `conjunto-de-reglas`, `jcj`, `aggro`, `pull`, `add`, `mob`, `cc`, `kitear`, `aoe`, `dot-y-hot`, `buff-y-debuff`, `tiempo-de-reutilización`, `oom`, `wipe`, `calidad-de-los-objetos`, `se-liga-al-recogerlo`, `se-liga-al-equiparlo`, `tirada-de-botín`, `talentos`, `rama`, `raciales`, `instructor`, `descansado`, `piedra-de-hogar`, `legado`, `afk`, `lfg-y-lfm`. Término nuevo = `###` nuevo dentro de su grupo `##`. `tests/wow-publicado.test.mjs` comprueba que toda ancla `/mmo/…#x` que enlace una guía existe (y `tests/enlaces.test.mjs` ya decodifica anclas con tilde).
- Nombres oficiales en castellano confirmados (Blizzard es-es): **cielonatos** (Horda: **Formavientos**; la tienda dice «célicos»), conjuntos de reglas «Normal, JcJ, Juego de rol, Juego de rol con JcJ», configuraciones «Clásica» y «Mejorada», «Se liga al recogerlo/equiparlo» (Wowhead `/forever/es/`). Teclas: L, M, P, C, K, Escape (Blizzard), J (Blizzard, Discord), B, N, O, U, H, Y, V (Method, beta); moverse/Tab/1-0 solo de terceros (keymap.io), marcado.
- Vídeos usados (trayectoria comprobada el 2026-11-30): Jabo (canal desde 2016, 1206 vídeos, 43,9 mil suscriptores, WoW desde antes de Forever), NorgannonHH (desde 2008, 23,8 mil, todo WoW en castellano), Icy Veins Gaming (canal de la web). LunaInerte (1,09 mil) y Soek (157 suscriptores) NO se usan: sin trayectoria.
- Pendientes que deja: conjunto de reglas y Discord de La Barbarie; lista de raciales de Forever; capital de los cielonatos; nombre de «debuff» en el cliente; desde qué nivel hay talentos en Forever; cómo funciona la tirada de botín en Forever (lo publicado es de Classic/2012); botones de la aplicación de Battle.net en castellano.

### Hecho en MMO 3/6 (2026-11-30, rama `hermes/mmo-3-personaje`)

- Apartado **Tu personaje**: 4 guías en `src/content/wow/tu-personaje/` (`chaman-restauracion`, `picaro-combate`, `brujo` con título «Bruja o brujo», `guerrero-proteccion`), mismo esquema de 9 apartados (papel, rama para subir/para grupo, talentos 20-40 y 40-60, qué pulsar, atributos, equipo, jugar con los otros tres, novedades de Forever, lo que falta). Su lista `previsto` quedó vacía. Cada guía enlaza la ficha del personaje en el asesor (`/mmo/wow-forever/asesor/#<pj>/pj`); los tests de enlaces aceptan `#<fissel|woldrik|mortem|tower>/<pestaña>` si la pestaña `wp-<pestaña>` existe.
- La portada: cada miembro de «La hermandad» enlaza su guía; el bloque de un apartado con guías ya no pinta «En preparación: .» si `previsto` está vacío.
- Ramas según las fuentes (2026-11-30): chamán = Mejora para subir solo, Restauración en grupo y mazmorras (doble especialización desde el 40, Blizzard); pícaro = Combate para todo (Method: Sutileza si se sube siempre en grupo); brujo = Aflicción para subir, Destrucción en mazmorras desde el 40 (sin afirmar la de Mortem); guerrero = **Protección también para subir** (Icy Veins y Wowhead: en Forever Armas/Furia suben peor).
- Nombres del cliente: las posturas del guerrero son «Actitud de batalla / defensiva / rabiosa»; la rama del pícaro sigue siendo «Combate»; Razorfen Kraul = Horado Rajacieno.
- Corrección del 25-11: venenos del pícaro y Polvo cegador pasan temporalmente a «se liga al recogerlo» (Woldrik se los fabrica).
- Vídeos (trayectoria comprobada): Jabo (es), NorgannonHH (es), Dehiven (es, 556 vídeos desde 2016, canal pequeño), Mobalytics (en), Kunen (es, desde 2024, acompañado de Crix Forever), Crix Forever (en, desde 2015), Kargoz (en, desde 2007). Descartados por canal nacido con Forever: Anton WoW, WoW Forever Esp, WoW Forever Insider, Don Huevo, Fhergan PLAY; Grindilow (patrocinado por venta de oro).
- Pendientes que deja: precio de reiniciar talentos y de la doble especialización; objetos de Restauración y de brujo del 20-40; nombres en español de objetos nuevos y de «Expertise»; si el pícaro usa armas de fuego; menú de marcas en el cliente; qué juego de tótems llega al 30 y al 40; contradicciones anotadas en cada guía («Lo que falta por confirmar»). Asesor: sus «pendiente» de pícaro, bruja y guerrero pueden enlazar a estas guías (tarjeta aparte).

### Hecho en MMO 4/6 (2026-11-30, rama `hermes/mmo-4-niveles`)

- Apartado **Subir de nivel** (`src/content/wow/subir-de-nivel/`): `novedades-de-la-subida` (qué cambia en Forever al subir), `ruta-20-30` (la más detallada: el grupo está en 23-25), `ruta-30-40` (con Clarofluvial y la montura del 40), `ruta-40-50`, `ruta-50-60`. Su `previsto` quedó vacío.
- Apartado **Mazmorras y bandas**: `todas-las-mazmorras` (las 34 por nivel, con enlaces; reglas de experiencia), `primeras-mazmorras` (13-23, breves), fichas completas de `cuevas-de-los-lamentos`, `castillo-de-colmillo-oscuro`, `excavacion`, `cavernas-de-brazanegra`, `ciudad-de-dalaran`, `monasterio-escarlata` (4 alas), `gnomeregan`, `horado-rajacieno`, `la-ciudad-sumergida`; breves `mazmorras-40-50` y `mazmorras-50-60` (un `##` por mazmorra: se enlazan con ancla, p. ej. `#zulfarrak`, `#bastión-kroldok`); `bandas` pasa a `orden: 14`. Plantilla de ficha y brief de los subagentes: `/opt/data/cache/scratch/mmo4/BRIEF.md`.
- Glosario: anclas nuevas `armonización`, `raro`, `interrumpir`, `maestro-de-vuelo`, `zepelín`, `cadena-de-misiones` (grupo nuevo «Viajar y misiones»).
- Correcciones en caliente que usan las guías: +50 % de experiencia de mazmorra (9-11), sin experiencia si el enemigo es «trivial» para alguien del grupo (13-11; la cifra de 12 niveles es de Wowhead, no de Blizzard), como mucho 5 entradas por hora (20-11).
- Datos que corrigen lo que se suponía: la cadena de Ciudad de Dalaran pide **nivel 30**; en el Bosque de Argénteos las misiones nuevas del 20-26 son solo de paladín no-muerto; Los Humedales no tienen vuelo de la Horda (el más cercano, Sentencia en Arathi); la Horda llega a Gnomeregan con el Transpondedor goblin (misión de Bahía del Botín). Nombres del cliente: Stonard = **Rocal**, Booty Bay = **Bahía del Botín**, Razorfen Downs = **Zahúrda Rajacieno**, Stockade = **Las Mazmorras**, Dire Maul = **La Masacre**. La bruja tiene Seducción al 26 y Desterrar al 28 (archivos del cliente).
- Vídeos: canales nuevos aceptados (trayectoria comprobada el 2026-11-30): **Khylen WoW** (es, desde 2019, 934 vídeos, 37,8 mil suscriptores, guías de Classic anteriores) y **Joardee** (en, desde 2020, 270 vídeos, 38,5 mil). Descartados: AlterTime WoW Forever (canal de mayo de 2026 con ~5.000 vídeos), Gamelsalve (promociona servidores piratas), Claymos, iCocas, ogrezquest, ForeverWarcraftGuide, We Ding Again, RampageWoW, billygoatlegion, UnaiN7 (sin trayectoria de WoW comprobable o canales nacidos con Forever).
- Pendientes que deja: conjunto de reglas de La Barbarie (riesgo en zonas en disputa); si Forever tiene buscador automático de mazmorras; nombres en español de casi todo el botín nuevo (la base de datos en castellano aún los da en inglés) y de alas de Maraudon y La Masacre; coordenadas de varias entradas; cuánto dura cada mazmorra; quién del grupo quita maldiciones o disipa magia en Forever; ruta de la Horda paso a paso del 40 al 60 (no hay fuente fiable completa).

### Hecho en MMO 5/6 (2026-11-30, rama `hermes/mmo-5-oro-accesorios`)

- **Profesiones y oro** (`src/content/wow/profesiones-y-oro/`): `ganar-oro` («Ganar oro sin agobios»: recolectar y vender, vendedor o subasta, misiones, cajones saqueados y libranzas, ahorrar para el 40, nunca comprar oro con fuente oficial) y `usar-la-subasta` («La subasta, paso a paso»: una subasta de la Horda común a las tres capitales, neutral goblin al 15 %, depósito y comisión con su historia de fechas, comprar y vender con los botones del cliente en español, venenos ligados, pestaña Comercio del asesor). La página del apartado sigue listando además las 10 guías de profesiones (rutas sin cambiar). `previsto` vacío.
- **Accesorios e interfaz** (título nuevo del apartado `accesorios`): `que-permite-forever`, `instalar-un-complemento`, `complementos-utiles` (Questie+QuestieDB, Leatrix Plus, DBM o BigWigs, Details!, Baganator o Bagnon, Auctionator; cada uno con su ficha de CurseForge con sabor «Forever» y fecha; AdiBags descartado), `ver-y-leer-mejor` (escala de interfaz, texto, cursor, contraste de misiones; nombres del cliente español sacados de wago.tools). `previsto`: «Los complementos que usamos en La Barbarie».
- **Calendario**: `fechas-de-forever` (lanzamiento, correcciones que nos tocan, bandas del 9-12, hoja de ruta sin días) y `eventos-del-juego` (Feria de la Luna Negra en Mulgore del 7 al 13-12, torneo de pesca, Festival de Invierno solo en los archivos del cliente). La portada (bloque 09) añade la feria y enlaza las dos guías y «Todo «Calendario»». `previsto`: «Quedadas de la hermandad».
- Enlaces al asesor: además de `#<pj>/<pestaña>`, los tests (`enlaces.test.mjs`, `wow-publicado.test.mjs`) aceptan `#mmo-<pestaña>` (pestañas de todos: `#mmo-subasta` = Comercio). La portada enlaza Comercio así.
- Correcciones a lo que se creía: depósito mínimo **1 cobre** desde el 18-11 (no 1 de plata; y el artículo «What's New» de Blizzard no habla de la subasta); comisión 5 % según el cliente (ForeverDB), no EpicCarry; montura 100 oro con la primera montura gratis (Wowhead 21-11), doble especialización 50 oro; hilo de correcciones con entrada del 19 (no del 18). Apuntado en `docs/comercio.md`, `docs/asesoria.md` y `fuentes-base.md`.
- **Asesor desfasado (tarjeta aparte, no tocado aquí):** depósito por defecto 1 de plata en «Las reglas de la subasta» y en «Oportunidades»; la montura sigue marcada «dato de beta».
- Vídeos: Jabo (es) en oro, calendario e instalar; NorgannonHH (es) en instalar; Mobalytics (en) en complementos. Descartados: Cronicas de Warcraft (patrocinio Overgear), Kadrath (afiliado RestedXP), Koeenji, MadcatWoW, WuilforWoW, Good Game Azeroth (canales nacidos con Forever), Bletzus (servidor privado).
- Pendientes que deja: Ficha de WoW en Forever; profesiones de Woldrik, Mortem y Towerbrünnen; nombre en español de «Durotar Supply and Logistics» y de la subasta neutral «Blackwater»; coste de reparar y de rangos de profesión; sitio de la subasta en Orgrimmar; qué mazmorras de Forever cubren DBM/LittleWigs; complementos que usa el grupo; hora de apertura de las bandas; si habrá Festival de Invierno y Año Nuevo; cómo se abre el calendario del juego (contradicción: jugadores dicen que funciona, un autor de complementos que está apagado); horario de la hermandad.

### Hecho en MMO 6/6 (2026-11-30, rama `hermes/mmo-6-rol-azeroth`)

- Apartado **Rol en Azeroth** (`src/content/wow/rol-en-azeroth/`): `la-horda` («La Horda en cinco minutos»: orcos, trols Lanza Negra, Renegados, tauren; líderes y capitales según las fichas del cliente de Forever; lo que es del WoW actual, marcado), `razas-y-clases` (tradición de chamán orco, pícaro trol, bruja renegada y guerrero tauren, con preguntas para cada uno), `normas-de-rol` (conjuntos «Juego de rol» y «Juego de rol con JcJ» según Blizzard, nombres, en/fuera de personaje, `/s` `/y` `/e` `/p` `/dados`, idiomas, etiqueta), `ideas-para-tu-personaje` (preguntas de trasfondo, por pueblo, por qué viajan juntos, puente con `/rol/` y la campaña). `previsto` vacío. La portada añade en el bloque 08 un enlace ancho «Nuestro rol de mesa» → `/rol/`.
- Historia: Warcraft Wiki para el WoW original (2004); las páginas de raza de Blizzard describen el WoW actual (Baine, Rokhan): se marca. *Forsaken Kingdom* = «Reino olvidado» en castellano (Blizzard).
- Vídeos: Litox (es, canal desde 2021, 265 vídeos, 27,3 mil suscriptores, historia de Warcraft) y Platinum WoW (en, desde 2018), además de los oficiales de Blizzard y Jabo.
- **QA de toda la sección** (570 enlaces externos): con curl y, para Wowhead/Icy Veins/CurseForge (dan 403 a curl), con navegador. Solo 6 muertos, todos en notas «no cargaron» de 4 guías de profesiones (Alquimia, Cocina, Herrería, Pesca): quitadas en `docs/guias/` y en el repo (`proyecto/docs/guias` + `src/content/guides`). Ningún «en preparación» con contenido (quedan solo «Los complementos que usamos en La Barbarie» y «Quedadas de la hermandad»). Auditoría de las 62 páginas de `/mmo/` (sin el asesor) a 320/360/390/768/1024/1280 × letra 100/200 %: 744 vistas, 0 errores de JS; el único aviso, el título-enlace «La Barbarie» de la ficha en `/mmo/` (30 px de alto, componente `Ficha` común al sitio), se arregla en una segunda PR (`hermes/mmo-6-ficha-toque`): `.tz-ficha-titulo a` lleva 48 px de toque con relleno y margen negativo iguales (sin mover la línea).
- `CLAUDE.md` del repo: las tarjetas no pueden editarlo (archivo protegido). El texto preparado está en `docs/mmo/claude-md-seccion-mmo.md`.
- Pendientes que deja: conjunto de reglas de La Barbarie; normas de rol escritas por Blizzard para Forever y si la política de nombres de Asistencia vale allí; si se puede cambiar el nombre; nombre en el cliente del canal OOC y del menú de idioma; qué ve la Alianza de un `/e` de la Horda; si Zalazane sigue en las Islas del Eco en Forever y si hay misiones nuevas sobre ello; qué cuenta «Reino olvidado» de los Renegados y sus brujos; nombre propio de la escuela de brujos de Entrañas; que los instructores siguen donde en Classic (comprobar en el juego).

## 6. Decisiones nuevas del grupo

- 2026-11-30: nombres completos: Fissel Kasteaya, Woldrik Wulf, Mortem Freeman, Towerbrünnen **Hightower**.
- 2026-11-30: el asesor era confuso (pestañas de Fissel sin decirlo, fichas de compañeros más pobres). Se rehace con «¿Quién eres?» y fichas IGUALES para los cuatro: tarjeta t_0a754cee, entre MMO 2/6 y MMO 3/6. Ninguna otra tarjeta toca el asesor.
- 2026-11-30, HECHO (t_4fc7518a, rama `hermes/mmo-asesor-clases`): el asesor tiene consejos de las cuatro clases (Hoy, Personaje, Equipo) sacados de las guías «Tu personaje», con fuente, fecha y enlace «Guía completa»; ya no sale «pendiente» para pícaro, bruja y guerrero. El chamán se presenta como sanador (Restauración) y Mejora solo para subir solo. Las subidas de la subasta ya no nombran a nadie en el código (`por:'el grupo…'`).
- 2026-11-30, HECHO (t_0a754cee): el asesor empieza por «¿Quién eres?»; pestañas Hoy, Personaje, Equipo, Profesiones, Almacén, Oro y Diario del personaje elegido, iguales para los cuatro; Comercio, Hermandad, Ayuda y Fuentes, de todos. Estado `S.yo` + `S.fichas` (detalle en `docs/datos.md`). Consejos por clase: solo chamán tiene datos; pícaro, bruja y guerrero salen «pendiente» en el asesor. **MMO 3/6 («Tu personaje")**: cuando publique guías por clase, el asesor puede enlazarlas desde esos «pendiente» (tarjeta aparte; no tocar el asesor sin leer `docs/README.md` §«Fichas iguales»).
