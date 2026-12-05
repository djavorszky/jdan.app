# jdan.app: notes for agents

Landing page for the Bogie games. Static Astro site, deployed to Cloudflare as a static-assets Worker (`docs/cloudflare.md`). Games live in `djavorszky/bogie`; keep this repo to the landing page.

## Rules

- Output is static HTML and CSS only. No client JavaScript, no server code, no SSR adapter. `pnpm build` enforces it.
- Game data lives in `src/data/projects.ts`; screenshots are `public/shots/<slug>.webp`, 960×600.
- Pastel palette shared with the games; dark mode uses Glow's dusk.

## Check routine

Run `pnpm check` (format, lint, `astro check`, Vitest, build) before every commit and PR. Fix causes; never disable a rule or skip a test to get green.

## Pull requests

Daniel reviews on a phone: keep PR bodies short, include a screenshot of the page and the Cloudflare preview link.
