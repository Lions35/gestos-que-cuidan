import { useEffect, useRef } from "react";
import { geoDistance, geoGraticule10, geoOrthographic, geoPath, type GeoProjection } from "d3-geo";
import { feature, merge } from "topojson-client";
import { topology } from "topojson-server";
import type { GeometryObject, MultiPolygon as MultiPoligonoTopo, Polygon as PoligonoTopo, Topology } from "topojson-specification";
import type { FeatureCollection, GeoJsonProperties, Geometry, MultiPolygon, Polygon, Position } from "geojson";
import datosContinentes from "@/data/land-110m.json";

const UBICACION: [number, number] = [-99.1726, 19.2952];
const CENTRO_MEXICO: [number, number] = [-102.5, 23.5];
const RADIO_TIERRA_KM = 6371;
const DURACION_TOTAL = 15300;
const CONTINENTES = feature(
  datosContinentes as unknown as Topology,
  datosContinentes.objects.land as unknown as GeometryObject,
);
const REJILLA = geoGraticule10();

type Limite = Polygon | MultiPolygon;
type Vista = { centro: [number, number]; escala: number };
type DatosLimites = {
  cdmx: Limite;
  tlalpan: Limite;
  colonia: Limite;
  vistas: [Vista, Vista, Vista, Vista];
};

type Props = {
  onTerminar: () => void;
  onEtapa: (etapa: number) => void;
  onError: (mensaje: string) => void;
};

const VISTA_MEXICO: Vista = {
  centro: CENTRO_MEXICO,
  escala: (2 * RADIO_TIERRA_KM) / 3300,
};

const suavizar = (valor: number) => {
  const t = Math.min(1, Math.max(0, valor));
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};

const limitar = (valor: number) => Math.min(1, Math.max(0, valor));
const interpolar = (inicio: number, fin: number, avance: number) => inicio + (fin - inicio) * avance;

function esLimite(geometria: Geometry | null | undefined): geometria is Limite {
  return geometria?.type === "Polygon" || geometria?.type === "MultiPolygon";
}

function arosDe(geometria: Limite): Position[][] {
  return geometria.type === "Polygon" ? geometria.coordinates : geometria.coordinates.flat();
}

function vistaEn(transcurrido: number, vistas: DatosLimites["vistas"]): Vista {
  const transicion = (desde: Vista, hasta: Vista, avance: number): Vista => {
    const t = suavizar(avance);
    return {
      centro: [interpolar(desde.centro[0], hasta.centro[0], t), interpolar(desde.centro[1], hasta.centro[1], t)],
      escala: Math.exp(interpolar(Math.log(desde.escala), Math.log(hasta.escala), t)),
    };
  };

  if (transcurrido < 1500) return vistas[0];
  if (transcurrido < 4500) return transicion(vistas[0], vistas[1], (transcurrido - 1500) / 3000);
  if (transcurrido < 6000) return vistas[1];
  if (transcurrido < 9000) return transicion(vistas[1], vistas[2], (transcurrido - 6000) / 3000);
  if (transcurrido < 10500) return vistas[2];
  if (transcurrido < 13500) return transicion(vistas[2], vistas[3], (transcurrido - 10500) / 3000);
  return vistas[3];
}

function dibujarLimite(
  contexto: CanvasRenderingContext2D,
  proyeccion: GeoProjection,
  geometria: Limite,
  progreso: number,
  color: string,
  relleno = false,
  opacidad = 1,
) {
  if (progreso <= 0 || opacidad <= 0) return;
  const avance = limitar(progreso);

  for (const aro of arosDe(geometria)) {
    const puntos = aro
      .map((coordenada) => proyeccion(coordenada as [number, number]))
      .filter((punto): punto is [number, number] => punto !== null);
    if (puntos.length < 2) continue;

    if (relleno && avance > 0.65) {
      contexto.beginPath();
      puntos.forEach((punto, indice) => {
        if (indice === 0) contexto.moveTo(punto[0], punto[1]);
        else contexto.lineTo(punto[0], punto[1]);
      });
      contexto.closePath();
      contexto.globalAlpha = 0.24 * limitar((avance - 0.65) / 0.35);
      contexto.fillStyle = color;
      contexto.fill();
    }

    const longitudes = [0];
    let total = 0;
    for (let i = 1; i < puntos.length; i += 1) {
      const anterior = puntos[i - 1];
      const actual = puntos[i];
      if (!anterior || !actual) continue;
      total += Math.hypot(actual[0] - anterior[0], actual[1] - anterior[1]);
      longitudes.push(total);
    }

    const objetivo = total * avance;
    contexto.beginPath();
    const primero = puntos[0];
    if (!primero) continue;
    contexto.moveTo(primero[0], primero[1]);
    for (let i = 1; i < puntos.length; i += 1) {
      const anterior = puntos[i - 1];
      const actual = puntos[i];
      const acumulada = longitudes[i];
      const previa = longitudes[i - 1];
      if (!anterior || !actual || acumulada === undefined || previa === undefined) continue;
      if (acumulada <= objetivo) {
        contexto.lineTo(actual[0], actual[1]);
        continue;
      }
      const tramo = acumulada - previa;
      const restante = limitar((objetivo - previa) / (tramo || 1));
      contexto.lineTo(interpolar(anterior[0], actual[0], restante), interpolar(anterior[1], actual[1], restante));
      break;
    }
    contexto.globalAlpha = 0.95 * opacidad;
    contexto.strokeStyle = color;
    contexto.lineWidth = relleno ? 1.8 : 1.25;
    contexto.stroke();
    contexto.globalAlpha = 1;
  }
}

async function cargarLimites(): Promise<DatosLimites> {
  const [respuestaAlcaldias, respuestaColonia] = await Promise.all([
    fetch("/alcaldias-cdmx.geojson"),
    fetch("/san-pedro-apostol.geojson"),
  ]);
  if (!respuestaAlcaldias.ok || !respuestaColonia.ok) {
    throw new Error("No se pudieron cargar los archivos geográficos locales.");
  }

  const alcaldias = (await respuestaAlcaldias.json()) as FeatureCollection<Geometry, GeoJsonProperties>;
  const colonia = (await respuestaColonia.json()) as FeatureCollection<Geometry, GeoJsonProperties>;
  const tlalpan = alcaldias.features.find((elemento) => elemento.properties?.["NOMGEO"] === "Tlalpan");
  if (!tlalpan || !esLimite(tlalpan.geometry)) {
    throw new Error("No se pudo identificar Tlalpan en el archivo de alcaldías.");
  }
  const geometriaColonia = colonia.features[0]?.geometry;
  if (!esLimite(geometriaColonia)) {
    throw new Error("No se pudo identificar el polígono de San Pedro Apóstol.");
  }

  const topologia = topology({ alcaldias });
  const objetoAlcaldias = topologia.objects["alcaldias"];
  if (!objetoAlcaldias || objetoAlcaldias.type !== "GeometryCollection") {
    throw new Error("No se pudo construir el contorno de la Ciudad de México.");
  }
  const unionCdmx = merge(topologia, objetoAlcaldias.geometries as (PoligonoTopo | MultiPoligonoTopo)[]);
  let exteriorCdmx: Position[] = [];
  for (const poligono of unionCdmx.coordinates) {
    const candidato = poligono[0];
    if (candidato && candidato.length > exteriorCdmx.length) exteriorCdmx = candidato;
  }
  if (exteriorCdmx.length < 2) throw new Error("No se pudo construir el contorno exterior de la Ciudad de México.");
  const cdmx: Limite = { type: "Polygon", coordinates: [exteriorCdmx] };

  const coordenadas = arosDe(geometriaColonia).flat();
  const longitudes = coordenadas.map((coordenada) => coordenada[0] ?? 0);
  const latitudes = coordenadas.map((coordenada) => coordenada[1] ?? 0);
  const oeste = Math.min(...longitudes);
  const este = Math.max(...longitudes);
  const sur = Math.min(...latitudes);
  const norte = Math.max(...latitudes);
  const latitudMedia = (sur + norte) / 2;
  const longitudMedia = (oeste + este) / 2;
  const anchoKm = geoDistance([oeste, latitudMedia], [este, latitudMedia]) * RADIO_TIERRA_KM;
  const altoKm = geoDistance([longitudMedia, sur], [longitudMedia, norte]) * RADIO_TIERRA_KM;
  const escalaColonia = (2 * RADIO_TIERRA_KM) / (Math.max(anchoKm, altoKm) * 1.65);

  return {
    cdmx,
    tlalpan: tlalpan.geometry,
    colonia: geometriaColonia,
    vistas: [
      VISTA_MEXICO,
      { centro: UBICACION, escala: (2 * RADIO_TIERRA_KM) / 100 },
      { centro: UBICACION, escala: (2 * RADIO_TIERRA_KM) / 25 },
      { centro: UBICACION, escala: escalaColonia },
    ],
  };
}

export function GloboIntro({ onTerminar, onEtapa, onError }: Props) {
  const lienzoRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const lienzo = lienzoRef.current;
    const contexto = lienzo?.getContext("2d");
    if (!lienzo || !contexto) {
      onError("Este navegador no pudo dibujar la introducción geográfica.");
      return;
    }

    const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const proyeccion = geoOrthographic().clipAngle(90).precision(0.5);
    const trazo = geoPath(proyeccion, contexto);
    let ancho = 0;
    let alto = 0;
    let radioBase = 1;
    let vistaActual = VISTA_MEXICO;
    let datos: DatosLimites | null = null;
    let cuadro = 0;
    let activo = true;
    let etapaAnunciada = -1;
    let tiempoActual = 0;

    const dibujar = (transcurrido = tiempoActual) => {
      if (!ancho || !alto) return;
      proyeccion
        .translate([ancho / 2, alto / 2])
        .rotate([-vistaActual.centro[0], -vistaActual.centro[1]])
        .scale(radioBase * vistaActual.escala);
      const estilos = getComputedStyle(lienzo);
      const fondo = estilos.getPropertyValue("--background").trim();
      const tinta = estilos.getPropertyValue("--muted-foreground").trim();
      const acento = estilos.getPropertyValue("--accent-brand").trim();
      contexto.fillStyle = fondo;
      contexto.fillRect(0, 0, ancho, alto);

      if (vistaActual.escala < 20) {
        contexto.beginPath();
        trazo({ type: "Sphere" });
        contexto.strokeStyle = tinta;
        contexto.globalAlpha = 0.4;
        contexto.lineWidth = 1;
        contexto.stroke();

        contexto.beginPath();
        trazo(REJILLA);
        contexto.globalAlpha = 0.13;
        contexto.lineWidth = 0.55;
        contexto.stroke();
      }

      if (vistaActual.escala < 180) {
        contexto.beginPath();
        trazo(CONTINENTES);
        contexto.globalAlpha = 0.68;
        contexto.strokeStyle = tinta;
        contexto.lineWidth = 0.8;
        contexto.stroke();
        contexto.globalAlpha = 1;
      }

      if (datos) {
        const visibilidadAnteriores = 1 - limitar((transcurrido - 13500) / 600);
        dibujarLimite(contexto, proyeccion, datos.cdmx, (transcurrido - 4500) / 1250, acento, false, visibilidadAnteriores);
        dibujarLimite(contexto, proyeccion, datos.tlalpan, (transcurrido - 9000) / 1250, acento, false, visibilidadAnteriores);
        dibujarLimite(contexto, proyeccion, datos.colonia, (transcurrido - 13500) / 1500, acento, true);
      }

      const punto = proyeccion(UBICACION);
      if (punto && geoDistance(UBICACION, vistaActual.centro) <= Math.PI / 2) {
        contexto.beginPath();
        contexto.arc(punto[0], punto[1], 10, 0, Math.PI * 2);
        contexto.strokeStyle = acento;
        contexto.globalAlpha = 1;
        contexto.lineWidth = 1;
        contexto.stroke();
        contexto.beginPath();
        contexto.arc(punto[0], punto[1], 3.5, 0, Math.PI * 2);
        contexto.fillStyle = acento;
        contexto.fill();
      }
      contexto.globalAlpha = 1;
    };

    const dimensionar = () => {
      const caja = lienzo.getBoundingClientRect();
      ancho = caja.width;
      alto = caja.height;
      const densidad = Math.min(window.devicePixelRatio || 1, 2);
      lienzo.width = Math.round(ancho * densidad);
      lienzo.height = Math.round(alto * densidad);
      contexto.setTransform(densidad, 0, 0, densidad, 0, 0);
      radioBase = Math.min(ancho, alto) * (ancho < 640 ? 0.38 : 0.34);
      dibujar();
    };

    const observador = new ResizeObserver(dimensionar);
    observador.observe(lienzo);
    dimensionar();

    cargarLimites()
      .then((limites) => {
        if (!activo) return;
        datos = limites;
        if (reducirMovimiento) {
          vistaActual = limites.vistas[3];
          tiempoActual = DURACION_TOTAL;
          onEtapa(3);
          dibujar(DURACION_TOTAL);
          onTerminar();
          return;
        }

        const inicio = performance.now();
        const animar = (tiempo: number) => {
          if (!activo) return;
          const transcurrido = Math.min(tiempo - inicio, DURACION_TOTAL);
          tiempoActual = transcurrido;
          vistaActual = vistaEn(transcurrido, limites.vistas);
          const etapa = transcurrido >= 13500 ? 3 : transcurrido >= 9000 ? 2 : transcurrido >= 4500 ? 1 : 0;
          if (etapa !== etapaAnunciada) {
            etapaAnunciada = etapa;
            onEtapa(etapa);
          }
          dibujar(transcurrido);
          if (transcurrido >= DURACION_TOTAL) onTerminar();
          else cuadro = requestAnimationFrame(animar);
        };
        cuadro = requestAnimationFrame(animar);
      })
      .catch((error: unknown) => {
        if (!activo) return;
        console.error(error);
        onError("No se pudieron cargar los límites geográficos. Puedes saltar la introducción para entrar al mapa.");
      });

    return () => {
      activo = false;
      cancelAnimationFrame(cuadro);
      observador.disconnect();
    };
  }, [onEtapa, onError, onTerminar]);

  return (
    <canvas
      ref={lienzoRef}
      className="block h-full w-full"
      role="img"
      aria-label="Acercamiento geográfico de México a San Pedro Apóstol, Tlalpan, Ciudad de México"
    />
  );
}
