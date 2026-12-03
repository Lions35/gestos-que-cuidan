import { MAPA } from "@/data/recorrido";

/** Superficie del mapa. Con imagen: la muestra sin alterarla. Sin imagen: lienzo neutro provisional. */
export function MapaBase() {
  if (MAPA.imagen) {
    return (
      <img
        src={MAPA.imagen}
        alt="Mapa de San Pedro Apóstol"
        className="block h-full w-full select-none"
        draggable={false}
        fetchPriority="high"
      />
    );
  }
  return (
    <div className="absolute inset-0 bg-paper">
      <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        <defs>
          <pattern id="reticula" width="5" height="5" patternUnits="userSpaceOnUse">
            <path d="M5 0H0V5" fill="none" stroke="var(--grid)" strokeWidth="0.08" />
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#reticula)" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          [ Mapa original pendiente de incorporar ]
        </p>
      </div>
    </div>
  );
}
