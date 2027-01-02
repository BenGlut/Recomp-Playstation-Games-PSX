---
source_sha: "1ed72e7bbd0c"
title: "Faça o seu próprio port"
description: "Para quem já programa: como estes projetos são feitos e como começar um para outro jogo."
weight: 6
---
Esta página é para usuários experientes. Para jogar, vá para [Como começar]({{< ref "/get-started" >}}).

## A ideia

O [psxrecomp](https://github.com/RetroPortingToolKit/psxrecomp) lê o código de máquina de um jogo de PlayStation e o escreve de novo em C. Depois, um compilador comum transforma esse C em um programa para o seu computador. Um runtime faz o papel do console: gráficos, som, disco, controles.

## Do que você precisa

- O seu próprio disco e paciência: o começo é rápido, os últimos detalhes demoram.
- Um Mac ou um PC com 16 GB de memória, CMake, Ninja, um compilador C/C++ e Python 3.11 ou mais recente.
- O [guia do psxrecomp](https://github.com/RetroPortingToolKit/psxrecomp/blob/master/docs/GETTING_STARTED.md).

## A ordem que funciona

1. Verifique a imagem do seu disco e anote o número de série.
2. Crie o projeto com a ferramenta de títulos do framework e chegue até a primeira imagem.
3. Encontre as partes do jogo que são carregadas mais tarde (menus, fases) e faça com que também sejam traduzidas com antecedência.
4. Jogue. Anote o que funciona, o que falha e o que você não testou.
5. Só então: mods, texturas HD, uma versão publicada.

## Onde colocar uma correção

Nunca edite o C gerado. Nesta ordem:

1. a configuração do jogo;
2. um mod, quando o comportamento deve ser uma escolha;
3. o framework, com um pull request, quando outros jogos teriam o mesmo problema. Antes, procure um pull request aberto que já faça isso.

## Teste como uma máquina

O runtime tem um servidor de depuração: um script pode apertar botões, ler a memória e salvar imagens. Espere por um valor na memória, não por um número de segundos. Sempre teste o jogo com todos os mods desligados.

## Publique com honestidade

- Nenhum código do jogo, nenhuma imagem ou som do disco, nenhuma BIOS.
- Um kit que compila o jogo no computador do jogador.
- Diga o que foi jogado, em qual sistema, e o que ninguém testou.
- Abra o kit você mesmo, como um novo jogador faria, antes de publicar.

## Exemplos para ler

Os projetos são públicos. Cada um tem um arquivo `NOTES.md` que explica como o jogo funciona.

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
