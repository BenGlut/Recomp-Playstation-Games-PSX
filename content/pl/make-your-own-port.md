---
source_sha: "1ed72e7bbd0c"
title: "Zrób własny port"
description: "Dla osób, które już programują: jak powstają te projekty i jak zacząć własny dla innej gry."
weight: 6
---
Ta strona jest dla doświadczonych użytkowników. Jeśli chcesz zagrać, przejdź do [Pierwszych kroków]({{< ref "/get-started" >}}).

## Pomysł

[psxrecomp](https://github.com/RetroPortingToolKit/psxrecomp) czyta kod maszynowy gry z PlayStation i zapisuje go na nowo w języku C. Zwykły kompilator robi potem z tego C program na twój komputer. Rolę konsoli odgrywa środowisko uruchomieniowe (runtime): grafika, dźwięk, płyta, pady.

## Czego potrzebujesz

- Własnej płyty i cierpliwości: początek idzie szybko, ostatnie szczegóły trwają długo.
- Maca lub PC z 16 GB pamięci, CMake, Ninja, kompilatora C/C++ i Pythona 3.11 lub nowszego.
- [Poradnika psxrecomp](https://github.com/RetroPortingToolKit/psxrecomp/blob/master/docs/GETTING_STARTED.md).

## Kolejność, która działa

1. Sprawdź obraz płyty i zanotuj jej numer seryjny.
2. Utwórz projekt narzędziem frameworka do tworzenia tytułów, a potem doprowadź do pierwszego obrazu.
3. Znajdź części gry, które są wczytywane później (menu, poziomy), i spraw, by też były tłumaczone z góry.
4. Graj. Zapisuj, co działa, co zawodzi i czego nie przetestowano.
5. Dopiero potem: mody, tekstury HD, wydanie.

## Gdzie jest miejsce poprawki

Nigdy nie edytuj wygenerowanego C. W tej kolejności:

1. konfiguracja gry;
2. mod, gdy zachowanie powinno być kwestią wyboru;
3. framework, przez pull request, gdy inne gry miałyby ten sam problem. Najpierw poszukaj otwartego pull requesta, który już to robi.

## Testuj jak maszyna

Środowisko uruchomieniowe ma serwer debugowania: skrypt może naciskać przyciski, czytać pamięć i zapisywać obrazy. Czekaj na wartość w pamięci, a nie przez określoną liczbę sekund. Zawsze testuj grę z wyłączonymi wszystkimi modami.

## Publikuj uczciwie

- Żadnego kodu gry, żadnej grafiki ani dźwięku z płyty, żadnego BIOS-u.
- Zestaw, który buduje grę na komputerze gracza.
- Napisz, w co grano, w jakim systemie i czego nikt nie wypróbował.
- Przed publikacją otwórz zestaw samodzielnie, tak jak zrobiłby to nowy gracz.

## Przykłady do przeczytania

Wszystkie projekty są publiczne. Każdy ma plik `NOTES.md`, który wyjaśnia, jak działa jego gra.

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
