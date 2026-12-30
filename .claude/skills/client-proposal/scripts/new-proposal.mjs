// Usage: node .claude/skills/client-proposal/scripts/new-proposal.mjs <slug> "<Full Name>" "<Company>"
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const skill = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const root = resolve(skill, "../../..");
const [slug, name, company] = process.argv.slice(2).map((value) => value.trim());

function stop(message) {
  console.error(message);
  process.exit(1);
}

if (!slug || !name || !company) stop('Usage: new-proposal.mjs <slug> "<Full Name>" "<Company>"');
if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(slug)) stop("The slug must be lowercase letters, numbers and single hyphens, for example: agassi");
if (/["\\\n]/.test(name + company)) stop("Names can't contain double quotes, backslashes or line breaks.");

const config = join(root, "src/config/proposals", `${slug}.ts`);
const page = join(root, "src/app/proposal", slug, "page.tsx");
for (const file of [config, page]) if (existsSync(file)) stop(`Already exists, nothing changed: ${file}`);

const values = {
  SLUG: slug,
  NAME: name,
  FIRST: name.split(/\s+/)[0],
  COMPANY: company,
  VAR: slug.replace(/-([a-z0-9])/g, (_, letter) => letter.toUpperCase()) + "Proposal",
};
const fill = (file) =>
  readFileSync(join(skill, "templates", file), "utf8").replace(/\{\{([A-Z]+)\}\}/g, (_, key) => values[key]);

mkdirSync(dirname(page), { recursive: true });
writeFileSync(config, fill("config.template"));
writeFileSync(page, fill("page.template"));
console.log(`Created:\n  ${config}\n  ${page}\n\nNext: replace every TODO in the config.`);
