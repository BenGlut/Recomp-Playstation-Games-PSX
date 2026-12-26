---
source_sha: "901fbb255a30"
title: "Texturas HD"
description: "Texturas HD para juegos de PlayStation (PS1): cada imagen 4 veces más grande, en dos pasadas, Scale2x y luego Real-ESRGAN. Creadas en tu ordenador, con tu disco."
layout: hd
card: "img/site/card-hd.jpg"
date: 2026-12-25
weight: 2
---
## Qué es DualPass HD {#dualpass}

DualPass HD es nuestro método para crear texturas HD para juegos de PlayStation (PS1). Hace las imágenes del juego 4 veces más anchas y 4 veces más altas, es decir, 16 veces más puntos, en dos pasadas. La pasada 1 es Scale2x, una regla sencilla que redondea los bordes escalonados y no se inventa nada. La pasada 2 es [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN), un modelo de IA que suaviza esa imagen limpia. El pack lo crea tu propio ordenador, a partir de tu propio disco.

{{< hd-pipeline >}}

## Por qué dos pasadas y no una {#why}

Las texturas de PlayStation son diminutas: una letra puede medir 6 puntos de ancho. Un modelo de IA que amplía una imagen así 4 veces de golpe tiene que adivinar: rompe las letras finas y borra los motivos tenues. Con DualPass HD, el modelo parte de una imagen que ya está limpia y solo tiene que duplicarla.

{{< hd-versus >}}

## Mira más de cerca {#look}

Elige una textura. A la izquierda está la imagen tal como viene en el disco. A la derecha, elige con qué compararla: solo la pasada 1, solo la IA o las dos pasadas.

{{< hd-lab >}}

## Lo que hace la herramienta alrededor de las dos pasadas {#tool}

Ampliar no basta: el juego tiene que seguir aceptando las imágenes nuevas, y las baldosas tienen que seguir encajando. Por eso la herramienta también hace esto:

{{< hd-care >}}

## Qué juegos tienen texturas HD {#games}

{{< hd-games >}}

Grand Theft Auto usa una sola pasada, hecha a medida para sus gráficos. Los demás juegos de esta lista usan DualPass HD.

## Qué parte de cada juego está en HD {#count}

Mientras juega un script, el juego cuenta cada forma con textura que dibuja y cuántas han encontrado su imagen HD. Este es el resultado, juego por juego.

{{< hd-count >}}

## Actívalas {#on}

1. Primero, construye el juego con su [guía de instalación]({{< ref "/get-started" >}}).
2. Sigue el apartado HD de la página de tu juego: te da el comando o el interruptor exacto.
3. En el lanzador, abre **Mods** y activa el interruptor HD que indica la página de tu juego: **HD Texture Packs** o **HD Textures (from your disc)**.
4. En **Settings**, elige OpenGL y una **resolución interna** (*Internal resolution*) de 4x o más. Con la resolución original, casi no notarías la diferencia.

La pasada 2 necesita una tarjeta gráfica con Vulkan o Metal. Real-ESRGAN se descarga una sola vez, unos 50 MB.

## Dos tipos de pack {#packs}

- **Creado por tu ordenador**, a partir de tu disco. Es el que se describe aquí.
- **Dibujado por un artista.** Lo colocas a mano en la carpeta `mods/texture-packs` del juego. La herramienta automática no toca un pack que no haya creado ella.

El juego usa un solo pack a la vez. No compartimos ninguno: un pack creado a partir de tu disco contiene los gráficos del juego, así que quédatelo para ti.

## Límites {#limits}

- Un pack HD hace los dibujos originales más grandes y más limpios. No los vuelve a dibujar. La IA de la pasada 2 suaviza y puede cambiar un detalle muy pequeño: un diente, un remache, el grano.
- Una superficie pintada de un solo color liso no tiene textura: un pack no la cambia.
- Los vídeos de un juego no son texturas: se quedan como están.
- Algunas imágenes no están guardadas como texturas en el disco: las imágenes a pantalla completa, los fondos lejanos de Rayman, las sombras de los objetos en Micro Machines V3. También se quedan como están.
- Un juego de colores que el juego solo crea mientras funciona, como un fundido o un resaltado, usa la imagen de la pasada 1.
- Sin una tarjeta gráfica capaz de hacer la pasada 2, se usa solo la pasada 1.

## Siguen saliendo las imágenes originales {#still}

- El interruptor HD está desactivado en la página **Mods**, o el renderizador no es OpenGL.
- Has cargado un estado guardado sin el pack. Las imágenes HD vuelven en la siguiente pantalla.
- La escena acaba de empezar: algunas imágenes se cargan la primera vez que aparecen.
