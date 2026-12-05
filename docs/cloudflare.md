# Cloudflare setup: jdan.app

The site deploys as a static-assets Worker, built by Cloudflare's own Git integration (Workers Builds), the same way as the Bogie games. GitHub holds no Cloudflare token. Labels may shift a little as Cloudflare updates its dashboard.

Production builds from `main` succeed once `wrangler.jsonc` is on `main`. Branch builds work as soon as the branch has it.

## 1. Create the Worker

1. [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → **Import a repository**.
2. If asked, give the Cloudflare GitHub app access to `djavorszky/jdan.app` too (it already has `bogie`).
3. Pick `jdan.app`.

## 2. Build settings

| Field                         | Value                          |
| ----------------------------- | ------------------------------ |
| Project name                  | `jdan-app` (as in wrangler)    |
| Production branch             | `main`                         |
| Root directory                | `/`                            |
| Build command                 | `pnpm build`                   |
| Deploy command                | `npx wrangler deploy`          |
| Non-production branch builds  | on                             |
| Non-production deploy command | `npx wrangler versions upload` |

Build variables:

| Variable       | Value     |
| -------------- | --------- |
| `NODE_VERSION` | `22`      |
| `PNPM_VERSION` | `10.28.0` |

Tap **Deploy**. PR previews land on `<branch>-jdan-app.<account>.workers.dev`, and Cloudflare comments the link on the PR.

## 3. Custom domain: bare jdan.app

1. **Workers & Pages** → **jdan-app** → **Settings** → **Domains & Routes** → **Add** → **Custom domain**.
2. Enter `jdan.app` → **Add domain**.
3. If Cloudflare says a DNS record already exists for `jdan.app`, delete that apex `A`/`AAAA`/`CNAME` record under **DNS** first (leave the `trains`, `glow`, `graphicon`, `descent` records alone), then add the domain again.

Optional: add `www.jdan.app` as a second custom domain the same way.

## Caching

There is no server code. `pnpm build` renders every page to HTML at build time, and the Worker serves `dist/` from Cloudflare's edge. `public/_headers` sets the cache rules: HTML revalidates by ETag on each visit (so a deploy shows at once), `/_astro/*` is immutable for a year, screenshots cache for a day.
