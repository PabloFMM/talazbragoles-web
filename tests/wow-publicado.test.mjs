// Sección WoW Forever (MMO 1/6, 2026-11-30), sobre el build (dist/) y el contenido:
// - Cada guía de src/content/wow/ se publica en /mmo/wow-forever/<apartado>/<slug>/ con
//   fecha de comprobación, «comprobado en el juego», fuentes al pie (enlaces externos) y migas.
// - Ninguna página de /mmo/ incrusta vídeos ni nada de terceros (sin <iframe>, <embed>, <object>, <video>).
// - Los enlaces internos de la portada y de las guías llevan a páginas que existen (rutas 200).
// - La portada pone arriba el asesor y «Empieza aquí», no enlaza apartados vacíos y
//   lista a los cuatro miembros con su papel en grupo.
// - Ninguna página de /mmo/wow-forever/ nombra a quien dio los datos.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { DIST, RAIZ, archivosHtml } from "./_comun.mjs";

const CONTENIDO = join(RAIZ, "src", "content", "wow");
const texto = (html) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const archivoDe = (ruta) => {
  const limpia = ruta.split("#")[0].split("?")[0];
  const partes = limpia.split("/").filter(Boolean);
  const candidatos = [join(DIST, ...partes, "index.html"), join(DIST, ...partes)];
  return candidatos.find((f) => existsSync(f) && !f.endsWith(sep));
};
const pagina = (ruta) => {
  const f = archivoDe(ruta);
  assert.ok(f, `falta la página ${ruta} en dist/ (¿se ha hecho el build?)`);
  return readFileSync(f, "utf-8");
};
const main = (html) => (/<main[\s\S]*?<\/main>/.exec(html) ?? [html])[0];

/** Guías del contenido: frontmatter mínimo leído a mano (apartado, slug, draft). */
function guias() {
  const out = [];
  for (const ap of readdirSync(CONTENIDO, { withFileTypes: true }).filter((d) => d.isDirectory())) {
    for (const f of readdirSync(join(CONTENIDO, ap.name)).filter((n) => n.endsWith(".md"))) {
      const md = readFileSync(join(CONTENIDO, ap.name, f), "utf-8");
      const fm = /^---\n([\s\S]*?)\n---/.exec(md)?.[1] ?? "";
      const campo = (c) => new RegExp(`^${c}:\\s*"?([^"\\n]+)"?`, "m").exec(fm)?.[1]?.trim();
      if (campo("draft") === "true") continue;
      out.push({ archivo: `${ap.name}/${f}`, apartado: campo("apartado"), slug: campo("slug"), md });
    }
  }
  return out;
}

test("hay al menos una guía y cada una está en su carpeta de apartado", () => {
  const g = guias();
  assert.ok(g.length > 0, "no hay guías en src/content/wow/");
  for (const x of g) assert.equal(x.archivo.split("/")[0], x.apartado, `${x.archivo}: la carpeta no coincide con «apartado: ${x.apartado}»`);
});

test("cada guía se publica con fecha, «comprobado en el juego», fuentes al pie y migas", () => {
  for (const g of guias()) {
    const ruta = `/mmo/wow-forever/${g.apartado}/${g.slug}/`;
    const html = pagina(ruta);
    const t = texto(main(html));
    assert.match(t, /Fuentes repasadas el \d{1,2} de [a-z]+ de \d{4}/, `${ruta}: sin fecha de comprobación`);
    assert.match(t, /comprobado en el juego: (sí|no)/, `${ruta}: no dice si se ha comprobado en el juego`);
    const fuentes = /<section[^>]*aria-labelledby="fuentes"[\s\S]*?<\/section>/.exec(html)?.[0];
    assert.ok(fuentes, `${ruta}: no tiene la sección «Fuentes»`);
    assert.ok(/href="https?:\/\//.test(fuentes), `${ruta}: la sección «Fuentes» no enlaza a ninguna fuente`);
    assert.match(fuentes, /Consultada el \d{1,2} de [a-z]+ de \d{4}/, `${ruta}: fuente sin fecha de consulta`);
    assert.match(html, /class="tz-migas"/, `${ruta}: sin migas`);
    assert.match(html, /aria-label="Apartados de la guía"/, `${ruta}: sin índice interno`);
    assert.match(html, /class="tz-modulo-paso"/, `${ruta}: sin anterior/siguiente`);
  }
});

test("ninguna página de /mmo/ incrusta vídeos ni contenido de terceros", () => {
  const paginas = archivosHtml().filter((f) => relative(DIST, f).split(sep)[0] === "mmo");
  assert.ok(paginas.length > 5, `solo ${paginas.length} páginas en /mmo/`);
  for (const f of paginas) {
    if (relative(DIST, f).includes(`${sep}asesor${sep}`)) continue; // el asesor tiene su propio JS (excepción documentada)
    const html = readFileSync(f, "utf-8");
    const m = /<(iframe|embed|object|video)\b|youtube\.com\/embed|youtube-nocookie|player\.vimeo/i.exec(html);
    assert.equal(m, null, `${relative(DIST, f)} incrusta «${m?.[0]}»: los vídeos van solo como enlace`);
  }
  for (const g of guias()) assert.doesNotMatch(g.md, /<iframe|\/embed\//i, `${g.archivo}: vídeo incrustado en el Markdown`);
});

test("los enlaces internos de la portada y de las guías llevan a páginas que existen", () => {
  const rutas = ["/mmo/wow-forever/", ...guias().map((g) => `/mmo/wow-forever/${g.apartado}/${g.slug}/`)];
  for (const r of rutas) {
    const html = main(pagina(r));
    for (const [, href] of html.matchAll(/href="(\/[^"#?]*)/g)) {
      assert.ok(archivoDe(href), `${r} enlaza a ${href}, que no existe en dist/`);
    }
  }
});

test("las anclas internas de las guías existen (glosario: un ancla por término)", () => {
  const ids = (html) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  const glosario = ids(pagina("/mmo/wow-forever/empieza-aqui/glosario/"));
  for (const termino of ["tanque", "sanador", "dps", "aggro", "pull", "add", "cc", "wipe", "buff-y-debuff", "se-liga-al-recogerlo", "se-liga-al-equiparlo", "tirada-de-botín"]) {
    assert.ok(glosario.has(termino), `el glosario no tiene el ancla #${termino}`);
  }
  const rutas = ["/mmo/wow-forever/", ...guias().map((g) => `/mmo/wow-forever/${g.apartado}/${g.slug}/`)];
  for (const r of rutas) {
    for (const [, destino, ancla] of main(pagina(r)).matchAll(/href="(\/mmo\/[^"#?]*)#([^"]+)"/g)) {
      // el asesor enruta con «#<personaje>/<pestaña>» y «#mmo-<pestaña>» (pestañas de todos)
      const pj = /^(?:(?:fissel|woldrik|mortem|tower)\/|mmo-)([a-z]+)$/.exec(ancla);
      if (destino === "/mmo/wow-forever/asesor/" && pj) {
        assert.ok(ids(pagina(destino)).has(`wp-${pj[1]}`), `${r} enlaza a la pestaña «${pj[1]}» del asesor, que no existe`);
        continue;
      }
      assert.ok(ids(pagina(destino)).has(decodeURIComponent(ancla)), `${r} enlaza a ${destino}#${ancla}, ancla que no existe`);
    }
  }
});

test("la portada: asesor y «Empieza aquí» arriba, apartados sin guías «en preparación» y sin enlace", () => {
  const html = main(pagina("/mmo/wow-forever/"));
  const t = texto(html);
  const iAsesor = t.indexOf("El asesor");
  const iEmpieza = t.indexOf("Empieza aquí");
  const iHermandad = t.indexOf("La hermandad");
  assert.ok(iAsesor > -1 && iEmpieza > iAsesor, "el asesor y «Empieza aquí» deben ir los primeros");
  assert.ok(iHermandad > t.indexOf("Calendario"), "La hermandad va al final, tras el Calendario");
  const conGuias = new Set(guias().map((g) => g.apartado));
  for (const id of ["tu-personaje", "subir-de-nivel", "accesorios", "rol-en-azeroth", "empieza-aqui"]) {
    if (conGuias.has(id)) continue;
    assert.doesNotMatch(html, new RegExp(`href="/mmo/wow-forever/${id}/`), `la portada enlaza a «${id}», que no tiene guías`);
  }
  assert.match(t, /En preparación/);
  // Las rutas que ya existían no cambian.
  assert.match(html, /href="\/mmo\/wow-forever\/asesor\/"/);
  pagina("/mmo/wow-forever/guias/");
  pagina("/mmo/wow-forever/mazmorras-y-bandas/bandas/");
});

test("la hermandad: los cuatro miembros con su papel en grupo", () => {
  const t = texto(main(pagina("/mmo/wow-forever/")));
  const esperado = [
    ["Fissel Kasteaya", /sanador \(rama Restauración\)/],
    ["Woldrik Wulf", /Pícaro trol, rama Combate\. En grupo, daño/],
    ["Mortem Freeman", /Bruja no-muerta\. En grupo, daño/],
    ["Towerbrünnen Hightower", /Guerrero tauren\. En grupo, tanque \(rama Protección\)/],
  ];
  for (const [nombre, re] of esperado) {
    assert.ok(t.includes(nombre), `falta ${nombre}`);
    assert.match(t, re, `${nombre}: papel en grupo incorrecto`);
  }
  assert.doesNotMatch(t, /rama Mejora/, "Fissel ya no figura como Mejora (es el sanador del grupo)");
});

test("ninguna página de /mmo/wow-forever/ nombra a quien dio los datos", () => {
  const PROHIBIDO = /PabloFM|Pablo\s+Fern[aá]ndez|seg[uú]n\s+Pablo/i;
  const paginas = archivosHtml().filter((f) => relative(DIST, f).startsWith(join("mmo", "wow-forever")) && !relative(DIST, f).includes(`${sep}asesor${sep}`));
  for (const f of paginas) {
    const m = PROHIBIDO.exec(readFileSync(f, "utf-8"));
    assert.equal(m, null, `${relative(DIST, f)} contiene «${m?.[0]}»`);
  }
});
