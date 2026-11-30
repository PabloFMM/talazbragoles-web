---
apartado: accesorios
orden: 2
slug: instalar-un-complemento
titulo: "Instalar un complemento, paso a paso"
resumen: "Cómo instalar un complemento en WoW Forever con la aplicación de CurseForge o a mano, cómo activarlo en el juego, cómo quitarlo y qué hacer si el juego empieza a ir raro."
comprobado: 2026-11-30
enJuego: false
fuentes:
  - titulo: "CurseForge: Download the CurseForge App"
    url: "https://www.curseforge.com/download/app"
    que: "Página oficial de descarga de la aplicación: botones «Download On Overwolf» y «Download Standalone», para Windows, macOS y Linux."
    consultado: 2026-11-30
  - titulo: "CurseForge (asistencia): World of Warcraft Addons - FAQ and Troubleshooting"
    url: "https://support.curseforge.com/support/solutions/articles/9000198422-addons-faq"
    que: "Elegir la versión del juego en el desplegable junto a «Run Game», «Browse», buscar e «Install»; añadir el juego eligiendo su carpeta y no el archivo del juego; aviso si un complemento es de otra versión (artículo general de WoW, modificado el 7 de julio de 2026)."
    consultado: 2026-11-30
  - titulo: "CurseForge (asistencia): CurseForge Known Issues"
    url: "https://support.curseforge.com/support/solutions/articles/9000196615-curseforge"
    que: "Si WoW Forever no aparece en la aplicación, reiniciarla para que se actualice (modificado el 9 de noviembre de 2026)."
    consultado: 2026-11-30
  - titulo: "CurseForge (asistencia): CurseForge App - Getting Started"
    url: "https://support.curseforge.com/support/solutions/articles/9000193488-curseforge-app-getting-started"
    que: "Buscar juegos en el ordenador o añadirlos a mano desde los ajustes (botón «+»); actualizar o borrar complementos desde «My Addons»."
    consultado: 2026-11-30
  - titulo: "CurseForge Blog: How to Migrate WoW Forever Addons from Beta to Live"
    url: "https://blog.curseforge.com/wow-forever-migrate-addons-beta-to-live/"
    que: "Carpeta World of Warcraft\\_forever_\\Interface\\AddOns; una carpeta de más dentro de otra deja el complemento mal puesto; reiniciar el juego del todo y mirar el menú «AddOns»; desactivar el complemento que dé errores hasta que salga versión compatible (Niv Hajaj, 25 de octubre de 2026)."
    consultado: 2026-11-30
  - titulo: "Blizzard: Restablecer la interfaz de usuario de WoW"
    url: "https://eu.support.blizzard.com/es/help/article/7549"
    que: "Engranaje junto a «Jugar» → «Mostrar en el Explorador» («Mostrar en Finder» en Mac) y cómo dejar la interfaz como recién instalada (artículo general de WoW traducido a máquina; no nombra la carpeta de Forever)."
    consultado: 2026-11-30
    oficial: true
  - titulo: "BlizzardInterfaceResources (GitHub, Ketho): textos del cliente de Forever en español de España"
    url: "https://github.com/Ketho/BlizzardInterfaceResources/blob/forever/Resources/GlobalStrings/esES.lua"
    que: "Textos del cliente 1.60.1 (compilación 71139, del 30 de noviembre de 2026): «Addons», «Lista de addons», «Marcar todo», «Desmarcar», «Cargar addons antiguos», «No actualizado», «Reiniciar IU», avisos de bloqueo y de rendimiento, y los comandos /actualizar, /desactivaraddons y /activaraddons."
    consultado: 2026-11-30
  - titulo: "wow-ui-source (GitHub, Gethe): interfaz del cliente de Forever"
    url: "https://github.com/Gethe/wow-ui-source/blob/forever/Interface/AddOns/Blizzard_GlueMenuFrame/Mainline/GlueMenuFrame.lua"
    que: "Código de la interfaz de Forever: el botón «Addons» está en el menú de la pantalla de personajes (solo si hay algún complemento instalado) y en el menú del juego; /desactivaraddons desactiva todos y recarga la interfaz."
    consultado: 2026-11-30
  - titulo: "Zephras: Slash commands (WoW Forever)"
    url: "https://zephras.com/forever/enUS/slash-command/"
    que: "Los comandos /reload, /disableaddons y /enableaddons existen en Forever (lista sacada de los archivos del cliente)."
    consultado: 2026-11-30
  - titulo: "Warcraft Tavern: How to Install and Manage Addons"
    url: "https://www.warcrafttavern.com/wow/guides/how-to-install-and-manage-addons/"
    que: "En «My Addons» de CurseForge, clic derecho en un complemento para reinstalarlo, borrarlo o abrir su carpeta (guía general de WoW, no de Forever)."
    consultado: 2026-11-30
videos:
  - titulo: "Los ÚNICOS addons que necesitás para empezar en WoW Forever"
    canal: "NorgannonHH"
    url: "https://www.youtube.com/watch?v=woP9KR7LLBM"
    idioma: es
    duracion: "6:54"
    fecha: 2026-10-30
    que: "Desde el minuto 5:50, dónde descargar la aplicación de CurseForge, cómo añadir el juego y cómo buscar e instalar complementos."
    version: "beta, antes de la salida del juego"
  - titulo: "ADIÓS a LEER MISIONES EL MEJOR ADDON para WoW FOREVER"
    canal: "Jabo"
    url: "https://www.youtube.com/watch?v=7OHtKZN-1AU"
    idioma: es
    duracion: "5:25"
    fecha: 2026-10-17
    que: "Instalar a mano un complemento descargado de CurseForge: descomprimir y copiar las carpetas; usa la carpeta de la beta, que ahora es _forever_."
    version: "beta, antes de la salida del juego"
---

## Antes de empezar

- Lee primero [Qué complementos permite Forever](/mmo/wow-forever/accesorios/que-permite-forever/): ahí está qué funciona, de dónde descargar sin riesgo y cómo saber si un complemento tiene versión para Forever.
- Forever tiene **su propia carpeta** de complementos, distinta de la de Classic y la del WoW actual. Según CurseForge es esta:

`World of Warcraft\_forever_\Interface\AddOns`

- Si aún no tienes el juego instalado: [Instalar y entrar](/mmo/wow-forever/empieza-aqui/instalar-y-entrar/).
- Hay dos maneras de instalar. La aplicación de CurseForge es la más cómoda y además los mantiene al día. A mano sirve si solo quieres uno o dos.

## Con la aplicación de CurseForge

1. En el navegador, abre la [página de descarga de CurseForge](https://www.curseforge.com/download/app).
2. Elige una de las dos: «Download Standalone» (la aplicación sola, más ligera) o «Download On Overwolf». Las dos sirven, según CurseForge.
3. Abre el archivo que se ha descargado y sigue los pasos del instalador.
4. Abre la aplicación y pulsa **World of Warcraft**.
5. Arriba, junto al botón «Run Game», hay un desplegable con las versiones del juego. Elige **Forever**. Es lo más importante: así solo te enseña complementos que valen para Forever y los pone en la carpeta buena.
6. Pulsa «Browse», escribe el nombre del complemento en el buscador y pulsa Intro.
7. Comprueba que el nombre y el autor son los que buscabas y pulsa «Install».
8. Cuando acabe, el complemento sale en tu lista de instalados («My Addons»).
9. Abre el juego. Si estaba abierto, ciérralo del todo y vuelve a abrirlo. Luego actívalo (sección «Actívalos en el juego», más abajo).

Los nombres de los botones son los que da la ayuda de CurseForge, en inglés (pendiente: nombre de esos botones si la aplicación se pone en español).

### Si Forever no sale en la aplicación

1. Cierra la aplicación y vuelve a abrirla: CurseForge dice que así se actualiza y aparece Forever.
2. Si sigue sin salir: en los ajustes de la aplicación, pulsa el botón «+» y elige «Scan computer for games» (buscar juegos en el ordenador).
3. Si tampoco: botón «+», «Manually add a game» (añadir a mano) y elige la **carpeta** `_forever_` que está dentro de `World of Warcraft`. La carpeta, no un archivo de dentro.

Para tenerlos al día, entra de vez en cuando en «My Addons» antes de jugar y actualízalos desde ahí.

## A mano, sin aplicación

1. Busca el complemento en [CurseForge](https://www.curseforge.com/wow) o en [Wago](https://addons.wago.io/). Comprueba que tiene versión «Forever» (cómo se mira: [Qué complementos permite Forever](/mmo/wow-forever/accesorios/que-permite-forever/)).
2. En CurseForge, entra en la pestaña «Files» y descarga el archivo marcado **«WoW Forever»**. Es un archivo .zip (comprimido).
3. Ve a la carpeta de Descargas de tu ordenador y descomprímelo. En Windows: clic derecho sobre el .zip y «Extraer todo».
4. Abre la carpeta del juego. En la aplicación Battle.net, con World of Warcraft elegido y la versión Forever seleccionada, pulsa el **engranaje** que está junto al botón «Jugar» y elige «Mostrar en el Explorador» (en Mac, «Mostrar en Finder»). Así lo explica Blizzard para cualquier versión de WoW.
5. Entra en `_forever_`, luego en `Interface` y luego en `AddOns` (pendiente: si el juego crea solo las carpetas Interface y AddOns la primera vez que se abre).
6. Copia **la carpeta** del complemento (la que ha salido al descomprimir) dentro de `AddOns`. Si al descomprimir salen varias carpetas, cópialas todas.
7. Cierra el juego del todo si estaba abierto y vuelve a abrirlo. Luego actívalo (sección siguiente).

### Comprueba que la carpeta no queda doble

Es el error más corriente. Al descomprimir, a veces sale una carpeta con el nombre del complemento y **dentro otra igual**. Si copias la de fuera, el juego no lo encuentra (CurseForge).

1. Abre la carpeta del complemento que has puesto en `AddOns`.
2. Dentro tiene que haber **directamente** un archivo que termina en `.toc` con el mismo nombre que la carpeta (CurseForge pide que la carpeta y ese archivo se llamen igual).
3. Si en vez de eso ves otra carpeta con el mismo nombre, mueve esa carpeta de dentro a `AddOns` y borra la de fuera, que habrá quedado vacía.

Bien: `AddOns\Auctionator\Auctionator.toc`. Mal: `AddOns\Auctionator\Auctionator\Auctionator.toc`.

## Actívalos en el juego

El juego en español los llama «addons». Según el código de la interfaz de Forever:

1. En la pantalla donde eliges personaje, abre el menú (pendiente: nombre exacto de ese botón en el cliente en español) y pulsa **«Addons»**. Ese botón solo sale si tienes al menos un complemento instalado.
2. Se abre la «Lista de addons». Cada complemento tiene una casilla: marcada, se carga; sin marcar, no.
3. Hay dos botones para ir rápido: «Marcar todo» y «Desmarcar» (los quita todos).
4. Si un complemento sale con un aviso en la lista («No actualizado», «Incompatible», «Falta un archivo necesario»…), mira la sección siguiente.
5. Pulsa «Aceptar» y entra con tu personaje.

También puedes abrir la lista ya dentro del juego: tecla Escape y botón «Addons». Si cambias algo ahí, el botón de aceptar pasa a decir «Reiniciar IU» (IU = interfaz de usuario): al pulsarlo, la pantalla se recarga con los cambios, sin salir del juego.

Lo mismo hace el comando `/reload` (en el cliente en español también vale `/actualizar`): se escribe en el chat y se pulsa Intro.

## Complementos desactualizados

En la «Lista de addons» hay una casilla que se llama **«Cargar addons antiguos»**. Sirve para los complementos marcados «No actualizado»: hechos para una versión anterior del juego.

- Con la casilla sin marcar, el juego no los carga.
- Con la casilla marcada, los carga igualmente. Pueden ir bien o dar errores.

Lo más seguro: busca antes una versión nueva del complemento (con la aplicación de CurseForge, se actualizan desde «My Addons»). Si marcas la casilla y el juego va raro, desmárcala. CurseForge aconseja desactivar el complemento que siga dando errores hasta que salga una versión compatible.

Si sale «Falta un archivo necesario», ese complemento necesita otro para funcionar. En su página de CurseForge, la pestaña «Relations» (relaciones) muestra de qué otros complementos depende.

## Quitar un complemento

Desactivarlo (lo más sencillo): desmarca su casilla en la «Lista de addons». Sigue en el ordenador, pero no se carga.

Borrarlo del todo:

- **Con CurseForge**: en «My Addons», clic derecho sobre el complemento y elige borrarlo (Warcraft Tavern; CurseForge dice que desde ahí se pueden borrar varios a la vez).
- **A mano**: cierra el juego, abre `_forever_\Interface\AddOns` y borra la carpeta del complemento.

## Si el juego va raro

Señales de que un complemento da guerra: ventanas que no se abren, botones que no responden, el juego va lento o salen avisos como estos (textos del cliente en español):

- «… se ha bloqueado de una acción disponible solo para la interfaz del usuario de Blizzard. Puedes desactivar este addon y volver a cargar la interfaz de usuario.»
- «Tus addons han superado el uso de memoria o el umbral de CPU. Desactiva algunos addons para mejorar el rendimiento.»

Qué hacer, en este orden:

1. **Desactívalos todos.** Escribe en el chat `/desactivaraddons` (o `/disableaddons`) y pulsa Intro. Según el código del cliente, quita todos los complementos y recarga la pantalla. También se puede hacer con «Desmarcar» en la «Lista de addons» y luego «Reiniciar IU» o `/reload`.
2. **Mira si se arregla.** Si sin complementos todo va bien, el problema era uno de ellos.
3. **Vuelve a activarlos de uno en uno**: marca uno en la lista, «Reiniciar IU», juega un rato. Cuando vuelva el fallo, ya sabes cuál es: déjalo desmarcado o bórralo. Para volver a activarlos todos de golpe: `/activaraddons` (o `/enableaddons`).
4. **Si falla incluso sin complementos**, Blizzard explica cómo dejar la interfaz como recién instalada: cerrar el juego, cerrar la aplicación de CurseForge, abrir la carpeta del juego (engranaje junto a «Jugar» → «Mostrar en el Explorador»), entrar en `_forever_` y cambiar el nombre de las carpetas `Cache`, `Interface` y `WTF` a `CacheOld`, `InterfaceOld` y `WTFOld`. Ojo: se pierden los complementos y sus ajustes hasta que vuelvas a ponerlos. El artículo de Blizzard es general de WoW y no nombra la carpeta de Forever.
5. Si te atascas, pregunta en el chat de la hermandad: [Chat, canales y hermandad](/mmo/wow-forever/empieza-aqui/chat-canales-hermandad/).

¿Ya funciona todo? Ideas de qué instalar: [Complementos que ayudan](/mmo/wow-forever/accesorios/complementos-utiles/). Y para ver mejor sin instalar nada: [Ver y leer mejor: ajustes del juego](/mmo/wow-forever/accesorios/ver-y-leer-mejor/).

## Lo que falta por confirmar

- (pendiente: nombre exacto en español del botón de menú de la pantalla de personajes que lleva a «Addons»)
- (pendiente: nombre de los botones de la aplicación de CurseForge si se pone en español)
- (pendiente: nombre en español del desplegable de versión del juego en la aplicación Battle.net)
- (pendiente: si el juego crea solo las carpetas Interface y AddOns la primera vez que se abre)
- La carpeta `_forever_` la dan CurseForge y otras webs de complementos, no Blizzard. El artículo de Blizzard para restablecer la interfaz solo nombra las carpetas de las otras versiones.
- Los nombres de botones y comandos del juego salen de los archivos del cliente en español (compilación del 30 de noviembre de 2026), no de una prueba en el juego.
