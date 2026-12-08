# jdan.app: notes for agents

Landing page for the Bogie games. Static Astro site, deployed to Cloudflare as a static-assets Worker (`docs/cloudflare.md`). Games live in `djavorszky/bogie`; keep this repo to the landing page.

## Rules

- Output is static HTML and CSS only. No client JavaScript, no server code, no SSR adapter. `pnpm build` enforces it.
- Game data and page copy live in `src/data/projects.ts`; `src/pages/[slug].astro` renders a page per game. Screenshots are 960×600 WebP in `public/shots/`.
- No links out to the games and no calls to action until Daniel says (they will be released later, free or paid).
- Pastel palette shared with the games; dark mode uses Glow's dusk.

## Check routine

Run `pnpm check` (format, lint, `astro check`, Vitest, build) before every commit and PR. Fix causes; never disable a rule or skip a test to get green.

## Pull requests

Daniel reviews on a phone: keep PR bodies short and include the Cloudflare preview link. Never commit screenshots of the page or embed them in PRs; attach them in the thread instead. Only the site's own images (`public/shots/`) belong in the repo.
