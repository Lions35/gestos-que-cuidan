import mapaOriginal from "@/assets/mapa_san_pedro_apostol.png.asset.json";
import a0 from "@/assets/audio_pajaro.m4a.asset.json";
import a1 from "@/assets/sonido_tele_y_ruido_vial.m4a.asset.json";
import a2 from "@/assets/perros_y_esmeril.m4a.asset.json";
import a3 from "@/assets/sonido_tortillas.m4a.asset.json";
import a4 from "@/assets/mz_13_5.m4a.asset.json";
import a5 from "@/assets/callejon_del_sabino_musica.m4a.asset.json";
import a6 from "@/assets/fierro_viejo.m4a.asset.json";
import a7 from "@/assets/calle_de_las_fuentes_sonido_autos.m4a.asset.json";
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

const TEXTO_PROVISIONAL =
  "Texto provisional. Este espacio se reemplazará por la descripción redactada a partir del registro de campo.";
const INTERPRETACION_PROVISIONAL =
  "Interpretación provisional. Aquí se desarrollará la lectura de este gesto en relación con el cuidado, la hospitalidad o la convivencia.";

export const PARADAS: Parada[] = ([
  {
    categoria: "hospitalidad",
    posicion: { x: 0.158, y: 0.569 },
    titulo: "Parada de prueba 01 — Umbral", audio: { url: a0.url, credito: "Grabación de campo: Audio pájaro · ubicación por confirmar" },
  },
  { categoria: "cuidado", posicion: { x: 0.344, y: 0.479 }, titulo: "Parada de prueba 02 — Banqueta", audio: { url: a1.url, credito: "Grabación de campo: Sonido tele y ruido vial · ubicación por confirmar" } },
  { categoria: "convivencia", posicion: { x: 0.423, y: 0.489 }, titulo: "Parada de prueba 03 — Esquina", audio: { url: a2.url, credito: "Grabación de campo: Perros y esmeril · ubicación por confirmar" } },
  { categoria: "cuidado", posicion: { x: 0.432, y: 0.357 }, titulo: "Parada de prueba 04 — Patio", audio: { url: a3.url, credito: "Grabación de campo: Sonido tortillas · ubicación por confirmar" } },
  { categoria: "hospitalidad", posicion: { x: 0.557, y: 0.381 }, titulo: "Parada de prueba 05 — Pasaje", audio: { url: a4.url, credito: "Grabación de campo: Mz 13 5 · ubicación por confirmar" } },
  { categoria: "convivencia", posicion: { x: 0.740, y: 0.475 }, titulo: "Parada de prueba 06 — Patio", audio: { url: a5.url, credito: "Grabación de campo: Callejón del Sabino, música · ubicación por confirmar" } },
  { categoria: "cuidado", posicion: { x: 0.813, y: 0.293 }, titulo: "Parada de prueba 07 — Linderos", audio: { url: a6.url, credito: "Grabación de campo: Fierro viejo · ubicación por confirmar" } },
  { categoria: "hospitalidad", posicion: { x: 0.828, y: 0.188 }, titulo: "Parada de prueba 08 — Atrio", audio: { url: a7.url, credito: "Grabación de campo: Calle de Las Fuentes, sonido autos · ubicación por confirmar" } },
  { categoria: "convivencia", posicion: { x: 0.542, y: 0.277 }, titulo: "Parada de prueba 09 — Andén" },
  { categoria: "cuidado", posicion: { x: 0.267, y: 0.291 }, titulo: "Parada de prueba 10 — Plaza" },
] satisfies Omit<Parada, "id" | "numero" | "pieDeFoto" | "descripcion" | "interpretacion" | "provisional">[]).map((p, i) => ({
  ...p,
  id: `parada-${i + 1}`,
  numero: i + 1,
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
