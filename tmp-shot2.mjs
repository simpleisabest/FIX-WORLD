import { chromium } from "playwright";
const [url, out, w = 1400, h = 900] = process.argv.slice(2);
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: +w, height: +h } });
const errors = [];
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
page.on("pageerror", (e) => errors.push(String(e)));
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(1200);
const icons = await page.evaluate(() =>
  [...document.querySelectorAll('link[rel~="icon"]')].map((l) => l.getAttribute("href")?.slice(0, 40))
);
console.log("icons:", JSON.stringify(icons));
console.log("errors:", JSON.stringify(errors.slice(0, 5)));
await page.screenshot({ path: out });
const header = page.locator(".header, .site-header, header").first();
if (await header.count()) await header.screenshot({ path: out.replace(".png", "-header.png") });
await browser.close();
