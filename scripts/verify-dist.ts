// Guards the "static HTML and CSS only" rule: after `astro build`, dist/ must
// hold no JavaScript and no <script> tags. Run by `pnpm build`.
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
      if (/<script\b/i.test(readFileSync(path, "utf8"))) problems.push(`${path}: <script> tag`);
    }
  }
}

walk(root);
if (pages === 0) problems.push("no HTML pages in dist/");
if (problems.length > 0) {
  console.error(`dist/ must be static HTML and CSS only:\n  ${problems.join("\n  ")}`);
  process.exit(1);
}
console.log(`dist/ ok: ${String(pages)} pages, no JavaScript.`);
