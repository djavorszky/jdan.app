# jdan.app

The landing page for [jdan.app](https://jdan.app): a home page with one card per game (Trains, Glow, Graphicon, Descent) and a page per game at `/<slug>/`. No links out to the games yet: they aren't released. The games themselves live in the Bogie repo.

Built with [Astro](https://astro.build) in static mode: the build writes plain HTML and CSS, and the site ships no JavaScript and no links out (`scripts/verify-dist.ts` fails the build on either). Cloudflare serves `dist/` as a static-assets Worker; see [docs/cloudflare.md](docs/cloudflare.md).

```sh
pnpm install
pnpm dev     # local server, --host for phones on the LAN
pnpm build   # static build to dist/, then checks it holds no JS
pnpm check   # format, lint, astro check, tests, build
```

## Adding or updating a game

Edit `src/data/projects.ts` (order there is order on the page; `kind: "teacher"` puts a game under "Learn by playing", `kind: "game"` under "Play") and put 960×600 WebP screenshots in `public/shots/`: the hero at `<slug>.webp`, the rest named in its `shots`. Tests fail on a missing or unused screenshot.
