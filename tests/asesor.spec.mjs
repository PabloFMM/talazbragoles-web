// Cálculos y datos del asesor de La Barbarie.
import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { RAIZ, ASESOR, abrirAsesor } from "./_comun.mjs";

const CSV = readFileSync(join(RAIZ, "proyecto", "tests", "subasta-prueba.csv"), "utf-8");
// Profesiones de Fissel que daban los resultados documentados (antes eran los valores por defecto del asesor).
const PROFS_FISSEL = { p1: "Minería", s1: 80, p2: "Ingeniería", s2: 43, pa: 60, coc: 11, pes: 96 };

test.beforeEach(async ({ page }) => {
  page.errores = [];
  page.on("pageerror", (e) => page.errores.push(String(e)));
  await abrirAsesor(page);
});
test.afterEach(async ({ page }) => {
  expect(page.errores, "errores de JavaScript").toEqual([]);
  expect(await page.evaluate(() => window.__errs), "errores capturados por la página").toEqual([]);
});

test("solo existe la sección MMO y la clave de datos no cambia", async ({ page }) => {
  expect(await page.evaluate(() => [KEY, S.sec, document.querySelectorAll(".sec.on").length, document.querySelector(".sec.on").id]))
    .toEqual(["wowf-chaman-v1", "mmo", 1, "sec-mmo"]);
  await page.evaluate(() => showSec("archivo"));
  expect(await page.evaluate(() => document.querySelector(".sec.on").id)).toBe("sec-mmo");
  expect(await page.evaluate(() => Object.keys(localStorage))).toEqual(["wowf-chaman-v1"]);
});

test("fmtC: monedas, pendientes y pérdidas", async ({ page }) => {
  expect(await page.evaluate(() => [fmtC(0), fmtC(99), fmtC(100), fmtC(189), fmtC(10000), fmtC(12345), fmtC(null), fmtC(-133)]))
    .toEqual(["0 cobre", "99 cobre", "1 pl.", "1 pl. 89 cobre", "1 oro", "1 oro 23 pl. 45 cobre", "pendiente", "−1 pl. 33 cobre"]);
});

test("parseCSV: BOM, cabecera, comillas dobles y apóstrofos", async ({ page }) => {
  const filas = await page.evaluate((csv) => parseCSV("\uFEFF" + csv), CSV);
  expect(filas.length).toBe(14); // 13 válidas + 1 con precio no numérico; la cabecera se quita
  expect(filas[0]).toEqual(["149", "Mineral de cobre", "10", "", "500"]);
  expect(filas.find((f) => f[1].includes("Rok"))[1]).toBe("Hacha de Rok'tar del tigre (13)");
  expect(await page.evaluate(() => parseCSV('5,"Con ""comillas"" dentro",1,"",2')[0][1])).toBe('Con "comillas" dentro');
});

async function subirCSV(page, texto) {
  await page.evaluate(() => showTab("subasta"));
  await page.setInputFiles("#csv-file", { name: "subasta.csv", mimeType: "text/csv", buffer: Buffer.from(texto, "utf-8") });
  await expect(page.locator("#csv-msg")).not.toBeEmpty();
  return page.locator("#csv-msg").innerText();
}

test("subir CSV: guarda las filas válidas y dice cuántas ignora", async ({ page }) => {
  expect(await subirCSV(page, "\uFEFF" + CSV)).toBe("Subida guardada: 13 objetos. Filas ignoradas por no ser válidas: 1.");
  expect(await page.evaluate(() => [S.ahs.length, ahUltima().n, precioDe("Lingote de bronce"), dispDe("Pólvora férrea")])).toEqual([1, 13, 189, 415]);
});

test("subir CSV: rechaza un archivo con menos de 5 filas válidas", async ({ page }) => {
  expect(await subirCSV(page, '"Precio","Nombre"\n1,"a",1,"",1\n')).toContain("Archivo rechazado");
  expect(await page.evaluate(() => S.ahs.length)).toBe(0);
});

test("plan de inversión: con Minería 56 no propone fundir bronce", async ({ page }) => {
  await subirCSV(page, CSV);
  await page.evaluate((pr) => { Object.assign(F(), pr, { s1: 56 }); S.sub.pres = 25; planHacer(); }, PROFS_FISSEL);
  const plan = await page.locator("#plan-salida").innerText();
  expect(plan).toContain("62 × Pólvora férrea");
  expect(plan).not.toContain("Lingote de bronce");
});

test("plan de inversión: con Minería 65 da el resultado documentado (recupera 40 pl. 51 cobre)", async ({ page }) => {
  await subirCSV(page, CSV);
  await page.evaluate((pr) => { Object.assign(F(), pr, { s1: 65 }); S.sub.pres = 25; S.sub.com = 5; planHacer(); }, PROFS_FISSEL);
  const plan = await page.locator("#plan-salida").innerText();
  expect(plan).toContain("Comprar Piedra basta ×62 (6 pl. 20 cobre) → fabricar 62 × Pólvora férrea. Ganancia: 5 pl. 58 cobre.");
  expect(plan).toContain("Comprar Lingote de cobre ×8 + Lingote de estaño ×8 (18 pl. 80 cobre) → fabricar 16 × Lingote de bronce. Ganancia: 9 pl. 93 cobre.");
  expect(plan).toContain("Inviertes 25 pl. Recuperas 40 pl. 51 cobre");
  expect(plan).toContain("Ganancia total: 15 pl. 51 cobre");
});

test("compras por sufijo: nivel entre −4 y +1, sin objetos propios, de barato a caro", async ({ page }) => {
  await subirCSV(page, CSV);
  await page.evaluate(() => { F().nivel = 12; renderEquipo(); });
  expect(await page.evaluate(() => comprasEquipo(ahUltima()).map((o) => o.r[1])))
    .toEqual(["Brazales de fuerza (9)", "Hacha de Rok'tar del tigre (13)", "Guantes del gorila (12)"]);
});

test("buscador: «Usar» funciona con nombres con apóstrofo", async ({ page }) => {
  await subirCSV(page, CSV);
  await page.fill("#bus-q", "rok");
  await page.keyboard.press("Enter");
  await page.locator("#bus-salida button").first().click();
  expect(await page.inputValue("#li-obj")).toBe("Hacha de Rok'tar del tigre (13)");
  expect(await page.inputValue("#li-pu")).toBe("9.00");
});

test("almacén, montura y libro: totales", async ({ page }) => {
  await subirCSV(page, CSV);
  await page.evaluate(() => {
    F().alm = { "Lingote de cobre": 40, "Cosa d'prueba": 3 };
    F().oro = [{ f: "2026-11-13", g: 250, n: "" }];
    S.sub.libro = [
      { id: "l1", f: "2026-11-13", tipo: "compra", obj: "Piedra basta", cant: 62, pu: 0.1 },
      { id: "l2", f: "2026-11-13", tipo: "venta", obj: "Pólvora férrea", cant: 62, pu: 0.2 },
    ];
    save(); pintaTodo();
  });
  expect(await page.locator("#alm-total").innerText()).toContain("54 pl.; quitando la comisión del 5%: 51 pl. 30 cobre. Sin precio en la subida: 1 material");
  expect(await page.evaluate(() => textoMeta())).toBe("Último apunte (2026-11-13): 2 oro 50 pl. Llevas el 2% y te faltan 97 oro 50 pl.");
  expect(await page.locator("#libro-total").innerText()).toContain("Balance: 5 pl. 58 cobre");
});

test("depósito de la subasta: 1 cobre por defecto; el viejo defecto migra una vez y lo elegido a mano se respeta", async ({ page }) => {
  const r = await page.evaluate(() => [
    defS().sub.dep,
    norm({ sub: { com: 5, dep: 1 } }).sub.dep,             // viejo defecto sin migrar → 1 cobre
    norm({ sub: { com: 5, dep: 0.5 } }).sub.dep,           // elegido a mano → se queda
    norm({ sub: { com: 5, dep: 1, depV: 2 } }).sub.dep,    // 1 plata elegido tras la migración → se queda
    norm({ sub: { com: 5, dep: 0.5 } }).sub.depV,
  ]);
  expect(r).toEqual([0.01, 0.01, 0.5, 1, 2]);
  await page.locator("#wt-subasta").click();
  await expect(page.locator("#su-dep")).toHaveValue("0.01");
  await expect(page.locator("#wp-subasta")).toContainText("Depósito mínimo de 1 cobre desde el mantenimiento del 18-11-2026");
  await page.fill("#ca-s", "1"); await page.fill("#ca-v", "0.5");
  await page.evaluate(() => calcSubasta());
  await expect(page.locator("#wp-subasta")).toContainText("pierdes el depósito de 1 cobre");
});

test("montura del 40: fuente posterior al lanzamiento y misión de clase para la bruja", async ({ page }) => {
  await page.locator("#wt-oro").click();
  const oro = page.locator("#wp-oro");
  await expect(oro).toContainText("Aprendiz jinete cuesta 100 de oro");
  await expect(oro).toContainText("La primera montura de tu raza es gratis");
  await expect(oro).toContainText("Wowhead, «Learning to Ride» · 2026-11-21");
  await expect(oro).not.toContainText("Dato de beta");
  await page.evaluate(() => { S.yo = "mortem"; F().oro = [{ f: "2026-11-30", g: 2500, n: "" }]; save(); pintaTodo(); });
  await page.locator("#wt-oro").click();
  await expect(oro).toContainText("Mortem consigue la montura del nivel 40 con una misión de clase de bruja");
  expect(await page.evaluate(() => textoMeta())).toBe("Último apunte (2026-11-30): 25 oro. Llevas el 50% y te faltan 25 oro.");
});

test("norm(): estado raro no rompe; usuario nuevo empieza sin datos inventados", async ({ page }) => {
  const s = await page.evaluate(() => norm({ pj: { nivel: 14 }, skill: { "Minería": 70 }, alm: { "Mineral de cobre": 5 }, tablon: "hola", sec: "zzz", tab: "nope", ahs: "x", fichas: "x", yo: "nadie" }));
  expect([s.fichas.fissel.nivel, s.fichas.fissel.s1, s.fichas.fissel.s2, s.fichas.fissel.alm["Mineral de cobre"], s.tablon, Array.isArray(s.ahs), s.sub.com, s.yo])
    .toEqual([14, 70, 43, 5, "hola", true, 5, ""]);
  // Usuario nuevo: nombres, clase, raza y rama correctos; nivel y profesiones vacíos (pendiente), nadie elegido.
  const d = await page.evaluate(() => { const x = defS(); return [x.yo, PJ_ORDEN.map((k) => [PJS[k].n, PJS[k].claseTxt, PJS[k].raza, PJS[k].papel, x.fichas[k].rama, x.fichas[k].nivel, x.fichas[k].p1])]; });
  expect(d).toEqual(["", [
    ["Fissel Kasteaya", "Chamán", "orco", "sanador", "Restauración", 0, ""],
    ["Woldrik Wulf", "Pícaro", "trol", "daño", "Combate", 0, ""],
    ["Mortem Freeman", "Bruja", "no-muerta", "daño", "", 0, ""],
    ["Towerbrünnen Hightower", "Guerrero", "tauren", "tanque", "Protección", 0, ""],
  ]]);
  await page.evaluate(() => { localStorage.setItem("wowf-chaman-v1", JSON.stringify({ sec: "zzz", tab: "nope" })); });
  await page.goto("about:blank");
  await abrirAsesor(page);
  expect(await page.evaluate(() => [document.querySelectorAll(".sec.on").length, document.querySelectorAll(".wpane.on").length])).toEqual([1, 1]);
});

// Estado guardado por el asesor de antes del 2026-11-30 (pestañas de Fissel sin decirlo + pestañas Tower/Mortem/Woldrik).
const ESTADO_VIEJO = {
  pj: { nombre: "Fissel Kasteaya", nivel: 14, raza: 0, rama: "Mejora", oro: 0, img: "", eq: { Arma: "Hacha vieja" }, huecos: { Arma: true } },
  skill: { "Minería": 70, "Ingeniería": 50, "Primeros aux.": 60, "Cocina": 11, "Pesca": 96 },
  alm: { "Mineral de cobre": 5 },
  oro: [{ f: "2026-11-13", g: 250, n: "apunte viejo" }],
  diario: [{ id: "d1", f: "2026-11-13", nv: 14, oro: 250, zona: "Los Baldíos", t: "entrada vieja del diario" }],
  compis: {
    woldrik: { nombre: "Woldrik Wulf", clase: 2, raza: 2, nivel: 9, rama: "Combate", p1: "Desuello", s1: 40, p2: "Peletería", s2: 35, pa: 20, coc: 0, pes: 0, img: "", necesita: "un arma mejor", dar: "", huecos: {}, eq: { Pechera: "Jubón de cuero" } },
    tower: { nombre: "Towerbrünnen", clase: 3, raza: 1, nivel: 20, rama: "", p1: "Minería", s1: 33, p2: "", s2: 0, pa: 0, coc: 0, pes: 0, img: "", necesita: "", dar: "piedras de afilar", huecos: { Arma: true }, eq: { Arma: "Maza de dos manos" } },
    mortem: { nombre: "Mortem Freeman", clase: 5, raza: 0, nivel: 18, rama: "Aflicción", p1: "Sastrería", s1: 60, p2: "Encantamiento", s2: 55, pa: 0, coc: 30, pes: 0, img: "", necesita: "", dar: "", huecos: {}, eq: {} },
  },
  tablon: "aviso del tablón", sub: { com: 5, dep: 1, pres: 25, pu: 20, libro: [] }, ahs: [], fs: 1, fsUser: 1, tab: "woldrik", sec: "mmo",
};

test("migración: un estado de antes del 2026-11-30 no pierde nada y cada dato aparece en su ficha", async ({ page }) => {
  await page.evaluate((v) => localStorage.setItem("wowf-chaman-v1", JSON.stringify(v)), ESTADO_VIEJO);
  await page.goto("about:blank");
  await abrirAsesor(page, "", { pj: null });
  // Sin personaje elegido: «¿Quién eres?» (la pestaña vieja «woldrik» ya no existe).
  await expect(page.locator("#wp-quien")).toBeVisible();
  await expect(page.locator("#quien-lista button")).toHaveCount(4);
  // Los campos viejos siguen guardados tal cual (no se borra nada).
  const guardado = await page.evaluate(() => JSON.parse(localStorage.getItem("wowf-chaman-v1")));
  for (const k of ["pj", "skill", "alm", "oro", "diario", "compis", "tablon"]) expect(guardado[k], k).toEqual(ESTADO_VIEJO[k]);
  // sub: todo igual salvo el depósito, que era el viejo defecto (1 plata) y pasa una vez a 1 cobre (Wowhead, 18-11-2026).
  const { dep: _d, depV: _v, ...subGuardado } = guardado.sub;
  const { dep: _d0, ...subViejo } = ESTADO_VIEJO.sub;
  expect(subGuardado).toEqual(subViejo);
  expect(await page.evaluate(() => [S.sub.dep, S.sub.depV])).toEqual([0.01, 2]);

  // Fissel: lo de S.pj, S.skill, almacén, oro y diario.
  await page.locator("#quien-lista button", { hasText: "Fissel Kasteaya" }).click();
  await expect(page.locator("#estas")).toContainText("Estás viendo: Fissel Kasteaya · Chamán");
  await page.locator("#wt-pj").click();
  await expect(page.locator("#f-nivel")).toHaveValue("14");
  await expect(page.locator("#f-rama")).toHaveValue("Restauración"); // «Mejora» era el valor por defecto equivocado
  await expect(page.locator("#pj-nivel-fecha")).toContainText("sin fecha");
  await page.locator("#wt-equipo").click();
  await expect(page.locator("#eq-Arma")).toHaveValue("Hacha vieja");
  await expect(page.locator("#hq-Arma")).toBeChecked();
  await page.locator("#wt-prof").click();
  expect(await page.evaluate(() => ["pr-p1", "pr-s1", "pr-p2", "pr-s2", "pr-pa", "pr-coc", "pr-pes"].map((id) => document.getElementById(id).value)))
    .toEqual(["Minería", "70", "Ingeniería", "50", "60", "11", "96"]);
  await page.locator("#wt-almacen").click();
  await expect(page.locator("#alm-lista")).toContainText("Mineral de cobre");
  await page.locator("#wt-oro").click();
  await expect(page.locator("#oro-lista")).toContainText("apunte viejo");
  await page.locator("#wt-diario").click();
  await expect(page.locator("#diario-lista")).toContainText("entrada vieja del diario");

  // Woldrik: lo de S.compis.woldrik, en las mismas pestañas.
  await page.locator("#estas button").click();
  await page.locator("#quien-lista button", { hasText: "Woldrik Wulf" }).click();
  await expect(page.locator("#estas")).toContainText("Estás viendo: Woldrik Wulf · Pícaro");
  await expect(page).toHaveURL(/#woldrik\/diario$/);
  await page.locator("#wt-pj").click();
  await expect(page.locator("#f-nivel")).toHaveValue("9");
  await expect(page.locator("#f-rama")).toHaveValue("Combate");
  await expect(page.locator("#f-necesita")).toHaveValue("un arma mejor");
  await page.locator("#wt-equipo").click();
  await expect(page.locator("#eq-Pechera")).toHaveValue("Jubón de cuero");
  await page.locator("#wt-prof").click();
  expect(await page.evaluate(() => ["pr-p1", "pr-s1", "pr-p2", "pr-s2", "pr-pa"].map((id) => document.getElementById(id).value)))
    .toEqual(["Desuello", "40", "Peletería", "35", "20"]);
  await page.locator("#wt-almacen").click();
  await expect(page.locator("#alm-lista")).not.toContainText("Mineral de cobre"); // el almacén de Fissel no es suyo

  // Towerbrünnen y Mortem.
  expect(await page.evaluate(() => [S.fichas.tower.nivel, S.fichas.tower.rama, S.fichas.tower.p1, S.fichas.tower.s1, S.fichas.tower.dar, S.fichas.tower.eq.Arma, S.fichas.tower.huecos.Arma]))
    .toEqual([20, "Protección", "Minería", 33, "piedras de afilar", "Maza de dos manos", true]);
  expect(await page.evaluate(() => [S.fichas.mortem.nivel, S.fichas.mortem.rama, S.fichas.mortem.p1, S.fichas.mortem.s2, S.fichas.mortem.coc]))
    .toEqual([18, "Aflicción", "Sastrería", 55, 30]);
  // Hermandad: los cuatro con lo apuntado.
  await page.locator("#wt-hermandad").click();
  const her = await page.locator("#her-resumen").innerText();
  for (const t of ["Fissel Kasteaya", "Woldrik Wulf", "Mortem Freeman", "Towerbrünnen Hightower", "Nivel: 14", "Nivel: 9", "Nivel: 18", "Nivel: 20"]) expect(her).toContain(t);
});

// Consejos por clase (de las guías «Tu personaje»): cada clase los suyos, nunca los del chamán.
const PROPIO = { fissel: "Onda de curación", woldrik: "Misión: posible, pero no probable", mortem: "Aflicción", tower: "Revancha" };
const DE_CHAMAN = ["Onda de curación", "Escudo de agua", "Restauración", "Mejora", "tótem", "Tótem"];
const GUIA = { fissel: "chaman-restauracion", woldrik: "picaro-combate", mortem: "brujo", tower: "guerrero-proteccion" };
const PROPIO_EQ = { fissel: "sanación con hechizos", woldrik: "Lacre de Sylvanas", mortem: "Varita mágica superior", tower: "Bastión de Ruga" };

test("consejos por clase: Hoy, Personaje y Equipo con fuente y enlace a la guía de su clase", async ({ page }) => {
  for (const k of ["fissel", "woldrik", "mortem", "tower"]) {
    await page.goto("about:blank");
    await abrirAsesor(page, `#${k}/hoy`, { pj: null });
    const href = `/mmo/wow-forever/tu-personaje/${GUIA[k]}/`;
    for (const [tab, propio] of [["hoy", PROPIO[k]], ["pj", null], ["equipo", PROPIO_EQ[k]]]) {
      await page.evaluate((t) => showTab(t), tab);
      const caja = page.locator(tab === "hoy" ? "#hoy-lista" : tab === "pj" ? "#pj-clase" : "#equipo-clase");
      const txt = await caja.innerText();
      if (propio) expect(txt, `${k}/${tab}`).toContain(propio);
      expect(txt, `${k}/${tab}`).not.toContain("pendiente.\n"); // ya no sale el «pendiente» de clase sin datos
      expect(txt).not.toContain("todavía no tiene datos con fuente");
      expect(txt, `${k}/${tab}: fuente`).toContain("Consultado el 2026-11-30");
      await expect(caja.locator(`a[href="${href}"]`), `${k}/${tab}: guía`).toHaveCount(1);
      if (k !== "fissel") for (const t of DE_CHAMAN) expect(txt, `chamán en ${k}/${tab}`).not.toContain(t);
    }
    // Personaje: los hitos por nivel de su clase.
    await page.evaluate(() => showTab("pj"));
    await expect(page.locator("#pj-clase")).toContainText("Hitos por nivel");
  }
  // Fissel: sanador (Restauración) y Mejora solo para subir solo.
  await page.goto("about:blank");
  await abrirAsesor(page, "#fissel/hoy", { pj: null });
  await expect(page.locator("#hoy-lista")).toContainText("Tu papel: sanador (Restauración)");
  await expect(page.locator("#hoy-lista")).toContainText("Si subes solo (Mejora)");
  // Próximo hito con el nivel apuntado: Towerbrünnen 23 → 25, Vanguardia.
  await page.goto("about:blank");
  await abrirAsesor(page, "#tower/hoy", { pj: null });
  await page.evaluate(() => { F().nivel = 23; F().nivelF = "2026-11-30"; save(); renderHoy(); });
  await expect(page.locator("#hoy-lista")).toContainText("Nivel 25: te faltan 2 niveles. Llega: Vanguardia");
});

test("¿Quién eres?: las cuatro fichas son iguales y los consejos van por la clase del elegido", async ({ page }) => {
  await page.evaluate(() => localStorage.clear());
  await page.goto("about:blank");
  await abrirAsesor(page, "#mmo-hoy", { pj: null });
  await expect(page.locator("#wp-quien")).toBeVisible(); // pestaña personal sin elegir → «¿Quién eres?»
  const ids = async () => page.evaluate(() => PERSONALES.map((t) => [...document.querySelectorAll("#wp-" + t + " input, #wp-" + t + " select, #wp-" + t + " textarea, #wp-" + t + " button")].map((e) => e.id || e.textContent.trim()).join("|")));
  const porPj = {};
  for (const [k, nombre, clase] of [["fissel", "Fissel Kasteaya", "Chamán"], ["woldrik", "Woldrik Wulf", "Pícaro"], ["mortem", "Mortem Freeman", "Bruja"], ["tower", "Towerbrünnen Hightower", "Guerrero"]]) {
    await page.evaluate(() => showTab("quien"));
    await page.locator("#quien-lista button", { hasText: nombre }).click();
    await expect(page.locator("#estas")).toContainText(`Estás viendo: ${nombre} · ${clase}`);
    await expect(page.locator("#wtabs-quien")).toHaveText(nombre);
    await expect(page.locator("#wp-hoy")).toBeVisible();
    porPj[k] = await ids();
    const hoy = await page.locator("#hoy-lista").innerText();
    expect(hoy, `consejos de ${k}`).toContain(PROPIO[k]);
    if (k !== "fissel") for (const t of DE_CHAMAN) expect(hoy, `consejos de chamán para ${k}`).not.toContain(t);
  }
  // Mismos campos y botones en las pestañas personales de los cuatro.
  expect(porPj.woldrik).toEqual(porPj.fissel);
  expect(porPj.mortem).toEqual(porPj.fissel);
  expect(porPj.tower).toEqual(porPj.fissel);
  // La elección se recuerda y la dirección lleva al personaje.
  await page.goto("about:blank");
  await abrirAsesor(page, "#woldrik/oro", { pj: null });
  await expect(page.locator("#wp-oro")).toBeVisible();
  await expect(page.locator("#estas")).toContainText("Woldrik Wulf");
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem("wowf-chaman-v1")).yo)).toBe("woldrik");
});

test("nivel: se apunta en la ficha con su fecha y Hermandad lo muestra", async ({ page }) => {
  await page.evaluate(() => showTab("pj"));
  await page.fill("#f-nivel", "24");
  await page.locator("#f-nivel").dispatchEvent("change");
  const hoy = await page.evaluate(() => hoyISO());
  await expect(page.locator("#pj-nivel-fecha")).toHaveText(`Nivel 24, apuntado el ${hoy}.`);
  await page.evaluate(() => showTab("hermandad"));
  await expect(page.locator("#her-resumen")).toContainText(`Nivel: 24, apuntado el ${hoy}`);
  await expect(page.locator("#wp-hermandad")).toContainText("lo apuntado en ESTE navegador");
});

test("compartir: «Copiar mi ficha» y «Pegar ficha de un compañero» (valida y pide confirmación)", async ({ page }) => {
  await page.clock.install();
  await abrirAsesor(page, "#woldrik/pj", { pj: null });
  await page.evaluate(() => { Object.assign(F(), { nivel: 24, nivelF: "2026-11-30", p1: "Desuello", s1: 40, alm: { Cobre: 9 } }); F().eq.Arma = "Daga de prueba"; save(); });
  const texto = await page.evaluate(() => textoFicha("woldrik"));
  expect(texto).toContain("La Barbarie · ficha de Woldrik Wulf · nivel 24 (2026-11-30)");
  expect(texto.length).toBeLessThan(2000); // cabe en un mensaje de chat
  expect(texto).not.toContain("Cobre"); // el almacén no viaja
  // En «otro navegador»: Woldrik con datos viejos, Fissel elegido.
  await page.evaluate(() => { S.fichas.woldrik = fichaNorm("woldrik", { nivel: 3 }); S.yo = "fissel"; save(); pintaTodo(); showTab("hermandad"); });
  const boton = page.locator('#wp-hermandad button[onclick^="pegarFichaPrevia"]'); // su texto cambia al armarse
  await page.fill("#pegar-ficha", "hola, esto no es una ficha");
  await boton.click();
  await expect(page.locator("#pegar-msg")).toContainText("No es una ficha del asesor");
  await page.fill("#pegar-ficha", "Mira:\n" + texto);
  await boton.click();
  await expect(page.locator("#pegar-msg")).toContainText("Es la ficha de Woldrik Wulf (nivel 24");
  expect(await page.evaluate(() => S.fichas.woldrik.nivel)).toBe(3); // aún no ha cambiado nada
  await boton.click();
  await expect(page.locator("#pegar-msg")).toContainText("Cargada la ficha de Woldrik Wulf");
  expect(await page.evaluate(() => [S.fichas.woldrik.nivel, S.fichas.woldrik.nivelF, S.fichas.woldrik.p1, S.fichas.woldrik.eq.Arma, S.yo, Object.keys(S.fichas.fissel.alm).length]))
    .toEqual([24, "2026-11-30", "Desuello", "Daga de prueba", "fissel", 0]);
  await expect(page.locator("#her-resumen")).toContainText("Nivel: 24, apuntado el 2026-11-30 (de su ficha copiada el");
});

test("copia: exportar e importar conserva los datos; una copia no válida no cambia nada", async ({ page }) => {
  await page.evaluate(() => { S.tablon = "aviso de prueba"; F().alm = { Cobre: 3 }; save(); showTab("ayuda"); exportar(); });
  const copia = await page.inputValue("#ex-salida");
  await page.evaluate(() => { S.tablon = ""; F().alm = {}; save(); });
  await page.fill("#im-entrada", "{mal");
  await page.evaluate(() => importarAhora());
  expect(await page.locator("#im-msg").innerText()).toContain("no es válida");
  expect(await page.evaluate(() => S.tablon)).toBe("");
  await page.fill("#im-entrada", copia);
  await page.evaluate(() => importarAhora());
  expect(await page.evaluate(() => [S.tablon, F().alm.Cobre])).toEqual(["aviso de prueba", 3]);
});

test("borrar pide dos pulsaciones (y se desarma a los 4 s)", async ({ page }) => {
  // Reloj falso: entre las dos pulsaciones no pasa el tiempo aunque la máquina vaya lenta (antes, con >4 s
  // entre clics, el botón se desarmaba y el test fallaba sin motivo).
  await page.clock.install();
  await abrirAsesor(page);
  await page.evaluate(() => { F().alm = { Cobre: 3, Estaño: 2 }; save(); renderAlm(); showTab("almacen"); });
  const quitar = page.locator("#alm-lista button").first();
  const texto = await quitar.innerText();
  await quitar.click();
  await expect(quitar).toHaveText("¿Seguro? Pulsa otra vez");
  await page.clock.runFor(4100);
  await expect(quitar).toHaveText(texto);
  await quitar.click();
  await expect(quitar).toHaveText("¿Seguro? Pulsa otra vez");
  expect(await page.evaluate(() => Object.keys(F().alm).length)).toBe(2);
  await quitar.click();
  expect(await page.evaluate(() => Object.keys(F().alm).length)).toBe(1);
});

test("enlaces directos: #mmo-subasta abre Comercio", async ({ page }) => {
  await page.goto("about:blank");
  await abrirAsesor(page, "#mmo-subasta");
  await expect(page.locator("#wp-subasta")).toBeVisible();
});

// Las subidas completas incluidas en la web se cargan de datos/*.json (antes iban dentro del HTML).
test("subidas incluidas: llegan todas de datos/, con sus filas", async ({ page }) => {
  const subidas = await page.evaluate(() => AHB.filter((a) => a.src).map((a) => [a.id, Array.isArray(a.d) && a.d.length === a.n]));
  expect(subidas.length).toBeGreaterThanOrEqual(5);
  expect(subidas.filter(([, ok]) => !ok), "subidas sin sus filas").toEqual([]);
  expect(await page.locator("#aviso-datos").innerText()).toBe("");
});

test("subidas incluidas: la de 2026-11-17 18:18 (AH5) da el plan documentado en comercio.md", async ({ page }) => {
  // Fissel con Minería 80, Ingeniería 43 y 25 pl.: 159 pólvoras férreas + 7 puñados de tornillos; sobran 51 cobres.
  expect(await page.evaluate((pr) => {
    Object.assign(F(), pr);
    const P = planCalc(AHB.find((a) => a.id === "s5"));
    return [P.pasos.map((p) => [p.rec.r, p.u]), Math.round(P.inv), Math.round(P.cob), P.resta];
  }, PROFS_FISSEL)).toEqual([[["Pólvora férrea", 159], ["Un puñado de tornillos de cobre", 7]], 2449, 12546, 51]);
});

test("subidas incluidas: si falta una, lo dice y calcula con las demás", async ({ page }) => {
  await page.route("**/asesor/datos/subasta-s1-*.json", (r) => r.fulfill({ status: 404, body: "" }));
  await page.goto("about:blank");
  await page.goto(ASESOR + "#mmo-subasta");
  await expect(page.locator("html")).toHaveAttribute("data-precios", "incompletos");
  await expect(page.locator("#aviso-datos")).toContainText("No se han podido cargar los precios de 1 subida incluida en la web");
  expect(await page.evaluate(() => AHB.map((a) => a.id).includes("s1"))).toBe(false);
  await page.evaluate((pr) => { eligePj("fissel"); Object.assign(F(), pr); planHacer(); }, PROFS_FISSEL);
  await expect(page.locator("#plan-salida")).toContainText("Plan con");
});

test("un error inesperado se avisa en pantalla (una vez) y queda en __errs", async ({ page }) => {
  await page.evaluate(() => { setTimeout(() => { throw new Error("prueba 1"); }); setTimeout(() => { throw new Error("prueba 2"); }); });
  await expect(page.locator("#aviso-error")).toContainText("Algo ha fallado en el asesor");
  await expect(page.locator("#aviso-error")).toContainText("prueba 1");
  await expect.poll(() => page.evaluate(() => window.__errs.length)).toBe(2);
  expect(await page.locator("#aviso-error p").count()).toBe(1);
  // Errores provocados a propósito: se limpian para que afterEach no los cuente.
  page.errores = [];
  await page.evaluate(() => { window.__errs = []; });
});

test("subidas incluidas: si una no responde en 30 s, cuenta como fallida (no se queda en «Cargando»)", async ({ page }) => {
  await page.clock.install();
  await page.route("**/asesor/datos/subasta-s2-*.json", () => {}); // nunca responde
  await page.goto("about:blank");
  await page.goto(ASESOR);
  await expect(page.locator("#aviso-datos")).toContainText("Cargando");
  await page.clock.runFor(31_000);
  await expect(page.locator("html")).toHaveAttribute("data-precios", "incompletos");
  await expect(page.locator("#aviso-datos")).toContainText("No se han podido cargar los precios de 1 subida");
  expect(await page.evaluate(() => AHB.map((a) => a.id).includes("s2"))).toBe(false);
});
