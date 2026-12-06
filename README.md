# armcade.dev

The website of [Armcade](https://github.com/armcade-dev/armcade): a static landing page served by a Cloudflare
Worker with static assets, and the install script. No build step.

| Path | What |
|---|---|
| `public/` | The site as served; `copy.js` runs the copy buttons, `install` is the install script |
| `src/worker.js` | Runs only at `/`: curl and wget get `install`, so `curl -fsS https://armcade.dev \| sh` works |
| `wrangler.jsonc` | The Worker: its code, assets directory and the `armcade.dev` custom domain |
| `brand/` | Logo files and the style guide's source (`design-system/project/`); the page's colours and type come from it |
| `.github/workflows/ci.yml` | Checks every pushed branch; deploys `main` |

## Development

```sh
npm ci
npm run dev      # local preview at http://localhost:8787
npm run check    # what CI runs: wrangler deploy --dry-run
```

`_headers` sets a strict Content-Security-Policy: no inline `<style>`, `style=""` or `<script>`. Styles go in
`public/style.css`; the only script, `public/copy.js`, runs the copy buttons. The page works without it.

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
