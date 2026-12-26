---
source_sha: "ad8da66da214"
title: "Ayuda"
description: "Soluciones a los problemas habituales de estos ports de PS1: app dañada en macOS, disco rechazado, la construcción se detiene, no hay música, faltan texturas HD o partidas."
weight: 4
---
## Descarga y primer arranque

### macOS dice que la app no se puede abrir o que está dañada

La descarga no está firmada por Apple. Abre **Terminal**, escribe `xattr -dr com.apple.quarantine` y después un espacio, arrastra la carpeta del juego a la ventana y pulsa Intro. Vuelve a abrir el juego.

### Windows muestra un aviso azul

El programa no está firmado por Microsoft. Si lo has descargado desde la página del proyecto en GitHub, haz clic en **Más información** y luego en **Ejecutar de todas formas**.

### macOS pregunta si Terminal puede leer una carpeta

El juego lee ahí la imagen de tu disco. Haz clic en **Permitir**.

## El disco

### La instalación no acepta mi disco

- Elige el archivo `.cue`, no el `.bin`.
- Guarda el `.cue` y todos los `.bin` en la misma carpeta, con sus nombres originales.
- Comprueba el número de serie: solo funciona la versión europea. Las versiones vendidas en América y en Japón son programas distintos.
- Grand Theft Auto necesita sus once archivos `.bin` y no admite un `.chd`.

## La construcción

### Faltan las herramientas de construcción

Repite el paso «Instala las herramientas de construcción» de tu guía y vuelve a iniciar la instalación. En un Mac, antes cierra el Terminal y abre uno nuevo. En Windows, acepta la descarga que te ofrece la instalación.

### La construcción se detiene

Cierra los programas pesados e inténtalo de nuevo: la construcción necesita memoria. Si se para en el mismo sitio, abre un informe con las últimas líneas que aparecen.

### La construcción se detiene con «No module named 'tomli'»

La instalación ha encontrado un Python demasiado antiguo. Instala la versión 3.11 o posterior, en un Mac con `brew install python`. Abre una ventana nueva del Terminal y arranca desde ella el programa del juego.

## En el juego

### No hay música en Grand Theft Auto

Las emisoras de radio son los archivos 2 a 11 de la imagen de tu disco. Falta alguno o le han cambiado el nombre.

### Crash Bash se cierra cuando elijo un juego

Su disco tiene protección contra copia. El modo Aventura y la mayoría de los minijuegos necesitan un archivo `.sbi` creado a partir de tu propio disco, junto al `.cue` y con el mismo nombre. Sin él, solo funciona Crate Crush. No proporcionamos ese archivo.

### Los primeros minutos van más lentos

Algunos juegos preparan los menús y las escenas la primera vez que los ves, y después los conservan. Se pasa solo.

### Mi mando no hace nada

El jugador 1 empieza con el teclado. En el lanzador, abre la pestaña del jugador y elige tu mando.

### Las texturas HD no se ven

Consulta el final de la [página de texturas HD]({{< ref "/hd-textures" >}}).

## Partidas guardadas y actualizaciones

### ¿Dónde están mis partidas guardadas?

En los archivos `card1.mcd` y `card2.mcd`. La guía de tu juego indica la carpeta.

### He instalado una versión nueva y mis partidas han desaparecido

Están en la carpeta antigua. Cierra el juego y copia los dos archivos a la misma carpeta de la versión nueva.

## Pide ayuda

Abre un informe en la página de tu juego, en inglés o en tu idioma. Di qué sistema usas y en qué paso se para, y copia las últimas líneas que aparecen. No adjuntes nunca un archivo de tu disco.

{{< reports >}}
