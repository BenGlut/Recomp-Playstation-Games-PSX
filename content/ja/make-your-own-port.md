---
source_sha: "1ed72e7bbd0c"
title: "自分で移植版を作る"
description: "プログラミング経験者向け：これらのプロジェクトの作り方と、別のゲームで始める方法。"
weight: 6
---
このページは経験者向けです。ゲームを遊びたい方は、[はじめに]({{< ref "/get-started" >}})をご覧ください。

## 考え方

[psxrecomp](https://github.com/RetroPortingToolKit/psxrecomp) は、PlayStationのゲームの機械語を読み取り、C言語で書き直します。そのC言語のコードを、普通のコンパイラーがパソコン用のプログラムにします。グラフィック、サウンド、ディスク、コントローラーといった本体の役割は、ランタイムが受け持ちます。

## 必要なもの

- 自分のディスクと、根気。最初の起動まではすぐですが、最後の細かい仕上げには時間がかかります。
- メモリ16GBのMacまたはPC、CMake、Ninja、C/C++コンパイラー、Python 3.11以降。
- [psxrecompのガイド](https://github.com/RetroPortingToolKit/psxrecomp/blob/master/docs/GETTING_STARTED.md)。

## うまくいく順番

1. ディスクイメージを確認し、型番を控えます。
2. フレームワークのタイトル作成ツールでプロジェクトを作り、最初の画面が出るところまで進めます。
3. あとから読み込まれる部分（メニューやステージ）を見つけ、それも事前に変換されるようにします。
4. 遊びます。動くもの、動かないもの、テストしていないものを書き留めます。
5. MOD、HDテクスチャ、リリースは、そのあとです。

## 修正はどこに入れるか

生成されたC言語のコードは、決して編集しないでください。次の順番で考えます。

1. ゲームの設定。
2. MOD。その動作を選べるようにしたい場合。
3. フレームワーク（プルリクエストを送る）。ほかのゲームでも同じ問題が起きる場合。先に、同じ内容のプルリクエストがすでに出ていないか探してください。

## 機械のようにテストする

ランタイムにはデバッグサーバーがあり、スクリプトからボタンを押したり、メモリを読んだり、画像を保存したりできます。秒数ではなく、メモリの値を待つようにしてください。すべてのMODをオフにした状態でも、必ずゲームをテストしてください。

## 正直に公開する

- ゲームのコード、ディスクの画像や音声、BIOSは入れない。
- 遊ぶ人のパソコンでゲームをビルドするキットにする。
- 何を、どのOSで遊んだのか、まだ誰も試していないものは何かを書く。
- 公開する前に、初めて遊ぶ人のつもりで、自分でキットを開いてみる。

## 参考になる例

各プロジェクトはすべて公開されています。それぞれに、ゲームの仕組みを説明した `NOTES.md` ファイルがあります。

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
