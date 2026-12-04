import { useCallback, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { GloboIntro } from "./GloboIntro";

export function Introduccion({ onEntrar }: { onEntrar: () => void }) {
  const [listo, setListo] = useState(false);
  const [saliendo, setSaliendo] = useState(false);
  const temporizador = useRef<number | null>(null);
  const terminar = useCallback(() => setListo(true), []);

  const salir = () => {
    if (saliendo) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onEntrar();
      return;
    }
    setSaliendo(true);
    temporizador.current = window.setTimeout(onEntrar, 650);
  };

  return (
    <main
      className={`intro-transicion fixed inset-0 z-50 flex min-h-screen flex-col overflow-hidden bg-background transition-opacity duration-700 ${
        saliendo ? "opacity-0" : "opacity-100"
      }`}
      aria-label="Introducción a Gestos que cuidan"
      onTransitionEnd={(evento) => {
        if (saliendo && evento.propertyName === "opacity" && temporizador.current !== null) {
          window.clearTimeout(temporizador.current);
          temporizador.current = null;
          onEntrar();
        }
      }}
    >
      <header className="relative z-10 flex justify-center px-6 pb-2 pt-12 text-center md:pt-8">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-foreground">Gestos que cuidan</p>
      </header>

      <button
        type="button"
        onClick={salir}
        className="absolute right-4 top-4 z-20 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground underline decoration-foreground/25 underline-offset-4 transition-colors hover:text-foreground md:right-8 md:top-7 md:text-[10px]"
      >
        Saltar introducción
      </button>

      <div className="relative min-h-0 flex-1">
        <GloboIntro onTerminar={terminar} />
      </div>

      <section
        aria-hidden={!listo}
        className={`intro-transicion relative z-10 mx-auto flex min-h-40 w-full max-w-2xl flex-col items-center justify-center px-6 pb-16 text-center transition-opacity duration-700 md:min-h-44 md:pb-14 ${
          listo ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <p className="font-display text-xl leading-snug text-foreground md:text-2xl">
          San Pedro Apóstol, Tlalpan, Ciudad de México
          <span className="mt-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground md:text-[11px]">
            19°17′43″ N · 99°10′21″ O
          </span>
        </p>
        <button
          type="button"
          disabled={!listo}
          tabIndex={listo ? 0 : -1}
          onClick={salir}
          className="mt-6 flex min-w-40 items-center justify-between gap-8 bg-accent-brand px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-background transition-opacity hover:opacity-90 disabled:opacity-0"
        >
          Entrar <ArrowRight className="h-3.5 w-3.5" aria-hidden />
        </button>
      </section>

      <footer className="pointer-events-none absolute inset-x-0 bottom-5 z-10 px-6 text-center font-mono text-[8px] uppercase leading-relaxed tracking-[0.12em] text-muted-foreground md:text-[9px]">
        Concurso de Confluencias Urbanas de Rogelio Salmona
      </footer>
    </main>
  );
}
