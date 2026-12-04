const CLAVE_INTRO = "gestos-que-cuidan:introduccion-vista";

type AlmacenDeVisita = Pick<Storage, "getItem" | "setItem">;

/** Registra la primera presentación; la intro no vuelve a mostrarse en esta visita. */
export function debeMostrarIntro(almacen: AlmacenDeVisita): boolean {
  if (almacen.getItem(CLAVE_INTRO) === "1") return false;
  almacen.setItem(CLAVE_INTRO, "1");
  return true;
}
