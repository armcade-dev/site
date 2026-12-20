# AGENTS.md

Rules for anyone, person or agent, changing this repository. The README says what the site serves; this file says
how to work on it.

## What this is

[armcade.dev](https://armcade.dev): the landing page (`public/index.html`), the CLI reference (`public/cli.html`)
and the installer (`public/install`), served by a Cloudflare Worker with static assets. No build step.

## Page

- `_headers` sets a strict Content-Security-Policy: no inline `<style>`, `style=""` or `<script>`. Styles go in
  `public/style.css`; scripts only as files from this site, and the page must work without them.
- Follow the [brand guide](brand/design-system/project/README.md):
  - Dark theme first; neutrals do the work. The sunset gradient only on the mark and at most one hero element.
  - The horizon cut once per page; no shadows or glows.
  - Space Grotesk for display, Inter for body, Pixelify Sans only for short uppercase labels.
- Copy: plain and short, no hype words, no exclamation marks. About games, not emulators. Say what each thing does
  and how it works, not how it is built.
- Motion is CSS only and stops with `prefers-reduced-motion`. Scroll-driven animation is an enhancement: without
  it, everything shows at once.
- The clip (`video.clip`, 720p H.264, no sound, with a poster) is the one exception: `media.js` plays it while on
  screen, with a Pause button, and never with `prefers-reduced-motion`. Without it, it is a poster with controls.
  No file name of a key or a firmware in a clip: blur it.
- One idea per section. A screenshot (`.shot`, WebP at 1920 and 960 wide, lazy) wherever a still says it; video only
  where motion is the point: the hero clip and the getting-started video. No screenshot shows the name of a key or
  a firmware file, or the RetroAchievements account.
- Facts about the CLI and the plugin (commands, output, settings) come from their repositories, not from memory.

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
- `src/worker.js` runs only at `/` and `/media/`. At `/`, curl and wget get the installer over https, and over plain
  http only a notice to use https. At `/media/` it serves byte ranges, which static assets do not, so videos seek.
  Static assets cap a file at 25 MiB.
- Test each path before merging: with Decky, Steam without Decky (yes, no, no terminal, `-y`, no password), without
  Steam. Stub `curl`, `sudo`, `passwd` and Decky's installer rather than running them for real on a development
  machine. The `.desktop` is tested on a device: downloaded from the browser, opened from the file manager.

## Checks

```sh
npm ci
npm run check    # what CI runs: wrangler deploy --dry-run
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
