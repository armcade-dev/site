---
title: "RetroAchievements on Steam game pages: Armcade 0.6"
heading: "RetroAchievements, on each game's page in Steam"
description: "See your RetroAchievements progress, badges and next milestone on a game's page in Steam. Armcade 0.6 also runs 3DS games with Azahar RF."
published: 2027-01-02
released: 2026-12-19
cli: "0.6.0"
plugin: "0.4.0"
image: /media/card-0-6.jpg
imageAlt: "Super Mario World's page in Steam, with its RetroAchievements progress above the Play button."
---
Your progress in a retro game now shows where a Steam game shows its own: on its page, above Play. Open Your Stuff and
the badges are there too.

<figure class="still">
  <img src="/media/page.webp" width="1920" height="540" decoding="async" alt="Super Mario World's page in Steam: a line with story step 1 of 2 and 20 of 89 achievements, above the Play button.">
  <img src="/media/badges.webp" width="1814" height="376" loading="lazy" decoding="async" alt="The same game's achievements in Steam: story 1 of 2, next milestone Bowser Disposer, 20 of 89, and the badges of six achievements already earned.">
  <figcaption>Super Mario World in Steam: its page, and its achievements under Your Stuff.</figcaption>
</figure>

## How far you are, and what you can still miss

The achievements come from [RetroAchievements](https://retroachievements.org/) and are made by its community. Sign in
once in Armcade and each game shows:

- how many you have, and the points they give;
- how far you are in its story, what comes next, and whether you have beaten it;
- the ones you can still miss, before you play past them;
- the full list, by all, pending, earned, story and missable.

It works for PlayStation, PlayStation 2, PSP, GameCube, Wii and the classic consoles. Your games list shows a count
for each game as well.

## What to know

- A game needs a set of achievements, and a dump that RetroAchievements knows. If yours is not recognised, the page
  says so.
- The Dolphin build Armcade installs cannot make encrypted connections to RetroAchievements, so Armcade has it use an
  unencrypted one. For GameCube and Wii games your sign-in token, never your password, can be read on the way: do not
  sign in on a network you do not trust.

## Also new

- 3DS games run with [Azahar RF](https://github.com/rfandango/azahar-rf), a version of Azahar tuned for the Adreno
  GPUs of these handhelds. Your Azahar settings and saves carry over.
- GameCube and Wii games in RVZ files get their achievements too.
