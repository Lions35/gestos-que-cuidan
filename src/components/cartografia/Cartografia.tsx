import { useRef, useState } from "react";
import { TransformComponent, TransformWrapper, type ReactZoomPanPinchRef } from "react-zoom-pan-pinch";
import { Maximize2, Minus, Plus, Volume2, VolumeX } from "lucide-react";
import { AMBIENTE, MAPA, PARADAS, RUTA } from "@/data/recorrido";
import { MapaBase } from "./MapaBase";
import { Ficha } from "./Ficha";

export type Modo = "guiado" | "libre";

type Props = { modoInicial: Modo; onSalir: () => void };

export function Cartografia({ modoInicial, onSalir }: Props) {
  const [modo, setModo] = useState<Modo>(modoInicial);
  const [activa, setActiva] = useState<number | null>(modoInicial === "guiado" ? 0 : null);
  const [visitadas, setVisitadas] = useState<Set<number>>(() => new Set(modoInicial === "guiado" ? [0] : []));
  const [escala, setEscala] = useState(1);
  const [ambiente, setAmbiente] = useState(false);
  const zoom = useRef<ReactZoomPanPinchRef>(null);
  const ambienteRef = useRef<HTMLAudioElement>(null);

  const alternarAmbiente = () => {
    const el = ambienteRef.current;
    if (!el) return;
    if (el.paused) {
      void el
        .play()
        .then(() => setAmbiente(true))
        .catch(() => setAmbiente(false));
    } else {
      el.pause();
      setAmbiente(false);
    }
  };

  const abrir = (i: number) => {
    setActiva(i);
    setVisitadas((v) => new Set(v).add(i));
    const el = document.getElementById(`marcador-${i}`);
    if (el && modo === "guiado") zoom.current?.zoomToElement(el, Math.max(escala, 1.6), 500);
  };
  const cambiarModo = (m: Modo) => {
    setModo(m);
    if (m === "guiado" && activa === null) abrir(0);
  };

  const parada = activa !== null ? PARADAS[activa] : undefined;
  const avance = modo === "guiado" ? (activa ?? 0) + 1 : visitadas.size;
  const ruta = RUTA.map((p) => `${p.x * 100},${p.y * 100}`).join(" ");
  // Progreso de ruta en modo guiado: tramo recorrido hasta la parada activa.
  const finTramo = parada
    ? RUTA.findIndex((p) => p.x === parada.posicion.x && p.y === parada.posicion.y)
    : -1;
  const tramo = RUTA.slice(0, finTramo + 1).map((p) => `${p.x * 100},${p.y * 100}`).join(" ");

  return (
    <div className="fixed inset-0 flex flex-col bg-background">
      {/* Barra superior */}
      <header className="z-20 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-foreground/15 bg-background px-4 py-2.5 md:grid-cols-[1fr_auto_1fr] md:px-6">
        <button onClick={onSalir} className="min-w-0 truncate text-left font-display text-lg tracking-wide hover:text-accent-brand">
          GESTOS QUE CUIDAN
        </button>
        <div role="tablist" aria-label="Modalidad" className="flex border border-foreground/20 font-mono text-[10px] uppercase tracking-[0.15em]">
          {(["guiado", "libre"] as const).map((m) => (
            <button
              key={m}
              role="tab"
              aria-selected={modo === m}
              onClick={() => cambiarModo(m)}
              className={`px-3 py-1.5 ${modo === m ? "bg-foreground text-background" : "hover:bg-paper"}`}
            >
              {m === "guiado" ? "Recorrido guiado" : "Exploración libre"}
            </button>
          ))}
        </div>
        <div className="col-span-2 flex items-center gap-3 md:col-span-1 md:justify-end">
          {AMBIENTE && (
            <button
              onClick={alternarAmbiente}
              aria-label={ambiente ? "Silenciar ambiente del barrio" : "Activar ambiente del barrio"}
              aria-pressed={ambiente}
              className={`shrink-0 border border-foreground/20 p-1.5 hover:text-accent-brand ${
                ambiente ? "border-accent-brand text-accent-brand" : "text-muted-foreground"
              }`}
            >
              {ambiente ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            </button>
          )}
          <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
            {modo === "guiado" ? "Avance" : "Visitadas"} {avance}/{PARADAS.length}
          </span>
          <div className="h-px w-full bg-foreground/15 md:w-32" aria-hidden>
            <div className="h-px bg-accent-brand transition-all duration-500" style={{ width: `${(avance / PARADAS.length) * 100}%` }} />
          </div>
        </div>
      </header>

      <div className="relative min-h-0 flex-1">
        <TransformWrapper
          ref={zoom}
          minScale={1}
          maxScale={6}
          centerOnInit
          wheel={{ step: 0.15 }}
          doubleClick={{ disabled: true }}
          onTransform={(_ref, s) => setEscala(s.scale)}
        >
          <TransformComponent wrapperClass="!h-full !w-full bg-paper" contentClass="!h-full !w-full !flex items-center justify-center">
            <div
              className="relative max-h-full max-w-full"
              style={{ aspectRatio: `${MAPA.ancho} / ${MAPA.alto}`, width: `min(100%, calc((100vh - 7rem) * ${MAPA.ancho / MAPA.alto}))` }}
            >
              <MapaBase />
              <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
                <polyline points={ruta} fill="none" stroke="var(--accent-brand)" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="6 5" vectorEffect="non-scaling-stroke" />
                {modo === "guiado" && tramo && (
                  <polyline points={tramo} fill="none" stroke="var(--accent-brand)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
                )}
              </svg>
              {PARADAS.map((p, i) => {
                const sel = activa === i;
                const vis = visitadas.has(i);
                return (
                  <button
                    key={p.id}
                    id={`marcador-${i}`}
                    onClick={() => abrir(i)}
                    aria-label={`Parada ${p.numero}: ${p.titulo}`}
                    aria-pressed={sel}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${p.posicion.x * 100}%`, top: `${p.posicion.y * 100}%`, transform: `translate(-50%,-50%) scale(${1 / escala})` }}
                  >
                    {sel && <span className="marcador-pulso pointer-events-none absolute inset-0 -z-0 rounded-full border border-accent-brand" />}
                    <span
                      className={`relative flex h-8 w-8 items-center justify-center rounded-full border font-mono text-[11px] transition-colors ${
                        sel
                          ? "border-accent-brand bg-accent-brand text-background"
                          : vis
                            ? "border-accent-brand bg-background text-accent-brand"
                            : "border-foreground bg-background text-foreground hover:border-accent-brand hover:text-accent-brand"
                      }`}
                    >
                      {String(p.numero).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </div>
          </TransformComponent>
        </TransformWrapper>

        {/* Controles de mapa */}
        <div className="absolute bottom-4 left-4 z-10 flex flex-col border border-foreground/20 bg-background">
          <button aria-label="Acercar" onClick={() => zoom.current?.zoomIn(0.5)} className="p-2.5 hover:text-accent-brand"><Plus className="h-4 w-4" /></button>
          <button aria-label="Alejar" onClick={() => zoom.current?.zoomOut(0.5)} className="border-y border-foreground/20 p-2.5 hover:text-accent-brand"><Minus className="h-4 w-4" /></button>
          <button aria-label="Vista general" onClick={() => zoom.current?.resetTransform(400)} className="p-2.5 hover:text-accent-brand"><Maximize2 className="h-4 w-4" /></button>
        </div>
        <div className="pointer-events-none absolute bottom-4 right-4 z-10 hidden font-mono text-[10px] uppercase leading-relaxed tracking-[0.15em] text-muted-foreground md:block">
          San Pedro Apóstol · CDMX<br />
          {MAPA.provisional ? "Base cartográfica provisional" : "Cartografía base"}
        </div>

        {parada && activa !== null && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex max-h-[70%] p-3 md:inset-y-0 md:left-auto md:right-0 md:max-h-none md:w-[400px] md:p-4">
            <Ficha
              parada={parada}
              onCerrar={() => setActiva(null)}
              onAnterior={() => abrir(Math.max(0, activa - 1))}
              onSiguiente={() => abrir(Math.min(PARADAS.length - 1, activa + 1))}
            />
          </div>
        )}
      </div>
      {AMBIENTE && <audio ref={ambienteRef} src={AMBIENTE.url} loop preload="none" hidden />}
    </div>
  );
}
