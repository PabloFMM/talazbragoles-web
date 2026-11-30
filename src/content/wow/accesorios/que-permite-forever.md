---
apartado: accesorios
orden: 1
slug: que-permite-forever
titulo: "Qué complementos permite Forever"
resumen: "Qué es un complemento (addon), qué límites pone Blizzard en Forever, qué tipos funcionan y cuáles no, qué trae ya el juego de serie y cómo evitar riesgos al descargar."
comprobado: 2026-11-30
enJuego: false
fuentes:
  - titulo: "Wowhead: WoW: Forever Will Have Addon Changes from Midnight"
    url: "https://www.wowhead.com/news/wow-forever-will-have-addon-changes-from-midnight-382921"
    que: "Blizzard anunció en el Discord de desarrolladores de interfaz que en Forever valen las restricciones de complementos de Midnight, con los valores «secretos»; el objetivo es que los complementos no den ventaja; WeakAuras (noticia de Squishei, 16 de septiembre de 2026, durante la beta)."
    consultado: 2026-11-30
  - titulo: "Warcraft Wiki: Patch 1.60.1/API changes"
    url: "https://warcraft.wiki.gg/wiki/Patch_1.60.1/API_changes"
    que: "Texto literal del mensaje de Blizzard del 15 de septiembre de 2026 («An Update On Secrets In WoW: Forever») y número de interfaz de Forever, 16001."
    consultado: 2026-11-30
  - titulo: "Warcraft Wiki: COMBAT_LOG_EVENT"
    url: "https://warcraft.wiki.gg/wiki/COMBAT_LOG_EVENT"
    que: "El registro de combate dejó de estar al alcance de los complementos en Midnight, desde el parche 12.0.0."
    consultado: 2026-11-30
  - titulo: "Warcraft Wiki: Secret Values"
    url: "https://warcraft.wiki.gg/wiki/Secret_Values"
    que: "Qué son los valores «secretos»: datos de combate (como la vida) que un complemento puede pasar a la pantalla pero con los que no puede hacer cuentas ni comparaciones."
    consultado: 2026-11-30
  - titulo: "Blizzard: WoW: Forever — Entre novedades y cosas que ya conoces"
    url: "https://news.blizzard.com/es-es/article/24315821/wow-forever-entre-novedades-y-cosas-que-ya-conoces"
    que: "Gestor de tiempos de reutilización y medidor de daño en las opciones avanzadas del juego."
    consultado: 2026-11-30
    oficial: true
  - titulo: "Blizzard: Código de conducta de Blizzard"
    url: "https://eu.support.blizzard.com/es/article/42673"
    que: "Usar programas de terceros para automatizar cualquier faceta del juego se considera hacer trampas (apartado «Trampas»; artículo general de Blizzard, sin mención de Forever)."
    consultado: 2026-11-30
    oficial: true
  - titulo: "Blizzard (foro oficial): UI Add-On Development Policy"
    url: "https://us.forums.blizzard.com/en/wow/t/ui-add-on-development-policy/24534"
    que: "Norma de Blizzard para complementos: gratis, con el código a la vista, sin anuncios ni peticiones de donativos; Blizzard puede desactivar funciones (norma de 2009, sigue fijada en el foro)."
    consultado: 2026-11-30
    oficial: true
  - titulo: "CurseForge: Auctionator"
    url: "https://www.curseforge.com/wow/addons/auctionator"
    que: "Ejemplo de complemento de subasta con «Forever» en «Flavors» y un archivo «WoW Forever» del 28 de noviembre de 2026."
    consultado: 2026-11-30
  - titulo: "CurseForge: Baganator"
    url: "https://www.curseforge.com/wow/addons/baganator"
    que: "Ejemplo de complemento de bolsas con «Forever» en «Flavors» (actualizado la semana del 26 de noviembre de 2026)."
    consultado: 2026-11-30
  - titulo: "CurseForge: Leatrix Maps"
    url: "https://www.curseforge.com/wow/addons/leatrix-maps"
    que: "Ejemplo de complemento de mapas con «Forever» en «Flavors» (actualizado la semana del 26 de noviembre de 2026)."
    consultado: 2026-11-30
  - titulo: "CurseForge: Questie"
    url: "https://www.curseforge.com/wow/addons/questie"
    que: "Ejemplo de complemento de misiones con «Forever» en «Flavors» (actualizado el 28 de noviembre de 2026)."
    consultado: 2026-11-30
  - titulo: "Wago Addons: Auctionator"
    url: "https://addons.wago.io/addons/auctionator"
    que: "Wago también separa las descargas por versión del juego y una de ellas es «Forever»; enlaces «Source» y «Website» del autor."
    consultado: 2026-11-30
  - titulo: "CurseForge Blog: How to Migrate WoW Forever Addons from Beta to Live"
    url: "https://blog.curseforge.com/wow-forever-migrate-addons-beta-to-live/"
    que: "La carpeta de complementos de Forever es World of Warcraft\\_forever_\\Interface\\AddOns (Niv Hajaj, 25 de octubre de 2026)."
    consultado: 2026-11-30
---

## Qué es un complemento

Un complemento es un pequeño añadido para el juego, gratuito, que hace otra persona (no Blizzard). Cambia lo que ves en la pantalla: un mapa más completo, las bolsas juntas en una sola ventana, los precios de la subasta al pasar el ratón por un objeto…

- En inglés se llaman **addons**. El juego en español también usa la palabra «addon»: el botón para activarlos se llama «Addons».
- Se instalan en el ordenador, en una carpeta del juego. Cómo hacerlo, paso a paso: [Instalar un complemento, paso a paso](/mmo/wow-forever/accesorios/instalar-un-complemento/).
- No hacen falta para jugar: son un extra.

## Sí, Forever los permite, con límites

Blizzard lo dijo el 15 de septiembre de 2026, durante la beta, en el Discord donde habla con quienes hacen complementos. Lo recogieron Wowhead (16 de septiembre) y Warcraft Wiki. En resumen:

- Forever usa la misma base de interfaz que el WoW actual («Midnight»).
- Por eso tiene **las mismas restricciones** que puso Midnight a los complementos, incluidos los valores «secretos».
- Los cambios futuros de complementos llegarán, en principio, a las dos versiones a la vez.

Qué significa eso en la práctica:

1. **Sin registro de combate.** El registro de combate es la lista de todo lo que pasa en una pelea (quién golpea a quién, cuánto, qué hechizo). En Midnight los complementos ya no pueden leerlo (Warcraft Wiki), y Blizzard dice que esas reglas valen en Forever.
2. **Datos «secretos» en combate.** Algunos datos de la pelea, como la vida que le queda a alguien, llegan al complemento «tapados». Puede enseñarlos en pantalla, pero no hacer cuentas con ellos ni compararlos (Warcraft Wiki).
3. **El objetivo de Blizzard**, según Wowhead: que los complementos no den ventaja en combate.

No hay una lista oficial de qué complementos valen y cuáles no. Lo de abajo sale de esas reglas y de lo que publican CurseForge y Wago.

## Lo que funciona y lo que no

| Tipo de complemento | ¿Funciona? | Ejemplo con versión «Forever» |
|---|---|---|
| Interfaz: barras, marcos, chat | Sí | En la guía de complementos útiles |
| Mapas | Sí | Leatrix Maps (CurseForge) |
| Bolsas | Sí | Baganator (CurseForge) |
| Subasta | Sí | Auctionator (CurseForge y Wago) |
| Misiones | Sí | Questie (CurseForge) |
| Ayudas que deciden por ti en combate | No | — |

Los ejemplos están comprobados en sus páginas de CurseForge el 30 de noviembre de 2026. Que un complemento tenga versión para Forever no quiere decir que lo hayamos probado.

Lo que **no** funciona son las ayudas de decisión en combate: las que leían el registro de combate o hacían cuentas con la vida y los hechizos para decirte qué pulsar en cada momento. Wowhead avisó en septiembre de que quien esperaba volver a usar **WeakAuras** (un complemento muy famoso de ese tipo) se llevaría un chasco, porque sus autores dejaron de desarrollarlo antes de Midnight.

Cuáles recomendamos, uno por uno: [Complementos que ayudan](/mmo/wow-forever/accesorios/complementos-utiles/).

## Lo que el juego ya trae de serie

Antes de instalar nada, mira lo que Forever ya tiene. Según Blizzard, en las **opciones avanzadas** del juego hay:

- un **medidor de daño**: cuánto daño hace cada uno;
- un **gestor** de [tiempos de reutilización](/mmo/wow-forever/empieza-aqui/glosario/#tiempo-de-reutilización): cuánto falta para poder usar otra vez cada facultad.

Dónde están esas opciones y otros ajustes útiles: [La pantalla y los controles](/mmo/wow-forever/empieza-aqui/pantalla-y-controles/) y [Ver y leer mejor: ajustes del juego](/mmo/wow-forever/accesorios/ver-y-leer-mejor/).

## Riesgos: de dónde descargar y qué no instalar nunca

Un complemento es un archivo que metes en tu ordenador. Unas reglas sencillas:

1. **Descarga solo de tres sitios**: [CurseForge](https://www.curseforge.com/wow), [Wago](https://addons.wago.io/) o la página de GitHub del propio autor (la que enlaza su ficha en CurseForge o Wago, en «Source»). Nunca de páginas que prometen «packs» o descargas rápidas.
2. **Los complementos son gratis.** La norma de Blizzard dice que se reparten gratis, con el código a la vista, sin anuncios y sin pedir donativos. Blizzard puede desactivar lo que hacen cuando quiera.
3. **Nunca instales programas que juegan por ti.** Un complemento cambia lo que ves; un programa que pulsa teclas, mueve al personaje o repite acciones solo es otra cosa. El Código de conducta de Blizzard dice: «El uso de programas de terceros para automatizar cualquier faceta del juego […] se considera hacer trampas». Las trampas tienen «medidas inmediatas» sobre la cuenta.
4. Si alguien te ofrece algo así, o un complemento «que da ventaja», no lo instales.

## Cómo saber si un complemento tiene versión para Forever

Forever tiene **sus propios** complementos. Uno hecho solo para Classic o para el WoW actual puede no funcionar.

En la página del complemento en CurseForge:

1. Busca el apartado **«Flavors»** (versiones del juego). Tiene que aparecer **«Forever»**.
2. En **«Recent Files»** (archivos recientes) tiene que haber una línea **«WoW Forever»**. Mira la fecha: cuanto más reciente, mejor.

En Wago, en la zona de descargas, las versiones aparecen juntas («Retail», «Classic», «Forever»…): tiene que estar «Forever».

Si ves números: el cliente de Forever es el 1.60.1 y su «versión de interfaz» es la **16001** (Warcraft Wiki). Lo que pone en Classic (11509, por ejemplo) no vale.

Si usas la aplicación de CurseForge, elige primero la instalación «Forever» y la búsqueda solo te enseña lo compatible. La carpeta donde van los complementos de Forever es esta, según CurseForge:

`World of Warcraft\_forever_\Interface\AddOns`

No es la de Classic (`_classic_`) ni la del WoW actual (`_retail_`). El paso a paso completo está en [Instalar un complemento, paso a paso](/mmo/wow-forever/accesorios/instalar-un-complemento/).

## Lo que falta por confirmar

- (pendiente: lista oficial de Blizzard con lo que pueden y no pueden hacer los complementos en Forever; solo hay el mensaje del Discord del 15 de septiembre de 2026)
- (pendiente: confirmación posterior al lanzamiento de que las restricciones siguen igual que en la beta)
- Lo del registro de combate y los valores secretos está documentado para Midnight (Warcraft Wiki); que valga en Forever lo dice Blizzard de forma general, sin detallar cada caso.
- La norma de complementos de Blizzard es de 2009 y el Código de conducta no nombra Forever: valen para todo World of Warcraft, pero no hay versión específica para Forever.
