# jdan.app

The landing page for [jdan.app](https://jdan.app): one card per game (Trains, Glow, Graphicon, Descent), each linking to its own subdomain. The games themselves live in the Bogie repo.

Built with [Astro](https://astro.build) in static mode: the build writes plain HTML and CSS, and the page ships no JavaScript (`scripts/verify-dist.ts` fails the build if any appears). Cloudflare serves `dist/` as a static-assets Worker; see [docs/cloudflare.md](docs/cloudflare.md).

```sh
pnpm install
pnpm dev     # local server, --host for phones on the LAN
pnpm build   # static build to dist/, then checks it holds no JS
pnpm check   # format, lint, astro check, tests, build
```

## Adding or updating a game

Edit `src/data/projects.ts` (order there is order on the page; `kind: "teacher"` puts a game under "Learn by playing", `kind: "game"` under "Play") and put a 960×600 WebP screenshot at `public/shots/<slug>.webp`. The game must be served at `<slug>.jdan.app`.
