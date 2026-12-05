import type { Modo } from "@/components/cartografia/Cartografia";

export type PantallaEntrada = "portada" | "introduccion" | "cartografia";
export type EstadoEntrada = { pantalla: PantallaEntrada; modo: Modo | null };

export const PORTADA: EstadoEntrada = { pantalla: "portada", modo: null };

export function abrirIntroduccion(modo: Modo): EstadoEntrada {
  return { pantalla: "introduccion", modo };
}

export function entrarCartografia(estado: EstadoEntrada): EstadoEntrada {
  if (!estado.modo) return PORTADA;
  return { pantalla: "cartografia", modo: estado.modo };
}
