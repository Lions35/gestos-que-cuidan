import { describe, expect, it } from "vitest";
import { abrirIntroduccion, entrarCartografia, PORTADA } from "@/lib/navegacion-entrada";

describe("Orden de entrada", () => {
  it("abre directamente en la portada, sin modo de mapa elegido", () => {
    expect(PORTADA).toEqual({ pantalla: "portada", modo: null });
  });

  it("Iniciar recorrido pasa por la introducción y entra en modo guiado", () => {
    const introduccion = abrirIntroduccion("guiado");

    expect(introduccion).toEqual({ pantalla: "introduccion", modo: "guiado" });
    expect(entrarCartografia(introduccion)).toEqual({ pantalla: "cartografia", modo: "guiado" });
  });

  it("Explorar cartografía pasa por la introducción y entra en modo libre", () => {
    const introduccion = abrirIntroduccion("libre");

    expect(introduccion).toEqual({ pantalla: "introduccion", modo: "libre" });
    expect(entrarCartografia(introduccion)).toEqual({ pantalla: "cartografia", modo: "libre" });
  });

  it("permite reproducir la introducción cada vez que se elige un modo", () => {
    const primera = abrirIntroduccion("guiado");
    const segunda = abrirIntroduccion("libre");

    expect(primera.pantalla).toBe("introduccion");
    expect(segunda.pantalla).toBe("introduccion");
    expect(segunda.modo).toBe("libre");
  });
});
