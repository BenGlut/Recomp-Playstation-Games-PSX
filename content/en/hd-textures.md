---
title: "HD textures"
description: "Larger, cleaner versions of the original pictures, made on your computer from your own disc."
weight: 2
---
On the PlayStation, the pictures that cover the scenery and the characters are tiny: a letter can be six dots wide. An HD pack replaces them with versions four times larger. The drawings stay the same; their edges become smooth.

## Which games have them

{{< hdtable >}}

## Make your pack

1. Build the game first, with its [install guide]({{< ref "/get-started" >}}).
2. Follow the HD part of your game's page: it gives the exact command or switch.
3. In the launcher, open **Mods** and turn on the HD switch that your game's page names: **HD Texture Packs**, or **HD Textures (from your disc)**.
4. In **Settings**, choose OpenGL and an **internal resolution** of 4x or more. At the original resolution, you would hardly see the difference.

## How it works: TwinPass HD

A program that enlarges a tiny picture has to guess, and it often breaks thin letters. TwinPass HD does the work in two passes:

1. **Clean up.** A simple rule rounds the staircase edges. It invents nothing.
2. **Smooth.** [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN), a program trained on drawings, starts from that clean picture, so letters and faces stay readable. It needs a graphics card with Vulkan or Metal and is downloaded once, about 50 MB.

Grand Theft Auto uses one pass only, made for its own artwork.

## Two kinds of pack

- **Made by your computer**, from your disc. This is the one described here.
- **Drawn by an artist.** You place it by hand in the game's `mods/texture-packs` folder. The automatic tool does not touch a pack it did not make.

The game uses one pack at a time. We share no pack: a pack made from your disc holds the game's artwork, so keep it for yourself.

## The original pictures still show

- The HD switch is off in the **Mods** page, or the renderer is not OpenGL.
- You loaded a save state made without the pack. The HD pictures come back at the next screen.
- The scene has just started: some pictures are loaded the first time they appear.
