---
source_sha: "1ed72e7bbd0c"
title: "Eigene Portierung"
description: "Für alle, die schon programmieren: wie diese Projekte entstehen und wie man eines für ein anderes Spiel beginnt."
weight: 6
---
Diese Seite richtet sich an Fortgeschrittene. Wenn Sie spielen möchten, gehen Sie zu [Erste Schritte]({{< ref "/get-started" >}}).

## Die Idee

[psxrecomp](https://github.com/RetroPortingToolKit/psxrecomp) liest den Maschinencode eines PlayStation-Spiels und schreibt ihn in C neu. Ein normaler Compiler macht aus diesem C-Code dann ein Programm für Ihren Computer. Eine Laufzeitumgebung übernimmt die Rolle der Konsole: Grafik, Ton, Disc, Controller.

## Was Sie brauchen

- Ihre eigene Disc und Geduld: Der erste Start gelingt schnell, die letzten Details dauern lange.
- Einen Mac oder PC mit 16 GB Arbeitsspeicher, CMake, Ninja, einen C/C++-Compiler und Python 3.11 oder neuer.
- Die [Anleitung von psxrecomp](https://github.com/RetroPortingToolKit/psxrecomp/blob/master/docs/GETTING_STARTED.md).

## Die Reihenfolge, die funktioniert

1. Prüfen Sie Ihr Disc-Abbild und notieren Sie die Seriennummer.
2. Legen Sie das Projekt mit dem Titelwerkzeug des Frameworks an und bringen Sie das erste Bild auf den Schirm.
3. Finden Sie die Teile des Spiels, die erst später geladen werden (Menüs, Level), und lassen Sie auch diese vorab übersetzen.
4. Spielen Sie. Schreiben Sie auf, was funktioniert, was fehlschlägt und was Sie nicht getestet haben.
5. Erst dann: Mods, HD-Texturen, ein Release.

## Wohin eine Korrektur gehört

Bearbeiten Sie nie den erzeugten C-Code. Gehen Sie in dieser Reihenfolge vor:

1. die Konfiguration des Spiels;
2. eine Mod, wenn das Verhalten wählbar sein soll;
3. das Framework, per Pull Request, wenn andere Spiele dasselbe Problem hätten. Schauen Sie zuerst, ob es schon einen offenen Pull Request dafür gibt.

## Testen wie eine Maschine

Die Laufzeitumgebung hat einen Debug-Server: Ein Skript kann Tasten drücken, den Speicher lesen und Bilder speichern. Warten Sie auf einen Wert im Speicher, nicht auf eine Anzahl von Sekunden. Testen Sie das Spiel immer auch mit allen Mods ausgeschaltet.

## Ehrlich veröffentlichen

- Kein Spielcode, keine Bilder oder Töne von der Disc, kein BIOS.
- Ein Kit, das das Spiel auf dem Computer der Spielenden baut.
- Sagen Sie, was gespielt wurde, auf welchem System, und was noch niemand ausprobiert hat.
- Öffnen Sie das Kit selbst so, wie es ein neuer Spieler tun würde, bevor Sie es veröffentlichen.

## Beispiele zum Nachlesen

Die Projekte sind öffentlich. Jedes hat eine Datei `NOTES.md`, die erklärt, wie sein Spiel funktioniert.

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
