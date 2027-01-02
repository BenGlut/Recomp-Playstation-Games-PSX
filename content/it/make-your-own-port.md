---
source_sha: "1ed72e7bbd0c"
title: "Crea il tuo port"
description: "Per chi sa già programmare: come sono fatti questi progetti e come iniziarne uno per un altro gioco."
weight: 6
---
Questa pagina è per utenti esperti. Se vuoi solo giocare, vai a [Per iniziare]({{< ref "/get-started" >}}).

## L'idea

[psxrecomp](https://github.com/RetroPortingToolKit/psxrecomp) legge il codice macchina di un gioco PlayStation e lo riscrive in C. Un normale compilatore trasforma poi quel C in un programma per il tuo computer. Un runtime fa la parte della console: grafica, audio, disco, controller.

## Cosa ti serve

- Il tuo disco, e pazienza: il primo avvio arriva in fretta, gli ultimi dettagli richiedono molto tempo.
- Un Mac o un PC con 16 GB di memoria, CMake, Ninja, un compilatore C/C++ e Python 3.11 o più recente.
- La [guida di psxrecomp](https://github.com/RetroPortingToolKit/psxrecomp/blob/master/docs/GETTING_STARTED.md).

## L'ordine che funziona

1. Controlla l'immagine del disco e annota il numero di serie.
2. Crea il progetto con lo strumento del framework che prepara un nuovo gioco, poi arriva alla prima immagine sullo schermo.
3. Trova le parti del gioco caricate più tardi (menu, livelli) e fai tradurre in anticipo anche quelle.
4. Gioca. Annota cosa funziona, cosa non va e cosa non hai provato.
5. Solo dopo: mod, texture HD, una release.

## Dove va una correzione

Non modificare mai il C generato. In quest'ordine:

1. la configurazione del gioco;
2. una mod, quando il comportamento deve essere una scelta;
3. il framework, con una pull request, quando anche altri giochi avrebbero lo stesso problema. Prima controlla se esiste già una pull request aperta che lo risolve.

## Provare come una macchina

Il runtime ha un server di debug: uno script può premere i tasti, leggere la memoria e salvare immagini. Aspetta un valore in memoria, non un certo numero di secondi. Prova sempre il gioco con tutte le mod spente.

## Pubblicare in modo onesto

- Niente codice del gioco, immagini o suoni presi dal disco, né BIOS.
- Un kit che costruisce il gioco sul computer di chi gioca.
- Di' cosa è stato giocato, su quale sistema, e cosa nessuno ha ancora provato.
- Apri tu stesso il kit, come farebbe chi gioca per la prima volta, prima di pubblicarlo.

## Esempi da leggere

I progetti sono pubblici. Ognuno ha un file `NOTES.md` che spiega come funziona il suo gioco.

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
