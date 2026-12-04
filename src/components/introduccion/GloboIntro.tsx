import { useEffect, useRef } from "react";
import { geoDistance, geoGraticule10, geoOrthographic, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { GeometryObject, Topology } from "topojson-specification";
import datosContinentes from "@/data/land-110m.json";

const UBICACION: [number, number] = [-99.1726, 19.2952];
const ROTACION_FINAL: [number, number] = [99.1726, -19.2952];
const ROTACION_INICIAL: [number, number] = [-25, -8];
const ROTACION_INTERMEDIA: [number, number] = [-5, -12];
const ZOOM_FINAL = 5.5;
const CONTINENTES = feature(
  datosContinentes as unknown as Topology,
  datosContinentes.objects.land as unknown as GeometryObject,
);
const REJILLA = geoGraticule10();

const suavizar = (valor: number) => {
  const t = Math.min(1, Math.max(0, valor));
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};

const interpolar = (inicio: number, fin: number, avance: number) => inicio + (fin - inicio) * avance;

export function GloboIntro({ onTerminar }: { onTerminar: () => void }) {
  const lienzoRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const lienzo = lienzoRef.current;
    const contexto = lienzo?.getContext("2d");
    if (!lienzo || !contexto) {
      onTerminar();
      return;
    }

    const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const proyeccion = geoOrthographic().clipAngle(90).precision(0.6);
    const trazo = geoPath(proyeccion, contexto);
    let ancho = 0;
    let alto = 0;
    let radioBase = 1;
    let rotacion: [number, number] = [...ROTACION_INICIAL];
    let factorZoom = 1;
    let cuadro = 0;
    let terminado = false;

    const dibujar = () => {
      if (!ancho || !alto) return;
      proyeccion.translate([ancho / 2, alto / 2]).rotate(rotacion).scale(radioBase * factorZoom);
      contexto.clearRect(0, 0, ancho, alto);

      const estilos = getComputedStyle(lienzo);
      const fondo = estilos.getPropertyValue("--background").trim();
      const tinta = estilos.getPropertyValue("--muted-foreground").trim();
      const acento = estilos.getPropertyValue("--accent-brand").trim();

      contexto.beginPath();
      trazo({ type: "Sphere" });
      contexto.fillStyle = fondo;
      contexto.fill();
      contexto.strokeStyle = tinta;
      contexto.globalAlpha = 0.45;
      contexto.lineWidth = 1;
      contexto.stroke();

      contexto.beginPath();
      trazo(REJILLA);
      contexto.globalAlpha = 0.14;
      contexto.lineWidth = 0.55;
      contexto.stroke();

      contexto.beginPath();
      trazo(CONTINENTES);
      contexto.globalAlpha = 0.72;
      contexto.lineWidth = 0.8;
      contexto.stroke();
      contexto.globalAlpha = 1;

      const centro: [number, number] = [-rotacion[0], -rotacion[1]];
      const punto = proyeccion(UBICACION);
      if (punto && geoDistance(UBICACION, centro) <= Math.PI / 2) {
        contexto.beginPath();
        contexto.arc(punto[0], punto[1], 10, 0, Math.PI * 2);
        contexto.strokeStyle = acento;
        contexto.lineWidth = 1;
        contexto.stroke();
        contexto.beginPath();
        contexto.arc(punto[0], punto[1], 3.5, 0, Math.PI * 2);
        contexto.fillStyle = acento;
        contexto.fill();
      }
    };

    const dimensionar = () => {
      const caja = lienzo.getBoundingClientRect();
      ancho = caja.width;
      alto = caja.height;
      const densidad = Math.min(window.devicePixelRatio || 1, 2);
      lienzo.width = Math.round(ancho * densidad);
      lienzo.height = Math.round(alto * densidad);
      contexto.setTransform(densidad, 0, 0, densidad, 0, 0);
      radioBase = Math.min(ancho, alto) * (ancho < 640 ? 0.36 : 0.32);
      dibujar();
    };

    const observador = new ResizeObserver(dimensionar);
    observador.observe(lienzo);
    dimensionar();

    if (reducirMovimiento) {
      rotacion = [...ROTACION_FINAL];
      factorZoom = ZOOM_FINAL;
      dibujar();
      onTerminar();
      return () => observador.disconnect();
    }

    const animar = (tiempo: number) => {
      if (!terminado) {
        terminado = true;
        cuadro = requestAnimationFrame(animar);
        return;
      }
      const transcurrido = tiempo - inicio;
      if (transcurrido < 2400) {
        const avance = suavizar(transcurrido / 2400);
        rotacion = [
          interpolar(ROTACION_INICIAL[0], ROTACION_INTERMEDIA[0], avance),
          interpolar(ROTACION_INICIAL[1], ROTACION_INTERMEDIA[1], avance),
        ];
      } else if (transcurrido < 4400) {
        const avance = suavizar((transcurrido - 2400) / 2000);
        rotacion = [
          interpolar(ROTACION_INTERMEDIA[0], ROTACION_FINAL[0], avance),
          interpolar(ROTACION_INTERMEDIA[1], ROTACION_FINAL[1], avance),
        ];
        factorZoom = interpolar(1, 1.3, avance);
      } else {
        const avance = suavizar((transcurrido - 4400) / 2000);
        rotacion = [...ROTACION_FINAL];
        factorZoom = interpolar(1.3, ZOOM_FINAL, avance);
      }
      dibujar();
      if (transcurrido >= 6400) onTerminar();
      else cuadro = requestAnimationFrame(animar);
    };

    const inicio = performance.now();
    cuadro = requestAnimationFrame(animar);

    return () => {
      terminado = true;
      cancelAnimationFrame(cuadro);
      observador.disconnect();
    };
  }, [onTerminar]);

  return (
    <canvas
      ref={lienzoRef}
      className="block h-full w-full"
      role="img"
      aria-label="Globo terráqueo que localiza San Pedro Apóstol, Tlalpan, Ciudad de México"
    />
  );
}
