# AGENTS.md

Rules for anyone, person or agent, changing this repository. The README says what the site serves; this file says
how to work on it.

## What this is

[armcade.dev](https://armcade.dev): the landing page (`src/index.njk`) and the pages it leads to, the blog
(`src/blog/`), the CLI reference (`src/cli.njk`) and the installer (`public/install`). Eleventy builds `src/` and
copies `public/` into `_site/`, which a Cloudflare Worker serves as static assets. Nothing runs at request time but
`worker/index.js`.

## Page

- `_headers` sets a strict Content-Security-Policy: no inline `<style>`, `style=""` or `<script>`. Styles go in
  `public/style.css`; scripts only as files from this site, and the page must work without them. JSON-LD is data, which
  the policy does not block: the one `<script>` allowed inline.
- Every page has its own title (60 characters or fewer) and description (155 or fewer): the check says when not.
- Follow the [brand guide](brand/design-system/project/README.md):
  - Dark theme first; neutrals do the work. The sunset gradient only on the mark and at most one hero element.
  - The horizon cut once per page; no shadows or glows.
  - Space Grotesk for display, Inter for body, Pixelify Sans only for short uppercase labels.
- Copy: plain and short, no hype words, no exclamation marks. A headline is one phrase, not a sentence and its
  sequel ("It does this. Then that."). About games, not emulators. Say what each thing does
  and how it works, not how it is built.
- Motion is CSS only and stops with `prefers-reduced-motion`. Scroll-driven animation is an enhancement: without
  it, everything shows at once.
- Colour comes from the games, not from the interface. Bands as wide as the window (the covers under the hero,
  `.stage`) take turns with quiet, contained sections, and no composition comes twice in a row.
- Armcade's own screens are grey: show them only as a tight crop of one idea (`.crop`, `.fix`, `.choice`), never as
  a whole 16:9 screen. Where a phone cannot read a crop, a tighter one goes in a `<picture>` (`-m.webp`).
- Video only where it shows Armcade at work, and little of it: loops (`video.clip`: a game started from Steam, or
  running on an emulator a post is about, one a page), 4 to 8 seconds of H.264 without sound, under 1.5 MB, with a
  poster, at the size of a screen; and the getting-started video. A game's own title screen says nothing about
  Armcade: not as a loop.
  `media.js` plays a loop while it is on screen and stops the covers' drift, each with a Pause button that is always
  visible. Never with `prefers-reduced-motion`; without the script, a loop is a poster with controls.
- No still or loop shows Steam's top bar (the account's avatar, the clock): cut below it. Nothing, the
  getting-started video included, shows the name of a key or a firmware file, or the RetroAchievements account: crop
  it out, or blur it.
- `public/media/` is derived from the recordings by scripts kept with them, outside this repository: change the
  script and run it again rather than editing a file by hand. WebP for stills, a JPEG for posters and the social
  card (`card.jpg`).
- Nothing to press is smaller than 44px. What a script changes on the page is said in a `role="status"`.
- A phone cannot run the installer: there `send.js` turns the download into "Send to my handheld" (the share sheet,
  or the page's address copied). Without the script the download stays.
- The landing says what Armcade is, that it can be trusted and how to install it; detail goes to `/features`, `/systems`
  and `/faq`. Its anchors (`#features`, `#systems`, `#switch-2`, `#film`, `#install`, `#faq`) are linked from posts out
  there: they stay. The questions it shares with `/faq` are in `src/_includes/questions.njk`.
- `src/_data/site.js` holds the current versions and their date, from the two changelogs: update it with each release.
- `src/_data/systems.js` holds every system, what runs it and what it needs: `/systems`, the landing's names and their
  count come from it. Update it with each release that adds or changes one; only what is released goes in.
- Facts about the CLI, the plugin and the installer (commands, output, settings, paths, what uninstalling removes)
  come from their repositories, not from memory.

## Blog

- A post per big release, `src/blog/<slug>.md` (front matter: `blog.11tydata.js`); the slug says the subject, not the
  version. The list, the feed, the sitemap and the landing's latest release follow from it.
- `published` is the day the page goes live, `released` the release's: a post written later is never backdated.
- What you can do now, where it was tested, what does not work yet, then the rest in a few bullets: 250 to 400 words,
  not the changelog. Credit and link the emulator in the first paragraph that names it.
- A performance figure needs the game, the device, the resolution and how it was measured.
- A card of its own (1200x630, `card-<version>.jpg`), from `build-site-cards.sh`, kept with the recordings.

## Installer

- `public/install` is POSIX `sh`, run as `curl -fsS https://armcade.dev | sh`. Everything sits in functions and
  `main` runs on the last line, so a half-downloaded script does nothing.
- `public/install-armcade.desktop` runs that same line in a terminal, for desktop mode without typing it. Handhelds
  have no keyboard, so the window closes on its own 5 seconds after a success, and stays open after a failure (a
  failed download pipes `exit 1` to `sh`). Like Decky's own `.desktop`, it is served as a download (`_headers`).
- sudo is used only to install Decky Loader and in the plugin's fallback. A user with no password (SteamOS's `deck`
  out of the box) can never pass sudo, so the installer checks first and says what to do instead.
- The plugin is installed through Decky Loader's local API (its "Install from URL" path), so no sudo is needed;
  that API is internal and undocumented, so any failure falls back to copying the plugin with sudo.
- Every Armcade download is checked against its release's `SHA256SUMS`. Ask before installing anything that is not
  Armcade (Decky Loader); `-y` answers yes for runs without a terminal.
- `worker/index.js` runs only at `/` and `/media/`. At `/`, curl and wget get the installer over https, and over plain
  http only a notice to use https. At `/media/` it serves byte ranges, which static assets do not, so videos seek.
  Static assets cap a file at 25 MiB.
- Test each path before merging: with Decky, Steam without Decky (yes, no, no terminal, `-y`, no password), without
  Steam. Stub `curl`, `sudo`, `passwd` and Decky's installer rather than running them for real on a development
  machine. The `.desktop` is tested on a device: downloaded from the browser, opened from the file manager.

## Checks

```sh
npm ci
npm run check    # what CI runs: the build, scripts/check-site.mjs, wrangler deploy --dry-run
npm run dev      # local preview
```

## Git

- [Conventional Commits](https://www.conventionalcommits.org/): `type(scope): subject`, imperative, ≤ 72 chars.
  One logical change per commit.
- Branches `feat/<topic>` or `fix/<topic>`, merged into `main` with `git merge --no-ff` once CI is green. Never
  commit on `main` or rewrite it. Pushing `main` deploys the site.
- Push only when asked.
- This repository is public: no account id, token or other credential goes into a file. CI reads its own from
  GitHub Actions secrets.
- Docs are minimal, lines ≤ 120 characters, updated in the same commit as the code.
