import { describe, expect, it } from "vitest";
import { debeMostrarIntro } from "@/lib/intro-visita";

function almacenDePrueba() {
  const valores = new Map<string, string>();
  return {
    getItem: (clave: string) => valores.get(clave) ?? null,
    setItem: (clave: string, valor: string) => valores.set(clave, valor),
  };
}

describe("Introducción por visita", () => {
  it("se muestra en la primera apertura y no en las siguientes de la misma visita", () => {
    const almacen = almacenDePrueba();

    expect(debeMostrarIntro(almacen)).toBe(true);
    expect(debeMostrarIntro(almacen)).toBe(false);
    expect(debeMostrarIntro(almacen)).toBe(false);
  });
});
