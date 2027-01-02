---
title: "Original Xbox and Xbox 360 games in Steam: Armcade 0.4"
heading: "Original Xbox and Xbox 360 games, in Steam"
description: "Armcade 0.4 adds original Xbox and Xbox 360 games to Steam on ARM handhelds, uses the emulators you have as Flatpaks and sets up the Wii Remote."
published: 2027-01-02
released: 2026-12-15
cli: "0.4.0"
plugin: "0.3.0"
image: /media/card-0-4.jpg
imageAlt: "A skater grinds along a wall in Jet Set Radio Future, an original Xbox game."
---
Original Xbox and Xbox 360 games can sit in your Steam library with the rest. Both were early in this release; for
Xbox 360, the emulator on ARM has changed since, in [Armcade 0.11](/blog/xbox-360-xendroid-sega-saturn).

<figure class="still">
  <img src="/media/xbox-jsrf.webp" width="1080" height="810" decoding="async" alt="A skater rides along a concrete wall in Jet Set Radio Future.">
  <figcaption>Jet Set Radio Future on an AYN Odin&nbsp;3, recorded after this release.</figcaption>
</figure>

Original Xbox games run with [hakuX-lr](https://github.com/portare-ch/hakuX-lr), in RetroArch, and Xbox 360 games with
[Xenia Edge](https://github.com/has207/xenia-edge). Neither needs a BIOS. Armcade tells the games by their content, so
the file's name does not matter.

## What to know

Original Xbox support shipped before it had been tried on a handheld; it was checked on the Odin 3 after the release.
On Xbox 360, some games ran slowly or showed graphics glitches.

## Also new

- Emulators you installed as Flatpaks are found and used as they are, with their own settings.
- Wii games can be played with the handheld's controls as a Wii Remote: with a Nunchuk, alone, sideways or as a
  Classic Controller. It can be set for one game.
- An Open button for every installed emulator, for what Armcade has no setting for.
