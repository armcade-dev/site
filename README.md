# armcade.dev

The source of [armcade.dev](https://armcade.dev), the website of [Armcade](https://github.com/armcade-dev/armcade):
retro games in the Steam library of ARM handhelds. [Discord](https://discord.gg/xChZfWQVYz).

| URL | What |
|---|---|
| [armcade.dev](https://armcade.dev) | What Armcade is, and how to install it |
| [armcade.dev/features](https://armcade.dev/features) | What it does, in detail |
| [armcade.dev/systems](https://armcade.dev/systems) | Every system: what runs it, its files, what you add |
| [armcade.dev/blog](https://armcade.dev/blog) | What each big release brings; its feed is [feed.xml](https://armcade.dev/feed.xml) |
| [armcade.dev/faq](https://armcade.dev/faq) | Every question, and what the installer does |
| [armcade.dev/cli](https://armcade.dev/cli) | The CLI reference |
| `curl -fsS https://armcade.dev \| sh` | The installer: the plugin (and Decky Loader, if you say so), or the CLI on its own |
| [armcade.dev/install-armcade.desktop](https://armcade.dev/install-armcade.desktop) | The same installer for desktop mode: opened from the file manager, it runs the `curl` line in a terminal |
| [armcade.dev/install](https://armcade.dev/install) | The installer's source, to read before running it |

A static site, built with [Eleventy](https://www.11ty.dev/) and served by a Cloudflare Worker with static assets.

| Path | What |
|---|---|
| `src/` | The pages, as templates: `index.njk`, `systems.njk`, `cli.njk`…; `blog/`, a Markdown file per post; `_includes/`, what they share (head, navigation, mark, footer); `_data/`, what they are filled with |
| `public/` | Files served as they are: `style.css`, `copy.js` (copy buttons), `media.js` (plays the loops), `send.js` (on a phone, sends the page to the handheld), `install`, `install-armcade.desktop`, `media/` (the loops and their posters, the getting-started video, covers and crops of screens) |
| `_site/` | The site as served, which the build writes; not in git |
| `worker/index.js` | At `/`, curl and wget get `install`, so `curl -fsS https://armcade.dev \| sh` works; at `/media/`, byte ranges |
| `wrangler.jsonc` | The Worker: its code, assets directory and the `armcade.dev` custom domain |
| `brand/` | Logo files and the style guide's source (`design-system/project/`), and `terminal-mark.py`, which draws the installer's mark; the page's colours and type come from it |
| `.github/workflows/ci.yml` | Checks every pushed branch; deploys `main` |

## Development

```sh
npm ci
npm run dev      # local preview at http://localhost:8787
npm run build    # writes _site/
npm run check    # what CI runs: the build and wrangler deploy --dry-run
```

`_headers` sets a strict Content-Security-Policy: no inline `<style>`, `style=""` or `<script>`. Styles go in
`public/style.css`; the three scripts, `public/copy.js`, `public/media.js` and `public/send.js`, run the copy buttons,
play the loops and, on a phone, send the page to the handheld. The page works without them.

Copy follows the [brand guide](brand/design-system/project/README.md): plain and short, about games rather than
emulators. Fixes and ideas are welcome as issues or pull requests; CI does not run on a pull request from a fork, so a
maintainer runs the check before merging.

## Deploy

Every push to `main` deploys, after the check passes. By hand: `npm run deploy`, logged in with `wrangler login`.

CI needs two repository secrets (Settings › Secrets and variables › Actions):

| Secret | Value |
|---|---|
| `CLOUDFLARE_ACCOUNT_ID` | The Cloudflare account that holds the `armcade.dev` zone |
| `CLOUDFLARE_API_TOKEN` | A token limited to that account and zone: *Workers Scripts: Edit* and *Workers Routes: Edit* |

This repository is public: no account id, token or other credential goes into a file. `.gitignore` covers
`.dev.vars*` and `.env*` for the day endpoints need local secrets. The workflow runs on `push` only, so a pull
request from a fork never runs with the secrets.

## License

[GNU GPL v3 only](LICENSE), like the rest of Armcade.
