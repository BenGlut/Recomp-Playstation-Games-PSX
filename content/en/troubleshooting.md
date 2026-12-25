---
title: "Help"
description: "Fixes for the usual problems with these PS1 ports: macOS says the app is damaged, the setup refuses the disc, the build stops, no music, HD textures or saves are missing."
weight: 4
---
## Download and first start

### macOS says the app cannot be opened or is damaged

The download is not signed by Apple. Open **Terminal**, type `xattr -dr com.apple.quarantine`, then a space, drag the game's folder into the window and press Enter. Open the game again.

### Windows shows a blue warning

The program is not signed by Microsoft. Click **More info**, then **Run anyway**, if you downloaded it from the project's page on GitHub.

### macOS asks if Terminal may read a folder

The game reads your disc image there. Click **Allow**.

## The disc

### The setup refuses my disc

- Choose the `.cue` file, not the `.bin`.
- Keep the `.cue` and every `.bin` in the same folder, with their original names.
- Check the serial number: only the European version works. The versions sold in America and Japan are different programs.
- Grand Theft Auto needs its eleven `.bin` files, and does not accept a `.chd`.

## The build

### The build tools are missing

Do the step "Install the build tools" of your guide again, then start the setup again. On a Mac, close the Terminal and open a new one first. On Windows, accept the download the setup offers.

### The build stops

Close heavy programs and try again: the build needs memory. If it stops at the same place, open a report with the last lines shown.

## In the game

### No music in Grand Theft Auto

The radio stations are the files 2 to 11 of your disc image. One of them is missing or was renamed.

### The first minutes are slower

Some games prepare menus and scenes the first time you see them, then keep them. It goes away by itself.

### My controller does nothing

Player 1 starts on the keyboard. In the launcher, open the player's tab and choose your controller.

### The HD textures do not show

See the end of the [HD textures page]({{< ref "/hd-textures" >}}).

## Saves and updates

### Where are my saves?

In the files `card1.mcd` and `card2.mcd`. The guide of your game gives the folder.

### I installed a new version and my saves are gone

They are in the old folder. Quit the game and copy the two files into the same folder of the new version.

## Ask for help

Open a report on the page of your game, in English or in your language. Say which system you use, at which step it stops, and copy the last lines shown. Never attach a file from your disc.

{{< reports >}}
