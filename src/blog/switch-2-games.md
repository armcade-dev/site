---
title: "Banana Native for Switch 2 games: Armcade 0.8"
heading: "Banana Native, for Switch 2 games on ARM handhelds"
description: "Armcade 0.8 prepares Switch 2 games for Banana Native and adds them to Steam. It is experimental: what you need, what to expect, and what else is new."
published: 2027-01-02
released: 2026-12-25
cli: "0.8.0"
plugin: "0.7.0"
image: /media/card-0-8.jpg
imageAlt: "Banana Native, for Switch 2 games: Armcade 0.8."
---
Switch 2 games can now be started from your Steam library, on an ARM handheld. They run with [Banana
Native](https://git.eden-emu.dev/Wick3dPhant0m/BananaNative), and the credit goes to its authors. It is experimental,
and has been tested on the AYN Odin 3 only.

## Prepare it, then play

Banana Native is not an emulator: the game's own code runs on the handheld's processor, which is why it needs an ARM
one. Each game is prepared first. Press Prepare on the game's page in Armcade, which installs what is needed and shows
each step. It takes minutes, ten for some games. Keep the handheld awake: preparing stops if it sleeps. After that, the game starts from Steam like the rest. An update of the game or of Banana Native
can ask to prepare it again.

## What you need

- An ARM handheld. It cannot run on a Steam Deck.
- Your own dumps, as `.nup` files. Banana Native also runs some Switch games in that format: its list says which.
- 8 GB free while a game is prepared.

## What to expect

Some games play well and others barely start, and a game's first start is slow while it compiles shaders. [Banana
Native's list](https://git.eden-emu.dev/Wick3dPhant0m/BananaNative#games) says which games run, and how well.

## Also new since 0.6

- Updates and DLC for [3DS](/systems#n3ds), and DLC for [PSP](/systems#psp), found next to your games and added with
  them.
- Multi-disc games as one entry in your library, for GameCube, PlayStation, Dreamcast and Mega-CD.
- A game that does not start says why, and takes you to where you fix it.
- The last five games you added stay on Steam's home for a week.
