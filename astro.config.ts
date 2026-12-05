import { defineConfig } from "astro/config";

// Fully static: `astro build` writes plain HTML and CSS to dist/, and the
// page ships no JavaScript. Cloudflare serves dist/ as static assets.
export default defineConfig({
  site: "https://jdan.app",
  output: "static",
  trailingSlash: "ignore",
  build: { inlineStylesheets: "always" },
});
