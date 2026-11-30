# README · Talazbrágoles (web local)

Documento índice. Pensado para IAs y personas que operen o mantengan la web.
Última revisión: 2026-11-13.

## Qué es
- Prototipo local de la web Talazbrágoles: archivo de unas jornadas de rol de los 90 + comunidad rolera activa.
- `web/index.html` con CSS y JS dentro, sin librerías (unos 130 KB). Las subidas completas de la subasta van aparte, en `web/datos/subasta-s<n>-<resumen>.json`, y se cargan con `fetch` al arrancar (desde el 2026-11-17; antes iban dentro y el archivo pesaba 1,24 MB). Por eso hay que servirlo (`python3 -m http.server 8765 --directory web`): abierto como archivo (`file://`) avisa de que no ha podido cargar los precios y calcula solo con el extracto AH0 y las subidas propias.
- Secciones: Inicio, Archivo, Rol de mesa, MMO, Juegos, LARP, Eventos, Fuentes.
- LARP y Eventos de rol son secciones distintas, no una combinada.
- El WoW Forever (hermandad La Barbarie) es una sección (MMO) dentro de la web.
- Producción prevista: integrar en el repo Astro `talazbragoles-web` (talazbragoles.com). Pendiente de permisos.

## Documentos
- `ESTRUCTURA.md`: documento rector. Mapa del sitio, decisiones, reglas entre sesiones, ramas y fases. LEER PRIMERO.
- `diseno.md`: sistema de diseño «Hoja de archivo» del sitio Astro (tokens, tipografías, componentes, auditoría). Muestrario en `/diseno/`.
- `README.md`: este índice.
- `guias/`: guías de profesiones de WoW Forever (`_REGLAS.md` formato y normas, `_ESTADO.md` estado de revisión).
- `datos.md`: modelo de datos (localStorage, formato CSV de la subasta, extracto AH0, archivos de `web/datos/`).
- `comercio.md`: reglas, recetas y algoritmos de la pestaña Comercio.
- `asesoria.md`: datos del juego comprobados, con fuente y fecha.
- `produccion.md`: checklist de paso a producción (GitHub App, protección de `main`, dominio, publicación).
- `fichas/fissel.md`, `fichas/woldrik.md`, `fichas/mortem.md`, `fichas/towerbrunnen.md`: miembros.
- `fuentes-candidatas.md`: fuentes nuevas del Archivo, con cita literal y JSON listos para el repo.
- `../tools/build-guias.py`: genera `web/guias/*.html` desde `docs/guias/*.md` (vista local). Borra las páginas cuyo `.md` ya no existe. Necesita el módulo `markdown` de Python.
- `../tools/build-asesor.py`: genera la página del asesor del sitio Astro desde `web/index.html` y copia a `public/mmo/wow-forever/asesor/datos/` las subidas que pide (borra las que ya no pide). Con `--comprobar` no escribe: falla si el asesor publicado o su `datos/` no son lo que saldría (lo usa `tests/sincronia.test.mjs` del repo).
- `../tools/sync-repo.py`: lleva guías, asesor y este material al clon del repo (rama `hermes/<tema>`; `TZ_REPO=repo-rediseno` para el worktree). Idempotente (las copias conservan la fecha). Se niega si en `<repo>/proyecto/` hay trabajo sin guardar que se perdería (archivo que no está en el origen o editado allí después); `TZ_FORZAR=1` lo pisa igualmente. No se lanza desde `<repo>/proyecto/tools` (origen = destino).
- `../tools/_repo.py`: cómo encuentran el repo las herramientas (`TZ_REPO`, `repo/` o la carpeta de arriba).
- `../tools/og-imagen.mjs`: genera `public/og.png` del repo (Chromium de Playwright).
- `../tests/auditoria.js`: comprobación automática de tamaños y scroll (ver «Comprobación»).
- `../tests/subasta-prueba.csv`: CSV de prueba. Sus precios de equipo son inventados para probar; no son datos del juego.

## Estructura de la web (id de sección)
- `inicio` → qué es el sitio y cómo se trabaja.
- `archivo` → historia, ediciones, cronología, recuerdos, legado (contenido del repo Astro).
- `rol` → Rol de mesa. Contenido: pendiente.
- `mmo` → La Barbarie · WoW Forever: el asesor. Desde el 2026-11-30 empieza por «¿Quién eres?» y tiene 12 pestañas (TABS): `quien` + 7 del personaje elegido + 4 de todos (ver abajo).
- `juegos` → sección de juegos. Contenido: pendiente (falta definir).
- `larp` → LARP (rol en vivo). Contenido: pendiente.
- `eventos` → Eventos de rol (jornadas). Contenido: pendiente.
- `fuentes` → fuentes del archivo y del juego, con fecha de comprobación.

## Pestañas de la sección MMO (id → pregunta) — desde el 2026-11-30 (tarjeta `t_0a754cee`)
- `quien` → «¿Quién eres?»: los cuatro (nombre completo, clase, raza, papel, nivel apuntado aquí). Sin botón propio: se llega al entrar sin personaje elegido, con «Cambiar de personaje» y desde Ayuda. La elección se guarda en `S.yo`.
- Arriba de las pestañas, siempre: «Estás viendo: <Nombre Apellido> · <clase>» + «Cambiar de personaje» (`#estas`).
- Del personaje elegido (iguales para los cuatro; sin elegir, llevan a `quien`):
  - `hoy` → ¿Qué hago ahora? Consejos de SU clase (sin datos con fuente para la clase: «pendiente»), bandas, profesiones, plan de inversión, montura, datos que faltan.
  - `pj` (rótulo «Personaje») → ficha: clase, raza y papel (fijos, datos del grupo), nivel con la fecha en que se apuntó, rama, qué necesita, qué darle; «Copiar mi ficha»; consejos de su clase.
  - `equipo` → lo que lleva puesto por hueco, qué buscar (por clase) y compras de la subasta a su nivel.
  - `prof` → profesiones (2 principales con desplegable + Primeros auxilios, Cocina, Pesca), guías.
  - `almacen` → su almacén con valor en la subasta.
  - `oro` → su registro de plata y la meta de la montura.
  - `diario` → su diario.
- De todos:
  - `subasta` (rótulo «Comercio») → subidas de precios, plan de inversión (con las profesiones del elegido), calculadoras, libro.
  - `hermandad` → los cuatro con lo apuntado en ESTE navegador (nivel, fecha, de dónde vino, profesiones), «Pegar ficha de un compañero», miembros, bandas, tablón.
  - `ayuda` → «Cómo funciona el asesor», copia de seguridad (exportar, descargar, importar) y comandos del chat.
  - `wfuentes` → fuentes del juego.
- Dirección: `#<pj>/<pestaña>` para las del personaje (`#woldrik/hoy`; claves `fissel`, `woldrik`, `mortem`, `tower`) y `#mmo-<pestaña>` para las de todos. Los enlaces viejos `#mmo-hoy` siguen valiendo.

## Cómo operarla (persona)
- Cambiar de sección: botones de la cabecera.
- Subir precios: MMO → Comercio → «Subir precios nuevos (CSV)» → archivo exportado de la subasta.
- Pedir un plan de inversión: Comercio → «Calcular plan».
- Tamaño de letra: botones A− y A+ (se recuerda). Tres tamaños: A− baja uno, A+ sube uno.
- Enlace directo: la dirección cambia con la sección (`#archivo`, `#mmo-subasta`, `#woldrik/hoy`…). Se puede guardar o enviar.
- Elegir personaje: «¿Quién eres?» al entrar; después, «Cambiar de personaje» arriba de las pestañas.
- Compartir: Personaje → «Copiar mi ficha» (texto para el chat, sin almacén/oro/diario); quien la recibe: Hermandad → «Pegar ficha de un compañero» (valida y pide confirmación).
- Copia de seguridad: MMO → Ayuda → «Descargar copia (archivo)». Para recuperarla: «Cargar copia desde un archivo» y luego «Importar».
- Quitar una subida de precios: Comercio → «Quitar» en su fila (pide confirmar).

## Cómo operarla (IA)
- Estado local: `localStorage` clave `wowf-chaman-v1`. No cambiar la clave ni borrar campos.
- Campos nuevos: siempre en `norm()` con valor por defecto.
- Cambios:
  1. Editar `web/index.html`.
  2. Servir en local (p. ej. `python3 -m http.server 8765 --directory web`).
  3. Pasar la comprobación (ver abajo).
  4. Actualizar el documento .md que corresponda.

## Reglas de contenido
- Cada consejo lleva fuente y fecha de comprobación.
- Dato de beta o de Classic sin confirmar en Forever: etiqueta al lado.
- Nada inventado: lo desconocido queda «pendiente».
- Frases cortas. Una idea por tarjeta. Términos explicados la primera vez.
- Nombres de objetos: los del cliente en español.

## Estilo
- Una sola estética en todo el sitio, asesor incluido: sistema «Papel y tinta» (`docs/diseno.md`). El tema oscuro de La Barbarie se retiró el 2026-11-15 (tarjeta `t_63deb1c3`; copia previa en `web/index-antes-rediseno.html`).
  - Papel `#f4f0e6`, papel-2 `#ebe5d8` (consejos del asesor, avisos, huecos), tinta `#0f0f10`, tinta-2 `#45413b` (notas, fuentes), filete `#b8b2a5` (solo filetes). Sin color de acento, sin esquinas redondeadas, sin sombras.
  - Marcas de estado sin color (la palabra manda): `pill-ok` filete continuo, `pill-warn` filete discontinuo, `pill-bad` relleno de tinta; `.fill` engrosa el filete. `okL`/`warnL`/`badL`: tinta en negrita (`badL` subrayado).
  - Pestañas: rejilla de celdas (2 columnas a 320-360 px, 7-8 desde 1280); la actual, en relleno de tinta.
- Tipografía: Archivo (texto e interfaz) y Source Serif 4 (titulares, peso fino), servidas desde `/fonts/` del sitio; en `web/` local salen las de respaldo (Helvetica/Arial, Georgia). Cuerpo 18 px (16 px con A−, 21 con A+). Interlineado 1,6.
- Cortes: 700 px y 768 px. Primero móvil. La cabecera no es fija.
- Sin animaciones, sin transiciones, sin `alert`/`confirm`/`prompt`.

## Accesibilidad (obligatoria)
- Texto ≥ 16 px. Botones y campos ≥ 48 px. Casillas ≥ 28 px.
- Contraste ≥ 7:1: desde el 2026-11-15 lo mide `tests/auditoria.js` en cada vista (tinta 16,8:1, tinta-2 8,9:1 sobre papel y 8,1:1 sobre papel-2).
- Foco visible: contorno de tinta de 3 px separado 3 px.
- Confirmaciones: «¿Seguro? Pulsa otra vez» (`confirma()`), nunca `confirm()`.

## Comprobación antes de publicar (repetida el 2026-11-13, tarde)
- Herramienta: `tests/auditoria.js` (se evalúa en la página servida, con un personaje elegido). Recorre 3 tamaños de letra × (7 secciones + 12 pestañas) = 57 vistas (antes 63, con 14 pestañas).
- Anchos: 320, 360, 390, 414, 480, 540, 600, 640, 700, 768, 820, 900, 1024, 1100, 1280 y 1440 px.
- Resultado: 0 fallos en las 960 vistas. Sin scroll horizontal, texto ≥ 16 px, botones y campos ≥ 48 px, casillas ≥ 28 px, 0 errores de JavaScript.
- Probado a mano con `tests/subasta-prueba.csv`: subir CSV (con BOM, fila mala y nombre con apóstrofo), plan de inversión, compras por sufijo, buscador y «Usar», valor del almacén, meta de la montura, totales del libro, importación no válida, tamaños de letra, enlaces con `#`, estado antiguo con sección desconocida.
- Prueba de regresión del plan: con Minería 65, pólvora férrea ×415 a la venta y 25 de plata, sale exactamente el resultado documentado en `comercio.md` (62 pólvoras + 16 bronces; recupera 40 pl. 51 cobre).
- No probado: descarga real del archivo de copia y portapapeles (dependen del navegador del jugador); un CSV real de 2.991 filas.
- Repetida el 2026-11-15 tras el rediseño «Papel y tinta» (tarjeta `t_63deb1c3`): con `tests/subasta-prueba.csv` subido y datos en Almacén, Oro, Libro y Diario, 0 fallos en 1.008 vistas (63 × 16 anchos), ya con contraste ≥ 7:1 medido; 0 errores de JavaScript. Regresión del plan (estado limpio, AH4, valores por defecto y con Minería 65): texto idéntico al de antes del cambio (13 puñados de tornillos + 8 bronces + 8 pólvoras; invierte 24 pl. 92, recupera 41 pl. 85, ganancia 16 pl. 93).

## Cambios del 2026-11-13 (tarde)
- Errores corregidos:
  - La cabecera seguía fija en móvil (la regla estaba antes que `sticky` y no hacía efecto): ocupaba unos 550 px de 844. Ahora es fija solo desde 1100 px.
  - El plan de inversión calculaba la ganancia contra «vender el material» en vez de contra lo pagado. Ahora coincide con `comercio.md`.
  - El límite del 15 % no se aplicaba bien (mayúsculas, recetas que dan 2, menos de 7 a la venta) y el de materiales no existía.
  - Nombres con apóstrofo rompían «Usar» y «Quitar».
  - Un CSV con BOM colaba la cabecera como objeto; una fila con precio no numérico entraba a precio 0.
  - Las pérdidas salían como «pendiente» en la calculadora de fabricar.
  - Etiquetas dentro de texto pequeño bajaban a 14,3 px.
  - A−/A+ no dejaban volver al tamaño normal.
  - El botón de subir CSV no se alcanzaba con el teclado.
  - Sección o pestaña desconocida en el estado dejaba la página en blanco.
  - Importar una copia no válida no avisaba. Fallar al guardar tampoco.
- Funciones nuevas (ninguna añade campos al estado):
  - Equipo y Comercio: compras por sufijo y nivel según la última subida (regla de `comercio.md`).
  - Almacén: precio y valor de cada material; total con y sin comisión.
  - Oro: cuánto falta para la montura según el último apunte.
  - Libro: totales de compras, ventas y balance.
  - Hoy: aviso de precios viejos, próximo hito, «Datos que faltan por apuntar» con botón a cada pestaña.
  - Hermandad: tabla resumen de los cuatro personajes.
  - Copia: descargar y cargar archivo. Subidas: botón «Quitar».
  - Enlaces directos con `#`, título de página por sección, enlace «Saltar al contenido», `aria-current` en menús, hoja de impresión.
- Archivo: dos fuentes nuevas y la 5ª edición (1996, año deducido). Ver `fuentes-candidatas.md`.

## Límites conocidos
- Fundir bronce: resuelto el 2026-11-14. En Forever pide Minería 65 (Wowhead, WoW Forever DB, ForeverDB, Icy Veins). Con Minería 56, Fissel todavía no puede: la web no propone el bronce hasta que la habilidad apuntada llegue a 65. El resultado documentado del 2026-11-13 lo incluía por error.
- Guías de profesiones (`web/guias/`): redactadas desde páginas públicas, no probadas en el juego. Estado y carencias en `docs/guias/_ESTADO.md`.
- El plan usa el precio más bajo de cada material para todas las unidades. Si se compran muchas, las últimas pueden salir más caras. Se avisa en pantalla.
- Compras por sufijo: se busca el sufijo y el nivel entre paréntesis en el nombre. Probado solo con nombres de prueba; falta un CSV real.
- La subida completa de precios del 2026-11-13 08:16 (2.991 objetos) no está disponible fuera del artifact de Claude: la web incluye solo un extracto con los precios clave de `comercio.md`. Pendiente de integrar.
- Integrada (2026-11-13) una subida completa de 3.823 objetos (AH1, recibida a las 21:27 UTC; hora de exportación pendiente). Ver `datos.md`.
- Integrada (2026-11-15) una subida completa de 4.634 objetos (AH2, recibida a las 17:44 UTC; hora de exportación pendiente). Ver `datos.md`.
- Integrada (2026-11-15) AH3, 4.731 objetos, recibida a las 21:15 UTC.
- Integrada (2026-11-17) AH5, 4.514 objetos, recibida a las 18:18 UTC.
- Integrada (2026-11-20) AH6, 5.456 objetos, recibida a las 22:20 UTC. Es la que usa la web por defecto. Auditoría: 0 fallos en 1.008 vistas, 0 errores de JS.
- 2026-11-17 (revisión de código 3/3, `t_a628d739`): AH1…AH5 salen del HTML a `web/datos/` (`index.html` 1.242.608 → 130.522 bytes). Nuevas subidas: `scripts/add-subasta.py` del skill `talazbragoles-web` ya escribe en ese formato. Mientras cargan, lo que depende de precios dice «Cargando los precios de la subasta…»; si falta un archivo, aviso arriba y se calcula con el resto. Un error de JS inesperado se avisa una vez en pantalla (`#aviso-error`). Regresión del plan con AH5 y estado limpio: texto idéntico (y el de las 14 pestañas). Auditoría: 0 fallos en 1.008 vistas, 0 errores de JS. Copia previa: `web/index-antes-revision.html`.
- La base de datos compartida (`db`) del artifact no está conectada en el prototipo: los CSV se guardan solo en este navegador (máximo 6).
- La ficha de personajes del artifact (capturas base64) no está portada: campo `img` reservado en el estado.
- El HTML real del artifact (slug `31c048d5-0dec-48aa-9c43-1bce5782e570`) no es accesible desde aquí: la sección MMO está reconstruida desde su documentación.

## Producción (pendiente de permisos)
- Riesgos antes de pasar a producción:
  - ~~Dos estéticas (fanzine claro + oscuro WoW)~~: unificadas en «Papel y tinta» el 2026-11-15 (rediseño 4/5).
  - Integrar el HTML real del artifact de Claude o mantener esta reimplementación.
  - Conectar la sincronización de precios (en el repo Astro haría falta un backend o un JSON versionado en el repo).
  - Dominio canonical: arreglado en local el 2026-11-13 (`astro.config.mjs`, `public/robots.txt`, `src/layouts/Layout.astro` → `https://www.talazbragoles.com`; `npm run build` correcto). Sin commit ni push. En producción sigue apuntando a `vercel.app` hasta que se publique.
  - Imagen `/og.png`: hecha el 2026-11-17 en `hermes/rediseno` con `tools/og-imagen.mjs` (1200 × 630, solo tipografía).
- Camino previsto: mover la sección MMO como página/ruta del repo Astro o como isla; contenido del archivo ya vive en las colecciones Astro.

## Fichas iguales para los cuatro (2026-11-30, `t_0a754cee`)
- Decisión del grupo: «que todas las fichas aparezcan iguales» y «todo el asesor más claro». Antes, Hoy/«Mi chamán»/Equipo/Profesiones/Almacén/Oro/Diario eran de Fissel sin decirlo y Tower/Mortem/Woldrik tenían fichas más pobres.
- Estado: `S.yo` + `S.fichas.<clave>` (ver `datos.md`). Migración en `norm()`; los campos viejos (`pj`, `skill`, `alm`, `oro`, `diario`, `compis`) se conservan sin tocar.
- Usuario nuevo: nadie elegido, nivel y profesiones vacíos («pendiente»), ramas del grupo (Restauración, Combate, —, Protección). Ya no arranca con Fissel nivel 12 y «Mejora».
- Consejos por clase (desde 2026-11-30, t_4fc7518a): las cuatro clases tienen datos en `CONSEJOS[clase]`, sacados de las guías «Tu personaje» (`/mmo/wow-forever/tu-personaje/…`) con su misma fuente y fecha: `guia`/`guiaT` (enlace «Guía completa» en Hoy, Personaje y Equipo), `hitos` = `[[nivel, qué llega]]`, `hoy[]`, `pj[]`, `equipo[]` (lista de tarjetas), `armadura`; `sufijos` solo chamán (son de Mejora, `sufijosNota`). Una clase sin entrada sigue saliendo «pendiente» (`pendClase()`).
- Auditoría 2026-11-30: 0 fallos en 16 anchos × 57 vistas con Fissel elegido y datos; 0 fallos a 320/768/1280 con Mortem (pendientes). Copia previa: `web/index-antes-fichas.html`.

