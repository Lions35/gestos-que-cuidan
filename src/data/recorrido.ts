import mapaOriginal from "@/assets/mapa_san_pedro_apostol.png.asset.json";
/**
 * Datos editables de la cartografía.
 * Coordenadas: fracciones relativas (0–1) del ancho (x) y alto (y) de la imagen del mapa,
 * para que marcadores y ruta conserven su posición a cualquier tamaño de pantalla.
 */

export type Categoria = "cuidado" | "hospitalidad" | "convivencia";

export const CATEGORIAS: Record<Categoria, string> = {
  cuidado: "Cuidado",
  hospitalidad: "Hospitalidad",
  convivencia: "Convivencia",
};

export type Punto = { x: number; y: number };

export type Parada = {
  id: string;
  numero: number;
  titulo: string;
  categoria: Categoria;
  posicion: Punto;
  /** URL de la fotografía de campo; omitir mientras no exista. */
  fotografia?: string;
  pieDeFoto: string;
  descripcion: string;
  interpretacion: string;
  provisional: boolean;
};

export const MAPA = {
  /** Sustituir por la URL del mapa original de San Pedro Apóstol. */
  imagen: mapaOriginal.url as string | undefined,
  /** Proporción real de la imagen (ancho / alto). */
  ancho: 4096,
  alto: 3192,
  provisional: false,
};

const TEXTO_PROVISIONAL =
  "Texto provisional. Este espacio se reemplazará por la descripción redactada a partir del registro de campo.";
const INTERPRETACION_PROVISIONAL =
  "Interpretación provisional. Aquí se desarrollará la lectura de este gesto en relación con el cuidado, la hospitalidad o la convivencia.";

export const PARADAS: Parada[] = ([
  { numero: 1, categoria: "hospitalidad", posicion: { x: 0.189, y: 0.575 }, titulo: "Parada de prueba 01 — Umbral" },
  { numero: 2, categoria: "cuidado", posicion: { x: 0.293, y: 0.359 }, titulo: "Parada de prueba 02 — Banqueta" },
  { numero: 3, categoria: "convivencia", posicion: { x: 0.454, y: 0.368 }, titulo: "Parada de prueba 03 — Esquina" },
  { numero: 4, categoria: "cuidado", posicion: { x: 0.736, y: 0.481 }, titulo: "Parada de prueba 04 — Patio" },
  { numero: 5, categoria: "hospitalidad", posicion: { x: 0.645, y: 0.556 }, titulo: "Parada de prueba 05 — Atrio" },
  { numero: 6, categoria: "convivencia", posicion: { x: 0.527, y: 0.562 }, titulo: "Parada de prueba 06 — Plaza" },
] satisfies Omit<Parada, "id" | "pieDeFoto" | "descripcion" | "interpretacion" | "provisional">[]).map((p) => ({
  ...p,
  id: `parada-${p.numero}`,
  pieDeFoto: "Fotografía de campo pendiente",
  descripcion: TEXTO_PROVISIONAL,
  interpretacion: INTERPRETACION_PROVISIONAL,
  provisional: true,
}));

/**
 * Trazado de la ruta: lista de puntos relativos. Por defecto pasa por las paradas;
 * se pueden añadir vértices intermedios para seguir las calles del mapa.
 */
export const RUTA: Punto[] = [
  { x: 0.189, y: 0.575 },
  { x: 0.220, y: 0.470 },
  { x: 0.245, y: 0.371 },
  { x: 0.293, y: 0.359 },
  { x: 0.381, y: 0.362 },
  { x: 0.454, y: 0.368 },
  { x: 0.513, y: 0.374 },
  { x: 0.608, y: 0.414 },
  { x: 0.736, y: 0.481 },
  { x: 0.707, y: 0.602 },
  { x: 0.645, y: 0.556 },
  { x: 0.586, y: 0.556 },
  { x: 0.527, y: 0.562 },
];
