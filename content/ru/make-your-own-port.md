---
source_sha: "1ed72e7bbd0c"
title: "Сделать свой порт"
description: "Для тех, кто уже программирует: как устроены эти проекты и как начать такой же для другой игры."
weight: 6
---
Эта страница для опытных пользователей. Чтобы играть, откройте страницу [С чего начать]({{< ref "/get-started" >}}).

## Идея

[psxrecomp](https://github.com/RetroPortingToolKit/psxrecomp) читает машинный код игры для PlayStation и записывает его заново на C. Затем обычный компилятор превращает этот C в программу для вашего компьютера. Среда выполнения играет роль консоли: графика, звук, диск, геймпады.

## Что вам понадобится

- Собственный диск и терпение: начало идёт быстро, последние мелочи — долго.
- Mac или ПК с 16 ГБ памяти, CMake, Ninja, компилятор C/C++ и Python 3.11 или новее.
- [Руководство psxrecomp](https://github.com/RetroPortingToolKit/psxrecomp/blob/master/docs/GETTING_STARTED.md).

## Порядок, который работает

1. Проверьте образ диска и запишите его серийный номер.
2. Создайте проект инструментом фреймворка для новых игр, затем добейтесь первого изображения.
3. Найдите части игры, которые загружаются позже (меню, уровни), и сделайте так, чтобы они тоже переводились заранее.
4. Играйте. Записывайте, что работает, что ломается и чего вы не проверили.
5. И только потом: моды, HD-текстуры, выпуск версии.

## Где место исправлению

Никогда не правьте сгенерированный код C. Действуйте в таком порядке:

1. конфигурация игры;
2. мод, если такое поведение должно быть на выбор;
3. фреймворк, через pull request, если та же проблема возникла бы и в других играх. Сначала поищите открытый pull request, который уже это делает.

## Проверяйте как машина

В среде выполнения есть отладочный сервер: скрипт может нажимать кнопки, читать память и сохранять изображения. Ждите нужного значения в памяти, а не заданного числа секунд. Всегда проверяйте игру со всеми выключенными модами.

## Публикуйте честно

- Никакого кода игры, никаких изображений и звуков с диска, никакого BIOS.
- Комплект, который собирает игру на компьютере игрока.
- Пишите, во что играли, на какой системе и чего никто не пробовал.
- Перед публикацией сами откройте комплект, как это сделал бы новый игрок.

## Примеры для чтения

Все проекты открыты. В каждом есть файл `NOTES.md`, который объясняет, как устроена игра.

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
