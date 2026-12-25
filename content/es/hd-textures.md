---
source_sha: "c13bc635b99c"
title: "Texturas HD"
description: "Versiones más grandes y limpias de las imágenes originales, creadas en tu ordenador a partir de tu propio disco."
weight: 2
---
En la PlayStation, las imágenes que cubren los decorados y los personajes son diminutas: una letra puede medir seis puntos de ancho. Un pack HD las sustituye por versiones cuatro veces más grandes. Los dibujos son los mismos, pero sus bordes quedan suaves.

## Qué juegos las tienen

{{< hdtable >}}

## Crea tu pack

1. Primero, construye el juego con su [guía de instalación]({{< ref "/get-started" >}}).
2. Sigue el apartado HD de la página de tu juego: te da el comando o el interruptor exacto.
3. En el lanzador, abre **Mods** y activa el interruptor HD que indica la página de tu juego: **HD Texture Packs** o **HD Textures (from your disc)**.
4. En **Settings**, elige OpenGL y una **resolución interna** (*Internal resolution*) de 4x o más. Con la resolución original, casi no notarías la diferencia.

## Cómo funciona: TwinPass HD

Un programa que amplía una imagen diminuta tiene que adivinar, y a menudo estropea las letras finas. TwinPass HD hace el trabajo en dos pasadas:

1. **Limpiar.** Una regla sencilla redondea los bordes escalonados. No se inventa nada.
2. **Suavizar.** [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN), un programa entrenado con dibujos, parte de esa imagen limpia, así que las letras y las caras se siguen leyendo bien. Necesita una tarjeta gráfica con Vulkan o Metal y se descarga una sola vez (unos 50 MB).

Grand Theft Auto usa una sola pasada, hecha a medida para sus gráficos.

## Dos tipos de pack

- **Creado por tu ordenador**, a partir de tu disco. Es el que se describe aquí.
- **Dibujado por un artista.** Lo colocas a mano en la carpeta `mods/texture-packs` del juego. La herramienta automática no toca un pack que no haya creado ella.

El juego usa un solo pack a la vez. No compartimos ninguno: un pack creado a partir de tu disco contiene los gráficos del juego, así que quédatelo para ti.

## Siguen saliendo las imágenes originales

- El interruptor HD está desactivado en la página **Mods**, o el renderizador no es OpenGL.
- Has cargado un estado guardado sin el pack. Las imágenes HD vuelven en la siguiente pantalla.
- La escena acaba de empezar: algunas imágenes se cargan la primera vez que aparecen.
