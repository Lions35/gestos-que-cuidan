import mapaOriginal from "@/assets/mapa_san_pedro_apostol.png.asset.json";
import paradasJson from "./paradas.json";
import ambientePrueba from "@/assets/ambiente_prueba.mp3.asset.json";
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

/** Grabación de campo asociada a una parada. */
export type AudioDeCampo = {
  /** URL del archivo de audio. */
  url: string;
  /** Procedencia o nota del registro; se muestra bajo el reproductor. */
  credito?: string;
};

export type Parada = {
  id: string;
  numero: number;
  titulo: string;
  categoria: Categoria;
  posicion: Punto;
  /** URL de la fotografía de campo; omitir mientras no exista. */
  fotografia?: string;
  /** Grabación de campo; omitir mientras no exista. */
  audio?: AudioDeCampo;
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

/**
 * Sonido de fondo que suena mientras se explora la cartografía.
 * Poner `undefined` para ocultar el botón de ambiente.
 */
export const AMBIENTE: AudioDeCampo | undefined = {
  url: ambientePrueba.url,
  credito: "Ruido de fondo sintetizado · no es una grabación de campo",
};

/** Posición de cada parada sobre el mapa, por número. El contenido vive en paradas.json. */
const POSICIONES: Record<number, Punto> = {
  1: { x: 0.158, y: 0.569 },
  2: { x: 0.344, y: 0.479 },
  3: { x: 0.423, y: 0.489 },
  4: { x: 0.432, y: 0.357 },
  5: { x: 0.557, y: 0.381 },
  6: { x: 0.740, y: 0.475 },
  7: { x: 0.813, y: 0.293 },
  8: { x: 0.828, y: 0.188 },
  9: { x: 0.542, y: 0.277 },
  10: { x: 0.267, y: 0.291 },
};

type RegistroParada = {
  numero: number;
  titulo: string;
  categoria: Categoria;
  actividad: string;
  interpretacion: string;
  foto: string;
  audio: string;
};

export const PARADAS: Parada[] = (paradasJson as RegistroParada[])
  .slice()
  .sort((a, b) => a.numero - b.numero)
  .map((r) => ({
    id: `parada-${r.numero}`,
    numero: r.numero,
    titulo: r.titulo,
    categoria: r.categoria,
    posicion: POSICIONES[r.numero] ?? { x: 0.5, y: 0.5 },
    ...(r.foto.trim() ? { fotografia: r.foto.trim() } : {}),
    ...(r.audio.trim() ? { audio: { url: r.audio.trim() } } : {}),
    pieDeFoto: r.foto.trim() ? r.titulo : "Fotografía de campo pendiente",
    descripcion: r.actividad,
    interpretacion: r.interpretacion,
    provisional: true,
  }));

/**
 * Trazado de la ruta: lista de puntos relativos. Por defecto pasa por las paradas;
 * se pueden añadir vértices intermedios para seguir las calles del mapa.
 */
export const RUTA: Punto[] = [
  { x: 0.158, y: 0.569 },
  { x: 0.192, y: 0.575 },
  { x: 0.216, y: 0.430 },
  { x: 0.344, y: 0.479 },
  { x: 0.382, y: 0.503 },
  { x: 0.375, y: 0.562 },
  { x: 0.392, y: 0.573 },
  { x: 0.423, y: 0.489 },
  { x: 0.438, y: 0.399 },
  { x: 0.432, y: 0.357 },
  { x: 0.557, y: 0.381 },
  { x: 0.740, y: 0.475 },
  { x: 0.753, y: 0.475 },
  { x: 0.813, y: 0.293 },
  { x: 0.828, y: 0.188 },
  { x: 0.689, y: 0.186 },
  { x: 0.685, y: 0.265 },
  { x: 0.542, y: 0.277 },
  { x: 0.454, y: 0.268 },
  { x: 0.381, y: 0.258 },
  { x: 0.322, y: 0.277 },
  { x: 0.267, y: 0.291 },
];
