import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { CATEGORIAS, PARADAS, type Parada } from "@/data/recorrido";
import { AudioPendiente, ReproductorAudio } from "./ReproductorAudio";

type Props = {
  parada: Parada;
  onCerrar: () => void;
  onAnterior: () => void;
  onSiguiente: () => void;
};

export function Ficha({ parada, onCerrar, onAnterior, onSiguiente }: Props) {
  const total = PARADAS.length;
  const esPrimera = parada.numero === 1;
  const esUltima = parada.numero === total;
  return (
    <aside
      aria-label={`Ficha de observación ${parada.numero}`}
      className="ficha-entrada pointer-events-auto flex max-h-full flex-col overflow-hidden border border-foreground/15 bg-background"
    >
      <header className="flex items-center justify-between border-b border-foreground/15 px-5 py-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em]">
          Parada <span className="text-accent-brand">{String(parada.numero).padStart(2, "0")}</span> / {String(total).padStart(2, "0")}
        </span>
        <button onClick={onCerrar} aria-label="Cerrar ficha" className="p-1 hover:text-accent-brand">
          <X className="h-4 w-4" />
        </button>
      </header>
      <div className="overflow-y-auto">
        <figure className="border-b border-foreground/15">
          {parada.fotografia ? (
            <img src={parada.fotografia} alt={parada.pieDeFoto} className="aspect-[4/3] w-full object-cover grayscale-[20%]" />
          ) : (
            <div className="relative flex aspect-[4/3] w-full items-center justify-center bg-paper">
              <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden>
                <line x1="0" y1="0" x2="100" y2="100" stroke="var(--grid)" strokeWidth="0.3" vectorEffect="non-scaling-stroke" />
                <line x1="100" y1="0" x2="0" y2="100" stroke="var(--grid)" strokeWidth="0.3" vectorEffect="non-scaling-stroke" />
              </svg>
              <span className="relative bg-paper px-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                Fotografía pendiente
              </span>
            </div>
          )}
          <figcaption className="px-5 py-2 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
            {parada.pieDeFoto}
          </figcaption>
        </figure>
        <div className="space-y-5 px-5 py-5">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 bg-accent-brand" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              {CATEGORIAS[parada.categoria]}
            </span>
            {parada.provisional && (
              <span className="ml-auto border border-accent-brand px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-accent-brand">
                Provisional
              </span>
            )}
          </div>
          <h2 className="font-display text-3xl leading-tight">{parada.titulo}</h2>
          <section>
            <h3 className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Actividad observada</h3>
            <p className="text-sm leading-relaxed">{parada.descripcion}</p>
          </section>
          <section>
            <h3 className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Interpretación</h3>
            <p className="text-sm leading-relaxed">{parada.interpretacion}</p>
          </section>
          {parada.audio ? <ReproductorAudio audio={parada.audio} /> : <AudioPendiente />}
        </div>
      </div>
      <footer className="grid grid-cols-2 border-t border-foreground/15">
        <button
          onClick={onAnterior}
          disabled={esPrimera}
          className="flex items-center gap-2 border-r border-foreground/15 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.15em] hover:bg-paper disabled:opacity-30"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Anterior
        </button>
        <button
          onClick={onSiguiente}
          disabled={esUltima}
          className="flex items-center justify-end gap-2 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.15em] hover:bg-paper disabled:opacity-30"
        >
          Siguiente <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </footer>
    </aside>
  );
}
