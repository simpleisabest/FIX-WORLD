import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { chromium } from "playwright";

const source = readFileSync("fix-world-favicon.png");
assert.deepEqual(readFileSync("public/brand/fix-world-favicon-original.png"), source);
const fingerprint = createHash("sha256").update(source).digest("hex").slice(0, 12);
const base = `/brand/favicon-${fingerprint}`;
const files = readdirSync(`public${base}`).filter((name) => name.endsWith(".png"));
assert.equal(files.length, 6);
for (const name of files) {
  const size = name === "apple-touch-icon.png" ? 180 : Number(name.match(/(\d+)x\d+/)[1]);
  const png = readFileSync(`public${base}/${name}`);
  assert.equal(png.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
  assert.equal(png.readUInt32BE(16), size);
  assert.equal(png.readUInt32BE(20), size);
  if (size <= 48) assert.ok(png.length < 10_000, "Browser icon must be small");
}
const ico = readFileSync("app/favicon.ico");
assert.equal(ico.readUInt16LE(0), 0);
assert.equal(ico.readUInt16LE(2), 1);
assert.equal(ico.readUInt16LE(4), 3);
for (const [index, size] of [16, 32, 48].entries()) {
  const offset = 6 + index * 16;
  assert.equal(ico[offset], size);
  assert.equal(ico[offset + 1], size);
  const length = ico.readUInt32LE(offset + 8);
  const position = ico.readUInt32LE(offset + 12);
  assert.deepEqual(ico.subarray(position, position + length), readFileSync(`public${base}/favicon-${size}x${size}.png`));
}
console.log("Asset QA PASS: preserved source, six PNG dimensions, three ICO frames");

const url = process.env.QA_BASE_URL ?? "http://127.0.0.1:3002";
const browser = await chromium.launch({ ...(existsSync("/usr/bin/chromium") ? { executablePath: "/usr/bin/chromium" } : {}), headless: true });
try {
  const locales = Object.keys(JSON.parse(readFileSync("lib/translations.json", "utf8")));
  for (const locale of locales) {
    for (const colorScheme of ["light", "dark"]) {
      const page = await browser.newPage({ colorScheme, viewport: { width: 390, height: 844 } });
      await page.goto(`${url}/${locale}`, { waitUntil: "networkidle" });
      const metadata = await page.evaluate(() => ({
        icons: [...document.querySelectorAll('link[rel="icon"]')].map((link) => ({ href: link.getAttribute("href"), sizes: link.getAttribute("sizes") })),
        apple: document.querySelector('link[rel="apple-touch-icon"]')?.getAttribute("href"),
        manifest: document.querySelector('link[rel="manifest"]')?.getAttribute("href"),
        title: document.title,
        canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href"),
        robots: document.querySelector('meta[name="robots"]')?.getAttribute("content"),
      }));
      assert.ok(metadata.icons.some((icon) => icon.href.startsWith("/favicon.ico")));
      assert.ok(!metadata.icons.some((icon) => icon.href === "data:,"));
      for (const size of [16, 32, 48]) assert.ok(metadata.icons.some((icon) => icon.href === `${base}/favicon-${size}x${size}.png` && icon.sizes === `${size}x${size}`));
      assert.equal(metadata.apple, `${base}/apple-touch-icon.png`);
      assert.equal(metadata.manifest, `${base}/manifest.webmanifest`);
      assert.ok(metadata.title.includes("FIX WORLD"));
      assert.ok(metadata.canonical.endsWith(`/${locale}`));
      assert.ok(metadata.robots.includes("index") && !metadata.robots.includes("noindex"));
      const manifestResponse = await page.request.get(`${url}${metadata.manifest}`);
      assert.equal(manifestResponse.status(), 200);
      const manifest = await manifestResponse.json();
      assert.deepEqual(manifest.icons.map((icon) => icon.sizes), ["192x192", "512x512"]);
      assert.equal(manifest.name, "FIX WORLD");
      for (const asset of [...metadata.icons.map((icon) => icon.href), metadata.apple, ...manifest.icons.map((icon) => icon.src)]) {
        const response = await page.request.get(`${url}${asset}`);
        assert.equal(response.status(), 200, asset);
        assert.ok(response.headers()["content-type"].startsWith("image/"), asset);
      }
      assert.equal(await page.locator(".brand img").count(), 2);
      for (const image of await page.locator(".brand img").all()) {
        await image.scrollIntoViewIfNeeded();
        await image.evaluate((img) => img.decode());
        assert.equal(await image.getAttribute("src"), "/brand/fix-world-logo-web.webp");
      }
      // Render exact-size icons for visual review against both browser theme backgrounds.
      await page.setContent(`<body style="background:${colorScheme === "dark" ? "#111" : "#fff"};padding:24px;display:flex;gap:24px;align-items:center">${[16, 32, 48, 180, 192, 512].map((size) => `<img alt="FIX WORLD ${size}" width="${size}" height="${size}" src="${url}${base}/${size === 180 ? "apple-touch-icon.png" : size < 100 ? `favicon-${size}x${size}.png` : `icon-${size}x${size}.png`}">`).join("")}</body>`);
      for (const image of await page.locator("img").all()) await image.evaluate((img) => img.decode());
      await page.setViewportSize({ width: 1300, height: 600 });
      await page.screenshot({ path: `/tmp/fix-world-favicon-${locale}-${colorScheme}.png` });
      await page.close();
    }
  }
} finally {
  await browser.close();
}
console.log("Metadata/Favicon QA PASS: all 15 locales, light/dark themes, browser icons, Apple icon, manifest, HTTP assets, retained logos");
