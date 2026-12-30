// Usage: node .claude/skills/client-proposal/scripts/check-proposal.mjs <slug> [--live]
// Run after `npm run build`. With --live it checks cetup.io and waits up to a minute for the page.
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../../../..");
const [slug, flag] = process.argv.slice(2);
if (!slug) {
  console.error("Usage: check-proposal.mjs <slug> [--live]");
  process.exit(1);
}

const problems = [];
const need = (ok, message) => ok || problems.push(message);
const configFile = join(root, "src/config/proposals", `${slug}.ts`);
if (!existsSync(configFile)) {
  console.error(`No proposal config at ${configFile}`);
  process.exit(1);
}
const config = readFileSync(configFile, "utf8");
const path = `/proposal/${slug}`;
const isPage = (html) => html.includes("pr-title") && html.includes(path);

let html = "";
let sitemap = "";
if (flag === "--live") {
  const site = "https://cetup.io";
  for (let attempt = 0; attempt < 15 && !isPage(html); attempt++) {
    if (attempt) await new Promise((done) => setTimeout(done, 4000));
    html = await fetch(site + path, { cache: "no-store" }).then((res) => res.text(), () => "");
  }
  sitemap = await fetch(`${site}/sitemap.xml`).then((res) => res.text(), () => "");
} else {
  const file = join(root, "out/proposal", `${slug}.html`);
  if (existsSync(file)) html = readFileSync(file, "utf8");
  const map = join(root, "out/sitemap.xml");
  if (existsSync(map)) sitemap = readFileSync(map, "utf8");
}

need(isPage(html), flag === "--live" ? "The page isn't live yet." : "No built page. Run npm run build first.");
if (isPage(html)) {
  const main = html.slice(html.indexOf("<main"), html.indexOf("</main>"));
  const text = main.replace(/<[^>]+>/g, " ");
  need(/<meta name="robots" content="noindex/.test(html), "The page is missing its noindex tag.");
  need(!/TODO|\{\{/.test(text), "The page still shows a TODO.");
  need(!/[\u2013\u2014]/.test(text), "The page has an em or en dash.");
  need(slug === "agassi" || !/Agassi|Zealdash/.test(text), "The page mentions Agassi or Zealdash.");
  need(!/\$0\b/.test(text), "The forecast shows $0. Set dealValue.");
  for (const [, id] of main.matchAll(/href="#([^"]+)"/g)) {
    need(main.includes(`id="${id}"`), `A link points to #${id}, which isn't on the page.`);
  }
  if (flag !== "--live") {
    for (const [, src] of main.matchAll(/<img[^>]* src="(\/[^"]+)"/g)) {
      need(existsSync(join(root, "public", src)), `Missing image: public${src}`);
    }
  }
}
need(sitemap && !sitemap.includes(path), "The page is in the sitemap, or the sitemap couldn't be read.");
need(!config.includes("TODO"), "The config still has a TODO.");
need(/lane\([2-9]/.test(config) || slug === "agassi" || !/co-founder|team member|your (whole )?team/i.test(config), "There's only one sender lane, but the copy still mentions a co-founder or team.");
need(!/fathom\.video|loom\.com\/looms|[\w.]+@[\w-]+\.\w+/i.test(config), "The config has a call link or an email address. This repo is public.");

if (problems.length) {
  console.error("Not ready:\n" + problems.map((problem) => `- ${problem}`).join("\n"));
  process.exit(1);
}
console.log(`All checks passed for ${flag === "--live" ? "https://cetup.io" : ""}${path}`);
