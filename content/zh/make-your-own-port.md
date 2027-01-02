---
source_sha: "1ed72e7bbd0c"
title: "制作你自己的移植版"
description: "写给已经会编程的人：这些项目是怎么做出来的，以及如何为另一款游戏开始移植。"
weight: 6
---
本页面向有经验的用户。如果只是想玩游戏，请前往[开始使用]({{< ref "/get-started" >}})。

## 思路

[psxrecomp](https://github.com/RetroPortingToolKit/psxrecomp) 读取 PlayStation 游戏的机器码，再用 C 语言重新写出来。然后，普通的编译器把这些 C 代码变成能在你电脑上运行的程序。运行时则扮演主机的角色：图像、声音、光盘和手柄。

## 你需要准备什么

- 你自己的光盘，还有耐心：开头很快，最后的细节很花时间。
- 一台有 16 GB 内存的 Mac 或 PC、CMake、Ninja、C/C++ 编译器，以及 Python 3.11 或更新版本。
- [psxrecomp 的入门指南](https://github.com/RetroPortingToolKit/psxrecomp/blob/master/docs/GETTING_STARTED.md)。

## 行之有效的顺序

1. 检查你的光盘镜像，记下光盘编号。
2. 用框架自带的 title 工具创建项目，然后做到能显示第一个画面。
3. 找出游戏中稍后才加载的部分（菜单、关卡），让它们也提前转译好。
4. 玩起来。记下哪些正常、哪些出错、哪些你没有测试。
5. 做完这些，再考虑模组、高清纹理和发布版本。

## 修复应该放在哪里

绝不要修改生成的 C 代码。请按这个顺序考虑：

1. 游戏的配置；
2. 模组，适用于应该让玩家自己选择的行为；
3. 框架，适用于其他游戏也会遇到的问题，以 pull request 的方式提交。请先看看有没有尚未合并的 pull request 已经解决了它。

## 像机器一样测试

运行时自带调试服务器：脚本可以按下按键、读取内存和保存画面。要等待内存中的某个值，而不是等待固定的秒数。每次都要在关闭所有模组的情况下测试一遍游戏。

## 诚实地发布

- 不包含游戏代码，不包含光盘里的图片或声音，不包含 BIOS。
- 提供一个安装包，在玩家自己的电脑上构建游戏。
- 说明实际玩过哪些内容、在哪个系统上玩的，以及哪些还没有人试过。
- 发布之前，像新玩家一样亲自打开安装包试一遍。

## 可以参考的例子

这这些项目都是公开的。每个项目都有一个 `NOTES.md` 文件，解释它的游戏是如何运作的。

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
