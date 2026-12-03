import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2 } from "lucide-react";
import type { AudioDeCampo } from "@/data/recorrido";

const formato = (s: number) => {
  if (!Number.isFinite(s) || s < 0) return "0:00";
  const m = Math.floor(s / 60);
  const r = Math.floor(s % 60);
  return `${m}:${String(r).padStart(2, "0")}`;
};

/** Reproductor de la grabación de campo de una parada. */
export function ReproductorAudio({ audio }: { audio: AudioDeCampo }) {
  const ref = useRef<HTMLAudioElement>(null);
  const [sonando, setSonando] = useState(false);
  const [t, setT] = useState(0);
  const [dur, setDur] = useState(0);

  // Al cambiar de parada, detener y reiniciar la grabación anterior.
  useEffect(() => {
    const el = ref.current;
    setSonando(false);
    setT(0);
    setDur(0);
    if (el) {
      el.pause();
      el.currentTime = 0;
    }
  }, [audio.url]);

  const alternar = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) {
      void el
        .play()
        .then(() => setSonando(true))
        .catch(() => setSonando(false));
    } else {
      el.pause();
      setSonando(false);
    }
  };

  const buscar = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const total = el.duration || dur;
    if (!Number.isFinite(total) || total <= 0) return;
    const caja = e.currentTarget.getBoundingClientRect();
    const r = Math.min(1, Math.max(0, (e.clientX - caja.left) / caja.width));
    el.currentTime = r * total;
    setT(el.currentTime);
  };

  return (
    <div className="border border-foreground/15">
      <div className="flex items-center gap-3 px-3 py-2.5">
        <button
          onClick={alternar}
          aria-label={sonando ? "Pausar audio de campo" : "Reproducir audio de campo"}
          className="flex h-8 w-8 shrink-0 items-center justify-center border border-accent-brand text-accent-brand hover:bg-accent-brand hover:text-background"
        >
          {sonando ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 translate-x-[1px]" />}
        </button>
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-baseline justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
            <span className="truncate">Audio de campo</span>
            <span className="shrink-0 tabular-nums">
              {formato(t)} / {formato(dur)}
            </span>
          </div>
          <button
            type="button"
            onClick={buscar}
            aria-label="Buscar dentro del audio"
            className="block h-1.5 w-full cursor-pointer bg-foreground/10"
          >
            <span className="block h-full bg-accent-brand" style={{ width: `${dur ? (t / dur) * 100 : 0}%` }} />
          </button>
        </div>
      </div>
      {audio.credito && (
        <p className="border-t border-foreground/15 px-3 py-1.5 font-mono text-[9px] uppercase leading-relaxed tracking-[0.15em] text-muted-foreground">
          {audio.credito}
        </p>
      )}
      <audio
        ref={ref}
        src={audio.url}
        preload="metadata"
        hidden
        onLoadedMetadata={(e) => setDur(e.currentTarget.duration)}
        onTimeUpdate={(e) => setT(e.currentTarget.currentTime)}
        onEnded={() => setSonando(false)}
      />
    </div>
  );
}

/** Marca de que la grabación de esta parada todavía no existe. */
export function AudioPendiente() {
  return (
    <div className="flex items-center gap-2 border border-dashed border-foreground/20 px-3 py-2.5">
      <Volume2 className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
      <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
        Audio de campo pendiente
      </span>
    </div>
  );
}
