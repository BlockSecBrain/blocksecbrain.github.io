// Renders the unchanged logo mark (public/logo-mark.svg) to PNG files (task WS0-09):
//   public/brand/logo-512.png   512x512, brand blue mark on the dark page colour
//   public/apple-touch-icon.png 180x180, same artwork
// Run: bun scripts/render-brand-png.ts   (CHROMIUM_PATH overrides the browser binary)
import { chromium } from "@playwright/test";
import { mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const svg = readFileSync(join(ROOT, "public/logo-mark.svg"), "utf8");
const css = readFileSync(join(ROOT, "src/app/globals.css"), "utf8");
const tok = (n: string) => css.match(new RegExp(`--${n}:\\s*(#[0-9a-fA-F]{6})`))![1];
const BG = tok("bg-0");
const BRAND = tok("brand");

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH ?? "/snap/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  mkdirSync(join(ROOT, "public/brand"), { recursive: true });
  for (const [size, out] of [
    [512, "public/brand/logo-512.png"],
    [180, "public/apple-touch-icon.png"],
  ] as const) {
    const page = await browser.newPage({ viewport: { width: size, height: size }, deviceScaleFactor: 1 });
    const pad = Math.round(size * 0.14);
    await page.setContent(
      `<!doctype html><html><body style="margin:0;background:${BG};width:${size}px;height:${size}px;display:grid;place-items:center">` +
        `<div style="width:${size - pad * 2}px;height:${size - pad * 2}px;color:${BRAND}">` +
        svg.replace("<svg ", '<svg width="100%" height="100%" ') +
        `</div></body></html>`,
    );
    await page.screenshot({ path: join(ROOT, out), omitBackground: false });
    await page.close();
    console.log(`wrote ${out} (${size}x${size})`);
  }
} finally {
  await browser.close();
}
