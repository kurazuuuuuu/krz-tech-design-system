// 見本(showcase)の節を撮って docs/images/ に置く。README と docs に貼る画像
// 使い方: pnpm showcase && node scripts/screenshots.mjs   (Playwright が要る: npx playwright install chromium)
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { chromium } from "playwright";

const root = new URL("../", import.meta.url).pathname;
const dir = join(root, ".showcase");
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript" };
const server = createServer(async (req, res) => {
  const path = join(dir, req.url === "/" ? "index.html" : req.url.slice(1));
  try {
    res.writeHead(200, { "content-type": types[extname(path)] ?? "application/octet-stream" }).end(await readFile(path));
  } catch {
    res.writeHead(404).end();
  }
}).listen(0);
const url = `http://localhost:${server.address().port}/`;

const shots = [
  ["hero", "header.mast"],
  ["color", "#color"],
  ["components", ["#buttons", "#inputs", "#chips"]],
  ["site", "#site .site"],
  ["dark", "#dark .dark"],
];
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 2 });
await page.goto(url);
await page.evaluate(() => document.fonts.ready);
// スクロールで出る部品を先に出しておく
await page.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-revealed")));
await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; } nav.toc { position: static !important; }" });
for (const [name, sel] of shots) {
  const sels = [sel].flat();
  const boxes = await Promise.all(sels.map((s) => page.locator(s).boundingBox()));
  const x = Math.min(...boxes.map((b) => b.x)), y = Math.min(...boxes.map((b) => b.y));
  const clip = { x, y, width: Math.max(...boxes.map((b) => b.x + b.width)) - x, height: Math.max(...boxes.map((b) => b.y + b.height)) - y };
  await page.screenshot({ path: join(root, "docs/images", `${name}.png`), clip, fullPage: true });
  console.log(name);
}
await browser.close();
server.close();
