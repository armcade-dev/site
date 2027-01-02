---
title: "Xbox 360 with Xendroid+, and Sega Saturn: Armcade 0.11"
heading: "Xbox 360 games with Xendroid+, and Sega Saturn"
description: "Armcade 0.11 runs Xbox 360 games with Xendroid+ on ARM handhelds and adds Sega Saturn. Also new since 0.8: screen filters and more settings per game."
published: 2027-01-02
released: 2026-12-31
cli: "0.11.1"
plugin: "0.10.1"
image: /media/card-0-11.jpg
imageAlt: "A yellow car on a coast road in Forza Horizon 2, an Xbox 360 game."
---
Xbox 360 games on ARM handhelds now run with [Xendroid+](https://github.com/phforner0/Xendroid-Plus), which you may
know from Android. Here it runs as a Linux program, with no Android layer. So far it has been tested on the AYN Odin 3
only, with Forza Horizon 2, Blur and Halo 3: other games may not run as well.

<figure class="launch">
  <div class="screen">
    <video class="clip" muted loop playsinline controls preload="none" width="1280" height="674" poster="/media/xbox360.jpg" aria-label="A yellow car drives along a coast road in Forza Horizon 2.">
      <source src="/media/xbox360.mp4" type="video/mp4">
    </video>
  </div>
  <figcaption>Forza Horizon 2 with Xendroid+ on an AYN Odin&nbsp;3, at real speed.</figcaption>
</figure>

## Nothing to set up

Start an Xbox 360 game and Armcade downloads Xendroid+ the first time. If you played with Xenia Edge, your profiles
and saves carry over; the settings you changed there have to be set again. To go back, choose Xenia Edge on the Xbox
360's page or on a game's.

## How it runs

On the Odin 3, Forza Horizon 2 runs at 30 fps with the GPU at about 43%, at the console's own resolution. That is from
15 to 20 second logs, one or two runs each: [how it was
measured](https://github.com/armcade-dev/xendroid-plus-linux#performance).

The credit goes to the Xendroid+ developers and the Xenia team. The Linux build is Armcade's own and unofficial: if
something breaks, tell us, not them.

## Sega Saturn

[Saturn games](/systems#saturn) run through RetroArch, with RetroAchievements and multi-disc games as one entry. They
need a BIOS from your console, of the same region as your games.

## What to know

- Xendroid+ is ARM only. On x86_64, Xbox 360 games run with Xenia Edge.
- It is made for Adreno GPUs, the ones in Snapdragon handhelds.

## Also new since 0.8

- Xbox 360 settings for all games or for one: antialiasing, anisotropic filtering and more.
- Screen filters for the classic consoles, such as a CRT's lines.
- A fix for Xbox 360 games that could hang the GPU of Adreno 8xx handhelds, with Xenia Edge.
- A VSync setting for most emulators: turning it off reduces input lag.
- PlayStation 2 games on x86_64, with PCSX2.
