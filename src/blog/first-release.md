---
title: "Armcade 0.1, the first release: 31 systems in Steam"
heading: "The first release: 31 systems, in your Steam library"
description: "The first release of Armcade recognises your games, installs what they need and adds them to Steam with artwork, on ARM handhelds with ArmadaOS."
published: 2027-01-02
released: 2026-12-05
cli: "0.1.0"
plugin: "0.1.0"
image: /media/card-0-1.jpg
imageAlt: "Game covers in a Steam library: Advance Wars, Banjo-Kazooie, Castlevania, Crash Team Racing and more."
---
Your retro games can sit in your Steam library, next to everything else you play. Pick the folders they are in, and
Armcade adds them with their artwork, ready for the handheld's controls. Its first release was tested on the AYN Thor,
the AYN Odin 3 and the Retroid Pocket Duo, with [ArmadaOS](https://armadaos.dev/).

<figure class="launch">
  <div class="screen">
    <video class="clip" muted loop playsinline controls preload="none" width="1280" height="674" poster="/media/launch.jpg" aria-label="The Wind Waker's page in Steam. Play is pressed, and the game starts full screen on its title screen.">
      <source src="/media/launch.mp4" type="video/mp4">
    </video>
  </div>
  <figcaption>The Wind Waker, started from its page in Steam on an AYN Odin&nbsp;3, with its loading cut.</figcaption>
</figure>

## Steam is the only menu

Armcade reads each file to tell its console and its title, whatever the file is called. Then it installs the emulator
that console needs, sets it up and adds the game to Steam. You press Play and the game starts full screen.

The emulators are the work of others: [Dolphin](https://dolphin-emu.org/),
[DuckStation](https://github.com/stenzek/duckstation), [ARMSX2](https://github.com/ARMSX2/ARMSX2),
[PPSSPP](https://www.ppsspp.org/), [RPCS3](https://rpcs3.net/), [melonDS](https://melonds.kuribo64.net/),
[Azahar](https://azahar-emu.org/), [Eden](https://git.eden-emu.dev/eden-emu/eden) and
[RetroArch](https://www.retroarch.com/). [The systems page](/systems) says what runs each console today.

## What it brings

- 31 systems, from the Atari 2600 to the PlayStation 3 and the Nintendo Switch.
- DS and 3DS games on two screens, where the handheld has them, with touch.
- Settings in plain words, for a platform or for one game: resolution, aspect ratio, language.
- One sign-in to RetroAchievements for every emulator that supports it.
- Games sent from a phone or a PC over your Wi-Fi.

## What to know

This first version was an early one. Armcade is built for x86_64 handhelds too, but has not been tested on a Steam
Deck. Some systems need a BIOS, keys or firmware from your own console: Armcade says which, and where to add them.
