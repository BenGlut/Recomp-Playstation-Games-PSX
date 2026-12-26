---
title: "HD textures"
description: "HD textures for PlayStation (PS1) games: every picture 4 times larger in two passes, Scale2x then Real-ESRGAN. Made on your computer, from your own disc."
layout: hd
card: "img/site/card-hd.jpg"
date: 2026-12-25
weight: 2
---
## What DualPass HD is {#dualpass}

DualPass HD is our method to make HD textures for PlayStation (PS1) games. It makes the pictures of the game 4 times wider and 4 times taller, so 16 times more dots, in two passes. Pass 1 is Scale2x, a simple rule that rounds the staircase edges and invents nothing. Pass 2 is [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN), an AI model that smooths that clean picture. Your own computer makes the pack, from your own disc.

{{< hd-pipeline >}}

## Why two passes and not one {#why}

PlayStation textures are tiny: a letter can be 6 dots wide. An AI model that enlarges such a picture 4 times at once has to guess: it breaks thin letters and wipes out faint patterns. With DualPass HD, the model starts from a picture that is already clean, and only has to double it.

{{< hd-versus >}}

## Look closer {#look}

Choose a texture. On the left is the picture as it is on the disc. On the right, choose what to compare it with: pass 1 alone, the AI alone, or both passes.

{{< hd-lab >}}

## What the tool does around the two passes {#tool}

Enlarging is not enough: the game must still accept the new pictures, and tiles must still join. So the tool also does this:

{{< hd-care >}}

## Which games have HD textures {#games}

{{< hd-games >}}

Grand Theft Auto uses one pass only, made for its own artwork. The other games of this list use DualPass HD.

## How much of each game is in HD {#count}

While a script plays, the game counts every textured shape it draws, and how many of them found their HD picture. Here is the result, game by game.

{{< hd-count >}}

## Turn it on {#on}

1. Build the game first, with its [install guide]({{< ref "/get-started" >}}).
2. Follow the HD part of your game's page: it gives the exact command or switch.
3. In the launcher, open **Mods** and turn on the HD switch that your game's page names: **HD Texture Packs**, or **HD Textures (from your disc)**.
4. In **Settings**, choose OpenGL and an **internal resolution** of 4x or more. At the original resolution, you would hardly see the difference.

Pass 2 needs a graphics card with Vulkan or Metal. Real-ESRGAN is downloaded once, about 50 MB.

## Two kinds of pack {#packs}

- **Made by your computer**, from your disc. This is the one described here.
- **Drawn by an artist.** You place it by hand in the game's `mods/texture-packs` folder. The automatic tool does not touch a pack it did not make.

The game uses one pack at a time. We share no pack: a pack made from your disc holds the game's artwork, so keep it for yourself.

## Limits {#limits}

- An HD pack makes the original drawings larger and cleaner. It does not redraw them. The AI of pass 2 smooths, and can change a very small detail: a tooth, a stud, grain.
- A surface painted in one flat colour has no texture: a pack does not change it.
- The movies of a game are not textures: they stay as they are.
- Some pictures are not stored as textures on the disc: full-screen pictures, the far backdrops of Rayman, the shadows of objects in Micro Machines V3. They stay as they are too.
- A set of colours that the game only makes while it runs, such as a fade or a highlight, uses the picture of pass 1.
- Without a graphics card that can run pass 2, pass 1 is used alone.

## The original pictures still show {#still}

- The HD switch is off in the **Mods** page, or the renderer is not OpenGL.
- You loaded a save state made without the pack. The HD pictures come back at the next screen.
- The scene has just started: some pictures are loaded the first time they appear.
