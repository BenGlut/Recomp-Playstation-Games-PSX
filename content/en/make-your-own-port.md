---
title: "Make your own port"
description: "For people who already program: how these projects are made, and how to start one for another game."
weight: 6
---
This page is for experienced users. To play, go to [Get started]({{< ref "/get-started" >}}).

## The idea

[psxrecomp](https://github.com/RetroPortingToolKit/psxrecomp) reads the machine code of a PlayStation game and writes it again in C. A normal compiler then turns that C into a program for your computer. A runtime plays the part of the console: graphics, sound, disc, controllers.

## What you need

- Your own disc, and patience: the first start is quick, the last details are long.
- A Mac or a PC with 16 GB of memory, CMake, Ninja, a C/C++ compiler and Python 3.11 or newer.
- The [guide of psxrecomp](https://github.com/RetroPortingToolKit/psxrecomp/blob/master/docs/GETTING_STARTED.md).

## The order that works

1. Check your disc image and note its serial number.
2. Create the project with the framework's title tool, then reach the first picture.
3. Find the parts of the game that are loaded later (menus, levels) and have them translated ahead of time too.
4. Play. Write down what works, what fails and what you did not test.
5. Only then: mods, HD textures, a release.

## Where a fix belongs

Never edit the generated C. In this order:

1. the configuration of the game;
2. a mod, when the behaviour should be a choice;
3. the framework, with a pull request, when other games would have the same problem. Look first for an open pull request that already does it.

## Test like a machine

The runtime has a debug server: a script can press buttons, read the memory and save pictures. Wait for a value in memory, not for a number of seconds. Always test the game with every mod off.

## Publish honestly

- No game code, no picture or sound from the disc, no BIOS.
- A kit that builds the game on the player's computer.
- Say what was played, on which system, and what nobody has tried.
- Open the kit yourself, as a new player would, before you publish it.

## Examples to read

The projects are public. Each has a `NOTES.md` file that explains how its game works.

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
