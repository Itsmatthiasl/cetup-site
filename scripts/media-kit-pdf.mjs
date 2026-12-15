import { spawn, execSync } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const port = process.env.PDF_PORT || "4173";
const url = `http://127.0.0.1:${port}/partners`;
const outFile = path.join(root, "public", "matt-laroche-media-kit.pdf");

function installChromium() {
  execSync("npx playwright install chromium", { cwd: root, stdio: "inherit" });
}

async function launchBrowser() {
  const attempts = [{}, { chromiumSandbox: false, args: ["--no-sandbox", "--disable-dev-shm-usage"] }];
  let installed = false;
  let lastError = new Error("Could not launch Chromium");
  for (const options of attempts) {
    try {
      return await chromium.launch({ headless: true, ...options });
    } catch (error) {
      lastError = error;
      const message = String(error);
      const missing = message.includes("Executable doesn't exist") || message.includes("playwright install");
      if (missing && !installed) {
        installChromium();
        installed = true;
        try {
          return await chromium.launch({ headless: true, ...options });
        } catch (retryError) {
          lastError = retryError;
        }
      }
    }
  }
  throw lastError;
}

async function waitForPage() {
  const started = Date.now();
  while (Date.now() - started < 180000) {
    try {
      const response = await fetch(url);
      if (response.ok) {
        const html = await response.text();
        if (html.includes("Matt Laroche") && html.includes("Book a slot")) return;
      }
    } catch {
      /* server still booting */
    }
    await delay(400);
  }
  throw new Error(`Timed out waiting for ${url}`);
}

function startServer() {
  const child = spawn("npx", ["next", "dev", "--port", port, "--hostname", "127.0.0.1"], {
    cwd: root,
    stdio: ["ignore", "pipe", "pipe"],
    detached: true,
    env: { ...process.env, BROWSER: "none" },
  });
  child.stdout.on("data", (chunk) => process.stdout.write(chunk));
  child.stderr.on("data", (chunk) => process.stderr.write(chunk));
  return child;
}

function stopServer(child) {
  if (!child?.pid) return;
  try {
    process.kill(-child.pid, "SIGTERM");
  } catch {
    child.kill("SIGTERM");
  }
}

const server = startServer();

try {
  await waitForPage();
  const browser = await launchBrowser();
  try {
    const page = await browser.newPage();
    await page.emulateMedia({ media: "print" });
    const response = await page.goto(url, { waitUntil: "load" });
    if (!response || !response.ok()) {
      throw new Error(`GET /partners returned ${response ? response.status() : "no response"}`);
    }
    await page.locator("h1").waitFor();
    await page.evaluate(async () => {
      await document.fonts.ready;
    });
    await page.pdf({
      path: outFile,
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
      margin: { top: "0", right: "0", bottom: "0", left: "0" },
    });
  } finally {
    await browser.close();
  }
  console.log(`Wrote ${outFile}`);
} finally {
  stopServer(server);
}
