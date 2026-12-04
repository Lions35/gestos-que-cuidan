# Gestos que Cuidan

Quiero desarrollar una aplicación web interactiva titulada GESTOS QUE CUIDAN, una cartografía digital narrativa del barrio San Pedro Apóstol, ubicado al sur de la Ciudad de México.

1. Concepto del proyecto

La aplicación debe permitir que el usuario explore el territorio siguiendo una ruta de recorrido urbano. El objetivo es descubrir, mediante fotografías, observaciones y registros de campo, distintas manifestaciones cotidianas de cuidado, hospitalidad y convivencia.

No quiero una página web convencional ni una presentación de diapositivas. Quiero una experiencia de exploración cartográfica interactiva.

2. Diseño visual

Utiliza como elemento central el mapa de San Pedro Apóstol que adjunto como imagen de referencia.

Es indispensable:

Conservar la imagen original del mapa, su geometría, proporciones y orientación.

No sustituirla por Google Maps, OpenStreetMap ni mapas generados automáticamente.

No redibujar ni modificar las edificaciones y calles.

Utilizar el mapa como superficie principal de navegación.

Mantener una estética arquitectónica, editorial, minimalista y contemporánea.

La paleta debe partir de los tonos grises y blancos del mapa original, incorporando un único color de acento, preferentemente terracota o rojo oscuro.

Evitar interfaces recargadas, colores excesivos, tarjetas genéricas y elementos decorativos innecesarios.

3. Pantalla de inicio

Crear una portada con:

Título: GESTOS QUE CUIDAN.

Subtítulo: Una deriva para descubrir el territorio.

Ubicación: San Pedro Apóstol, Ciudad de México.

Una breve introducción conceptual.

Botón principal: INICIAR RECORRIDO.

Acceso secundario: EXPLORAR CARTOGRAFÍA.

La portada debe transmitir la identidad de un proyecto de investigación arquitectónica y urbana.

4. Cartografía interactiva

Al iniciar, mostrar el mapa adjunto ocupando la mayor parte de la pantalla.

Incorporar:

Una ruta principal dibujada sobre el mapa mediante una línea vectorial.

Puntos de observación numerados y seleccionables.

Controles para acercar, alejar y desplazarse por el mapa.

Un indicador del avance del recorrido.

Una opción para regresar a la vista general.

La ruta debe poder recorrerse de manera secuencial, pero el usuario también debe tener libertad para seleccionar cualquier punto del mapa.

IMPORTANTE: Utilizar coordenadas relativas o un sistema de posicionamiento adaptable para que los marcadores y la ruta conserven su ubicación al cambiar el tamaño de la pantalla.

5. Fichas de observación

Al seleccionar un punto, abrir una ficha interactiva que incluya:

Número de parada.

Fotografía del registro de campo.

Título de la observación.

Descripción de la actividad observada.

Interpretación de su relación con el cuidado, la hospitalidad o la convivencia.

Botones para avanzar a la siguiente parada o regresar a la anterior.

Las fichas deben abrirse sin abandonar la cartografía. Pueden presentarse como panel lateral o ventana superpuesta.

6. Navegación

Incluir dos modalidades:

A. RECORRIDO GUIADO: permite avanzar y retroceder siguiendo una secuencia de puntos.

B. EXPLORACIÓN LIBRE: permite seleccionar directamente cualquier punto de la cartografía.

Ambas modalidades deben compartir la misma base cartográfica y los mismos registros.

7. Estructura técnica

Construir una aplicación web adaptable a computadoras, tabletas y teléfonos.

Utilizar componentes reutilizables y una estructura de datos que permita modificar fácilmente:

Fotografías.

Textos.

Títulos de las paradas.

Coordenadas de los puntos.

Trazado de la ruta.

Categorías de observación.

Crear inicialmente seis puntos de prueba, con contenido claramente identificado como provisional. No inventar testimonios ni presentar fotografías de stock como si fueran registros reales del barrio.

La cartografía, los marcadores, las rutas y las fichas deben funcionar realmente. No quiero botones decorativos ni una maqueta estática.

8. Primera entrega del desarrollo

En esta primera versión, priorizar:

La pantalla de inicio.

La visualización del mapa original.

La ruta interactiva.

Los puntos seleccionables.

Las fichas de observación.

La navegación guiada y libre.

No desarrollar todavía funciones complejas de usuarios, bases de datos, inicio de sesión o geolocalización en tiempo real.

El resultado debe sentirse como una pieza digital de representación arquitectónica y urbana, no como una plantilla comercial de presentación.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/d424ab4d-15ff-5bf5-9865-54602febe5d1).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
