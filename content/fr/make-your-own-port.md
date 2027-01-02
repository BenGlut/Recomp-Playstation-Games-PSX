---
source_sha: "1ed72e7bbd0c"
title: "Créer votre propre portage"
description: "Pour celles et ceux qui programment déjà : comment ces projets sont faits, et comment en commencer un pour un autre jeu."
weight: 6
---
Cette page s'adresse à un public expérimenté. Pour jouer, allez à [Commencer]({{< ref "/get-started" >}}).

## L'idée

[psxrecomp](https://github.com/RetroPortingToolKit/psxrecomp) lit le code machine d'un jeu PlayStation et le réécrit en C. Un compilateur normal transforme ensuite ce C en programme pour votre ordinateur. Un moteur joue le rôle de la console : image, son, disque, manettes.

## Ce qu'il vous faut

- Votre propre disque, et de la patience : le premier démarrage vient vite, les derniers détails sont longs.
- Un Mac ou un PC avec 16 Go de mémoire, CMake, Ninja, un compilateur C/C++ et Python 3.11 ou plus récent.
- Le [guide de psxrecomp](https://github.com/RetroPortingToolKit/psxrecomp/blob/master/docs/GETTING_STARTED.md).

## L'ordre qui marche

1. Vérifiez l'image de votre disque et notez son numéro de série.
2. Créez le projet avec l'outil de titres du framework, puis atteignez la première image.
3. Trouvez les parties du jeu chargées plus tard (menus, niveaux) et faites-les traduire à l'avance elles aussi.
4. Jouez. Notez ce qui marche, ce qui échoue et ce que vous n'avez pas testé.
5. Ensuite seulement : les mods, les textures HD, une publication.

## Où placer une correction

Ne modifiez jamais le C généré. Dans cet ordre :

1. la configuration du jeu ;
2. un mod, quand le comportement doit rester un choix ;
3. le framework, avec une pull request, quand d'autres jeux auraient le même problème. Cherchez d'abord une pull request ouverte qui le fait déjà.

## Testez comme une machine

Le moteur a un serveur de débogage : un script peut appuyer sur les boutons, lire la mémoire et enregistrer des images. Attendez une valeur en mémoire, pas un nombre de secondes. Testez toujours le jeu avec tous les mods désactivés.

## Publiez honnêtement

- Pas de code du jeu, pas d'image ni de son du disque, pas de BIOS.
- Un kit qui construit le jeu sur l'ordinateur du joueur.
- Dites ce qui a été joué, sur quel système, et ce que personne n'a essayé.
- Ouvrez le kit vous-même, comme le ferait un nouveau joueur, avant de le publier.

## Des exemples à lire

Les projets sont publics. Chacun a un fichier `NOTES.md` qui explique le fonctionnement de son jeu.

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
