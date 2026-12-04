import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Cartografia, type Modo } from "@/components/cartografia/Cartografia";
import { Introduccion } from "@/components/introduccion/Introduccion";
import { PARADAS } from "@/data/recorrido";
import { debeMostrarIntro } from "@/lib/intro-visita";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Gestos que cuidan — San Pedro Apóstol, CDMX" },
      { name: "description", content: "Cartografía narrativa del barrio San Pedro Apóstol: una deriva para descubrir gestos de cuidado, hospitalidad y convivencia." },
      { property: "og:title", content: "Gestos que cuidan" },
      { property: "og:description", content: "Una deriva para descubrir el territorio. San Pedro Apóstol, Ciudad de México." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [modo, setModo] = useState<Modo | null>(null);
  const [intro, setIntro] = useState(true);
  const visitaRevisada = useRef(false);

  useEffect(() => {
    if (visitaRevisada.current) return;
    visitaRevisada.current = true;
    try {
      setIntro(debeMostrarIntro(sessionStorage));
    } catch {
      setIntro(true);
    }
  }, []);

  if (intro) return <Introduccion onEntrar={() => setIntro(false)} />;
  if (modo) return <Cartografia modoInicial={modo} onSalir={() => setModo(null)} />;

  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <pattern id="r" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M48 0H0V48" fill="none" stroke="var(--grid)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#r)" />
      </svg>
      <div className="relative mx-auto grid min-h-screen max-w-6xl grid-rows-[auto_1fr_auto] px-6 py-6 md:px-10 md:py-10">
        <div className="flex justify-between border-b border-foreground/20 pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          <span>Cartografía narrativa</span>
          <span>19°17′43″ N · 99°10′21″ O</span>
        </div>
        <div className="grid content-center gap-10 py-12 md:grid-cols-12">
          <div className="md:col-span-8">
            <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.25em] text-accent-brand">San Pedro Apóstol, Ciudad de México</p>
            <h1 className="font-display text-[clamp(3.2rem,10vw,8.5rem)] leading-[0.88] tracking-tight">
              GESTOS<br />QUE CUIDAN
            </h1>
            <p className="mt-6 font-display text-2xl italic text-muted-foreground md:text-3xl">Una deriva para descubrir el territorio.</p>
          </div>
          <div className="flex flex-col justify-end gap-8 md:col-span-4">
            <p className="text-sm leading-relaxed">
              Este recorrido registra los gestos cotidianos con los que el barrio se sostiene: una silla afuera de la puerta, una banqueta barrida, una esquina donde alguien espera.
              A través de fotografías, observaciones y notas de campo, la cartografía propone leer el espacio urbano desde el cuidado, la hospitalidad y la convivencia.
            </p>
            <div className="flex flex-col gap-3">
              <button onClick={() => setModo("guiado")} className="flex items-center justify-between bg-accent-brand px-5 py-4 font-mono text-xs uppercase tracking-[0.2em] text-background transition-opacity hover:opacity-90">
                Iniciar recorrido <span aria-hidden>→</span>
              </button>
              <button onClick={() => setModo("libre")} className="flex items-center justify-between border border-foreground px-5 py-4 font-mono text-xs uppercase tracking-[0.2em] hover:bg-foreground hover:text-background">
                Explorar cartografía <span aria-hidden>↗</span>
              </button>
            </div>
          </div>
        </div>
        <div className="flex justify-between border-t border-foreground/20 pt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          <span>{PARADAS.length} puntos de observación</span>
          <span>Investigación arquitectónica y urbana</span>
        </div>
      </div>
    </main>
  );
}
