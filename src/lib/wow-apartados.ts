/**
 * Apartados de la sección WoW Forever de La Barbarie (MMO 1/6, 2026-11-30).
 * Sin imports de Astro: lo usan el esquema (content.config.ts) y las páginas.
 * Orden de la portada (proyecto/docs/mmo/CONTEXTO-TARJETAS.md §1): «Empieza aquí»
 * arriba, junto al asesor; luego los bloques; al final, Calendario y La hermandad
 * (la hermandad vive en la portada, no es un apartado con guías).
 * Ningún id puede ser «guias» ni «asesor» (rutas que ya existen).
 */
export const IDS_APARTADOS_WOW = [
  "empieza-aqui",
  "tu-personaje",
  "subir-de-nivel",
  "mazmorras-y-bandas",
  "profesiones-y-oro",
  "accesorios",
  "rol-en-azeroth",
  "calendario",
] as const;

export type IdApartadoWow = (typeof IDS_APARTADOS_WOW)[number];

export interface ApartadoWow {
  id: IdApartadoWow;
  titulo: string;
  /** Qué hay (o habrá) dentro, en una o dos frases. */
  texto: string;
  /** Lo que llegará mientras no hay guías: se enseña sin enlaces. */
  previsto: string[];
}

export const APARTADOS: Record<IdApartadoWow, ApartadoWow> = {
  "empieza-aqui": {
    id: "empieza-aqui",
    titulo: "Empieza aquí",
    texto: "Para quien llega nuevo o vuelve después de años: qué es WoW Forever, cómo se entra y las palabras que usa todo el mundo.",
    previsto: ["Qué es WoW Forever", "Instalar y entrar", "Crear un personaje de la Horda", "La pantalla y los controles", "Chat, canales y hermandad", "Glosario"],
  },
  "tu-personaje": {
    id: "tu-personaje",
    titulo: "Tu personaje",
    texto: "Una guía corta por clase de los miembros: talentos, qué pulsar y en qué orden, atributos y equipo por tramos.",
    previsto: ["Chamán sanador (Restauración)", "Pícaro de Combate", "Brujo", "Guerrero tanque (Protección)"],
  },
  "subir-de-nivel": {
    id: "subir-de-nivel",
    titulo: "Subir de nivel",
    texto: "La ruta de zonas de la Horda por tramos y las mazmorras de cada tramo. Primero del 20 al 40, que es donde estamos.",
    previsto: ["Ruta del 20 al 30", "Ruta del 30 al 40", "Ruta del 40 al 60"],
  },
  "mazmorras-y-bandas": {
    id: "mazmorras-y-bandas",
    titulo: "Mazmorras y bandas",
    texto: "Una ficha por mazmorra: nivel, dónde está, cómo llegar, jefes y misiones que conviene llevar. Y las bandas, con lo que piden.",
    previsto: ["Fichas de las mazmorras del 20 al 40"],
  },
  "profesiones-y-oro": {
    id: "profesiones-y-oro",
    titulo: "Profesiones y oro",
    texto: "Las guías de cada profesión, cómo ganar oro sin agobios y cómo usar la subasta, enlazado con el asesor.",
    previsto: ["Ganar oro sin agobios", "La subasta, paso a paso"],
  },
  accesorios: {
    id: "accesorios",
    titulo: "Accesorios",
    texto: "Complementos (addons) que ayudan de verdad, cómo se instalan y qué permite el juego.",
    previsto: ["Qué complementos permite Forever", "Instalar un complemento", "Los que usamos"],
  },
  "rol-en-azeroth": {
    id: "rol-en-azeroth",
    titulo: "Rol en Azeroth",
    texto: "La historia de la Horda en corto, normas básicas para rolear en el juego e ideas para dar vida al personaje.",
    previsto: ["La Horda en cinco minutos", "Normas de rol en el juego", "Ideas para tu personaje"],
  },
  calendario: {
    id: "calendario",
    titulo: "Calendario",
    texto: "Parches, apertura de bandas, eventos del juego y quedadas de la hermandad.",
    previsto: ["Fechas del juego", "Quedadas de la hermandad"],
  },
};

/** Ruta del apartado y de una guía (terminan en barra, como el resto del sitio generado). */
export const hrefApartadoWow = (id: IdApartadoWow) => `/mmo/wow-forever/${id}/`;
export const hrefGuiaWow = (apartado: IdApartadoWow, slug: string) => `/mmo/wow-forever/${apartado}/${slug}/`;
