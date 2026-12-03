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
  imagen: undefined as string | undefined,
  /** Proporción real de la imagen (ancho / alto). */
  ancho: 1600,
  alto: 1100,
  provisional: true,
};

const TEXTO_PROVISIONAL =
  "Texto provisional. Este espacio se reemplazará por la descripción redactada a partir del registro de campo.";
const INTERPRETACION_PROVISIONAL =
  "Interpretación provisional. Aquí se desarrollará la lectura de este gesto en relación con el cuidado, la hospitalidad o la convivencia.";

export const PARADAS: Parada[] = ([
  { numero: 1, categoria: "hospitalidad", posicion: { x: 0.14, y: 0.78 }, titulo: "Parada de prueba 01 — Umbral" },
  { numero: 2, categoria: "cuidado", posicion: { x: 0.3, y: 0.6 }, titulo: "Parada de prueba 02 — Banqueta" },
  { numero: 3, categoria: "convivencia", posicion: { x: 0.45, y: 0.42 }, titulo: "Parada de prueba 03 — Esquina" },
  { numero: 4, categoria: "cuidado", posicion: { x: 0.6, y: 0.5 }, titulo: "Parada de prueba 04 — Patio" },
  { numero: 5, categoria: "hospitalidad", posicion: { x: 0.72, y: 0.3 }, titulo: "Parada de prueba 05 — Atrio" },
  { numero: 6, categoria: "convivencia", posicion: { x: 0.86, y: 0.2 }, titulo: "Parada de prueba 06 — Plaza" },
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
  { x: 0.06, y: 0.86 },
  { x: 0.14, y: 0.78 },
  { x: 0.22, y: 0.72 },
  { x: 0.3, y: 0.6 },
  { x: 0.38, y: 0.5 },
  { x: 0.45, y: 0.42 },
  { x: 0.53, y: 0.47 },
  { x: 0.6, y: 0.5 },
  { x: 0.66, y: 0.38 },
  { x: 0.72, y: 0.3 },
  { x: 0.8, y: 0.26 },
  { x: 0.86, y: 0.2 },
];
