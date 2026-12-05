// Guards two rules after `astro build`. Static HTML and CSS only: no
// JavaScript files and no <script> tags. No links out of the site yet: the
// games aren't released, so no <a> may point at another host. Run by `pnpm build`.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("../dist/", import.meta.url).pathname;
const problems: string[] = [];
let pages = 0;

function walk(dir: string): void {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) walk(path);
    else if (/\.m?js$/.test(entry.name)) problems.push(`${path}: JavaScript file`);
    else if (entry.name.endsWith(".html")) {
      pages++;
      const html = readFileSync(path, "utf8");
      if (/<script\b/i.test(html)) problems.push(`${path}: <script> tag`);
      for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="([^"]*)"/gi)) {
        if (/^(https?:)?\/\//i.test(href ?? ""))
          problems.push(`${path}: link out to ${String(href)}`);
      }
    }
  }
}

walk(root);
if (pages === 0) problems.push("no HTML pages in dist/");
if (problems.length > 0) {
  console.error(`dist/ must be static HTML and CSS with no links out:\n  ${problems.join("\n  ")}`);
  process.exit(1);
}
console.log(`dist/ ok: ${String(pages)} pages, no JavaScript, no links out.`);
