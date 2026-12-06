import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { chromium } from "playwright";

// Brand mascot icons: transparent PNGs (no square tile behind the character),
// a multi-frame ICO and a manifest that only advertises the transparent art.
const base = "/brand/mascot";
const pngs = {
  "favicon-16x16.png": 16,
  "favicon-32x32.png": 32,
  "favicon-48x48.png": 48,
  "apple-touch-icon.png": 180,
  "icon-192.png": 192,
  "icon-512.png": 512,
};
for (const [name, size] of Object.entries(pngs)) {
  const png = readFileSync(`public${base}/${name}`);
  assert.equal(png.subarray(0, 8).toString("hex"), "89504e470d0a1a0a", `${name} is a PNG`);
  assert.equal(png.readUInt32BE(16), size, `${name} width`);
  assert.equal(png.readUInt32BE(20), size, `${name} height`);
  assert.equal(png[25], 6, `${name} is RGBA (colour type 6) so the background can be transparent`);
  if (size <= 48) assert.ok(png.length < 10_000, `${name} stays small for the browser tab`);
}

const ico = readFileSync(`public${base}/favicon.ico`);
assert.equal(ico.readUInt16LE(0), 0);
assert.equal(ico.readUInt16LE(2), 1);
assert.equal(ico.readUInt16LE(4), 3, "ICO carries three frames");
for (const [index, size] of [16, 32, 48].entries()) {
  const offset = 6 + index * 16;
  assert.equal(ico[offset], size);
  assert.equal(ico[offset + 1], size);
  assert.equal(ico.readUInt16LE(offset + 6), 32, "32-bit frames keep the alpha channel");
  const length = ico.readUInt32LE(offset + 8);
  const position = ico.readUInt32LE(offset + 12);
  assert.ok(length > 0 && position + length <= ico.length);
}

const manifest = JSON.parse(readFileSync(`public${base}/manifest.webmanifest`, "utf8"));
assert.deepEqual(manifest.icons.map((icon) => icon.sizes), ["192x192", "512x512"]);
assert.ok(manifest.icons.every((icon) => icon.purpose === "any"), "no maskable tile fills the transparent background");
assert.equal(manifest.name, "FIX WORLD");

console.log("Asset QA PASS: transparent RGBA icons, three-frame ICO, transparent-only manifest");

const url = process.env.QA_BASE_URL ?? "http://127.0.0.1:3002";
const browser = await chromium.launch({ headless: true, ...(existsSync("/usr/bin/chromium") ? { executablePath: "/usr/bin/chromium" } : {}) });
try {
  const locales = Object.keys(JSON.parse(readFileSync("lib/translations.json", "utf8")));
  for (const locale of locales) {
    for (const colorScheme of ["light", "dark"]) {
      const page = await browser.newPage({ colorScheme, reducedMotion: "reduce", viewport: { width: 390, height: 844 } });
      await page.goto(`${url}/${locale}`, { waitUntil: "networkidle" });
      const metadata = await page.evaluate(() => ({
        icons: [...document.querySelectorAll('link[rel="icon"]')].map((link) => ({ href: link.getAttribute("href"), sizes: link.getAttribute("sizes") })),
        apple: document.querySelector('link[rel="apple-touch-icon"]')?.getAttribute("href"),
        manifest: document.querySelector('link[rel="manifest"]')?.getAttribute("href"),
        title: document.title,
        canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href"),
        robots: document.querySelector('meta[name="robots"]')?.getAttribute("content"),
      }));
      // The live favicon replaces the static files with a canvas frame once hydrated.
      const staticIcons = metadata.icons.filter((icon) => !icon.href?.startsWith("data:image/png;base64,"));
      for (const size of [16, 32, 48]) assert.ok(staticIcons.some((icon) => icon.href === `${base}/favicon-${size}x${size}.png` && icon.sizes === `${size}x${size}`), `static ${size}px fallback`);
      assert.equal(metadata.apple, `${base}/apple-touch-icon.png`);
      assert.equal(metadata.manifest, `${base}/manifest.webmanifest`);
      assert.ok(metadata.title.includes("FIX WORLD"));
      assert.ok(metadata.canonical.endsWith(`/${locale}`));
      assert.ok(metadata.robots.includes("index") && !metadata.robots.includes("noindex"));
      const manifestResponse = await page.request.get(`${url}${metadata.manifest}`);
      assert.equal(manifestResponse.status(), 200);
      const servedManifest = await manifestResponse.json();
      assert.deepEqual(servedManifest.icons.map((icon) => icon.sizes), ["192x192", "512x512"]);
      for (const asset of [...staticIcons.map((icon) => icon.href), metadata.apple, ...servedManifest.icons.map((icon) => `${base}/${icon.src}`)]) {
        const response = await page.request.get(`${url}${asset}`);
        assert.equal(response.status(), 200, asset);
        assert.ok(response.headers()["content-type"].startsWith("image/"), asset);
      }
      // With motion allowed the tab icon becomes a live canvas frame.
      const moving = await browser.newPage({ viewport: { width: 390, height: 844 } });
      await moving.goto(`${url}/${locale}`, { waitUntil: "networkidle" });
      await moving.waitForTimeout(600);
      const liveIcons = await moving.evaluate(() => [...document.querySelectorAll('link[rel="icon"]')].map((link) => link.getAttribute("href") ?? ""));
      assert.ok(liveIcons.some((href) => href.startsWith("data:image/png;base64,")), "the tab icon is animated from the mascot canvas");
      const firstFrame = liveIcons[0];
      await moving.waitForTimeout(4500);
      const laterFrame = await moving.evaluate(() => document.querySelector('link[rel="icon"]')?.getAttribute("href") ?? "");
      assert.notEqual(firstFrame, laterFrame, "the tab icon keeps changing frames");
      await moving.close();
      // Header and footer brand marks are living characters, not square tiles.
      const marks = page.locator(".brand .mascot-mark");
      assert.ok((await marks.count()) >= 2, "header and footer carry the mascot mark");
      for (const mark of await marks.all()) {
        await mark.scrollIntoViewIfNeeded();
        assert.equal(await mark.locator("img.mascot-mark__img").first().evaluate((node) => node.getAttribute("src")), "/brand/mascot/icon-192.png");
      }
      // Render exact-size icons for visual review against both browser theme backgrounds.
      await page.setContent(`<body style="background:${colorScheme === "dark" ? "#111" : "#fff"};padding:24px;display:flex;gap:24px;align-items:center">${[16, 32, 48, 180, 192, 512].map((size) => `<img alt="FIX WORLD ${size}" width="${size}" height="${size}" src="${url}${base}/${size === 180 ? "apple-touch-icon.png" : size < 100 ? `favicon-${size}x${size}.png` : `icon-${size}.png`}">`).join("")}</body>`);
      for (const image of await page.locator("img").all()) await image.evaluate((img) => img.decode());
      await page.setViewportSize({ width: 1300, height: 600 });
      await page.screenshot({ path: `/tmp/fix-world-favicon-${locale}-${colorScheme}.png` });
      await page.close();
    }
  }
} finally {
  await browser.close();
}
console.log("Metadata/Favicon QA PASS: all 15 locales, light/dark themes, live mascot tab icon, transparent fallbacks, Apple icon, manifest, HTTP assets");
