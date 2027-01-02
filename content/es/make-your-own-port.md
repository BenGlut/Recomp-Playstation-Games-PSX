---
source_sha: "1ed72e7bbd0c"
title: "Crea tu propio port"
description: "Para quienes ya saben programar: cómo se hacen estos proyectos y cómo empezar uno para otro juego."
weight: 6
---
Esta página es para usuarios con experiencia. Si quieres jugar, ve a [Primeros pasos]({{< ref "/get-started" >}}).

## La idea

[psxrecomp](https://github.com/RetroPortingToolKit/psxrecomp) lee el código máquina de un juego de PlayStation y lo vuelve a escribir en C. Después, un compilador normal convierte ese C en un programa para tu ordenador. Un motor de ejecución hace el papel de la consola: gráficos, sonido, disco y mandos.

## Qué necesitas

- Tu propio disco y paciencia: el primer arranque llega pronto, pero los últimos detalles llevan tiempo.
- Un Mac o un PC con 16 GB de memoria, CMake, Ninja, un compilador de C/C++ y Python 3.11 o posterior.
- La [guía de psxrecomp](https://github.com/RetroPortingToolKit/psxrecomp/blob/master/docs/GETTING_STARTED.md).

## El orden que funciona

1. Comprueba la imagen de tu disco y apunta su número de serie.
2. Crea el proyecto con la herramienta de títulos del framework y llega hasta la primera imagen.
3. Localiza las partes del juego que se cargan más tarde (menús, niveles) y haz que también se traduzcan de antemano.
4. Juega. Apunta qué funciona, qué falla y qué no has probado.
5. Solo entonces: mods, texturas HD y una versión publicada.

## Dónde va cada arreglo

No edites nunca el C generado. Por este orden:

1. la configuración del juego;
2. un mod, cuando el comportamiento deba poder elegirse;
3. el framework, con una pull request, cuando otros juegos puedan tener el mismo problema. Antes, busca si ya hay una pull request abierta que lo haga.

## Prueba como una máquina

El motor de ejecución tiene un servidor de depuración: un script puede pulsar botones, leer la memoria y guardar imágenes. Espera a un valor en la memoria, no un número de segundos. Prueba siempre el juego con todos los mods desactivados.

## Publica con honestidad

- Sin código del juego, sin imágenes ni sonidos del disco, sin BIOS.
- Un kit que construya el juego en el ordenador de quien juega.
- Di qué se ha jugado, en qué sistema y qué no ha probado nadie.
- Antes de publicar el kit, ábrelo como lo haría alguien nuevo.

## Ejemplos para leer

Los proyectos son públicos. Cada uno tiene un archivo `NOTES.md` que explica cómo funciona su juego.

- [Crash Bandicoot 3 - Warped](https://github.com/BenGlut/CrashBandicoot3Recomp)
- [Dragon Ball - Final Bout](https://github.com/BenGlut/DragonBallFinalBoutRecomp)
- [Gran Turismo 2](https://github.com/BenGlut/GranTurismo2Recomp)
- [Grand Theft Auto](https://github.com/BenGlut/GrandTheftAutoRecomp)
- [Crash Bash](https://github.com/BenGlut/CrashBashRecomp)
- [Micro Machines V3](https://github.com/BenGlut/MicroMachinesV3Recomp)
- [Micro Maniacs](https://github.com/BenGlut/MicroManRecomp)
- [Rayman](https://github.com/BenGlut/RaymanRecomp)
- [Spyro the Dragon](https://github.com/BenGlut/SpyroRecomp)
- [Myst](https://github.com/BenGlut/MystRecomp)
- [Resident Evil 2](https://github.com/BenGlut/ResidentEvil2Recomp)
- [Silent Hill](https://github.com/BenGlut/SilentHillRecomp)
- [Tekken 3](https://github.com/BenGlut/Tekken3Recomp)
- [Crash Bandicoot](https://github.com/BenGlut/CrashBandicootRecomp)
- [Tomb Raider Chronicles](https://github.com/BenGlut/TombRaider5Recomp)
- [Re-Volt](https://github.com/BenGlut/ReVoltRecomp)
- [Grand Theft Auto 2](https://github.com/BenGlut/GrandTheftAuto2Recomp)
- [Tomb Raider: The Last Revelation](https://github.com/BenGlut/TombRaider4Recomp)
- [Tomb Raider II](https://github.com/BenGlut/TombRaider2Recomp)
- [Tomb Raider III](https://github.com/BenGlut/TombRaider3Recomp)
- [Tomb Raider](https://github.com/BenGlut/TombRaiderRecomp)
- [Broken Sword](https://github.com/BenGlut/BrokenSwordRecomp)
- [Rayman 2](https://github.com/BenGlut/Rayman2Recomp)
- [Metal Gear Solid](https://github.com/BenGlut/MetalGearSolidRecomp)
- [Wipeout 3 Special Edition](https://github.com/BenGlut/Wipeout3Recomp)
- [Crash Bandicoot 2](https://github.com/BenGlut/CrashBandicoot2Recomp)
- [Cool Boarders 4](https://github.com/BenGlut/CoolBoarders4Recomp)
- [Tony Hawk's Pro Skater 4](https://github.com/BenGlut/TonyHawk4Recomp)
- [Castlevania: Symphony of the Night](https://github.com/BenGlut/CastlevaniaSotnRecomp)
- [Broken Sword II](https://github.com/BenGlut/BrokenSword2Recomp)
