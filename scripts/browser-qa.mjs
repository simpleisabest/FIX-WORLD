import { existsSync } from "node:fs";
import { chromium } from "playwright";
import axe from "axe-core";

const baseUrl = process.env.QA_BASE_URL ?? "http://127.0.0.1:3000";
const systemChromium = "/usr/bin/chromium";
const browser = await chromium.launch({
  headless: true,
  ...(existsSync(systemChromium) ? { executablePath: systemChromium } : {}),
});

const scenarios = [
  { name: "small-mobile-en", locale: "en", width: 320, height: 812 },
  { name: "small-mobile-ko", locale: "ko", width: 320, height: 812 },
  { name: "tablet-en", locale: "en", width: 900, height: 1000 },
  { name: "tablet-ko", locale: "ko", width: 900, height: 1000 },
  { name: "mobile-en", locale: "en", width: 375, height: 812 },
  { name: "mobile-ko", locale: "ko", width: 390, height: 844 },
  { name: "desktop-en", locale: "en", width: 1440, height: 1000 },
  { name: "desktop-ko", locale: "ko", width: 1440, height: 1000 },
];

const failures = [];

for (const scenario of scenarios) {
  const page = await browser.newPage({ viewport: { width: scenario.width, height: scenario.height } });
  const runtimeErrors = [];
  const leakedInputRequests = [];
  page.on("pageerror", (error) => runtimeErrors.push(error.message));
  page.on("request", (request) => {
    if (request.method() !== "GET" || request.url().includes("qa-private-input")) leakedInputRequests.push(`${request.method()} ${request.url()}`);
  });
  await page.addInitScript(() => {
    window.frontendCLS = 0;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.frontendCLS += entry.value;
    }).observe({ type: "layout-shift", buffered: true });
  });
  const response = await page.goto(`${baseUrl}/${scenario.locale}`, { waitUntil: "networkidle" });

  if (!response?.ok()) failures.push(`${scenario.name}: HTTP ${response?.status() ?? "no response"}`);
  const pageData = await page.evaluate(() => ({
    cls: window.frontendCLS,
    footerBackground: getComputedStyle(document.querySelector(".footer")).backgroundColor,
    lang: document.documentElement.lang,
    title: document.title,
    h1: document.querySelector("h1")?.textContent?.trim(),
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href"),
    robots: document.querySelector('meta[name="robots"]')?.getAttribute("content"),
    duplicateIds: [...document.querySelectorAll("[id]")]
      .map((element) => element.id)
      .filter((id, index, ids) => ids.indexOf(id) !== index),
    unlabeledButtons: [...document.querySelectorAll("button")]
      .filter((button) => !(button.textContent?.trim() || button.getAttribute("aria-label"))).length,
    brokenAnchors: [...document.querySelectorAll('a[href^="#"]')]
      .map((anchor) => anchor.getAttribute("href").slice(1))
      .filter((id) => !document.getElementById(id)),
    missingAlt: document.querySelectorAll("img:not([alt])").length,
    forbiddenAuthLabels: /\b(login|sign in|join)\b/i.test(document.body.innerText),
    clippedQuickInputs: [...document.querySelectorAll(".quick-inputs button")]
      .filter((button) => {
        const box = button.getBoundingClientRect();
        return box.left < 0 || box.right > window.innerWidth || box.width < 70;
      }).length,
  }));

  if (pageData.cls > 0.01) failures.push(`${scenario.name}: initial CLS ${pageData.cls}`);
  if (pageData.footerBackground !== "rgb(255, 255, 255)") failures.push(`${scenario.name}: footer must be white`);
  console.log(`${scenario.name}: initial CLS ${pageData.cls}`);
  if (pageData.lang !== scenario.locale) failures.push(`${scenario.name}: html lang is ${pageData.lang}`);
  if (!pageData.title.includes("FIX WORLD")) failures.push(`${scenario.name}: title missing brand`);
  if (!pageData.h1) failures.push(`${scenario.name}: missing h1`);
  if (pageData.scrollWidth > pageData.clientWidth) failures.push(`${scenario.name}: horizontal overflow ${pageData.scrollWidth}/${pageData.clientWidth}`);
  if (!pageData.canonical?.endsWith(`/${scenario.locale}`)) failures.push(`${scenario.name}: incorrect canonical ${pageData.canonical}`);
  if (!pageData.robots?.includes("noindex")) failures.push(`${scenario.name}: preview must be noindex`);
  if (pageData.duplicateIds.length) failures.push(`${scenario.name}: duplicate IDs ${pageData.duplicateIds.join(",")}`);
  if (pageData.unlabeledButtons) failures.push(`${scenario.name}: ${pageData.unlabeledButtons} unlabeled buttons`);
  if (pageData.brokenAnchors.length) failures.push(`${scenario.name}: broken anchors ${pageData.brokenAnchors.join(",")}`);
  if (pageData.missingAlt) failures.push(`${scenario.name}: ${pageData.missingAlt} images missing alt`);
  if (pageData.forbiddenAuthLabels) failures.push(`${scenario.name}: forbidden auth label rendered`);
  if (pageData.clippedQuickInputs) failures.push(`${scenario.name}: ${pageData.clippedQuickInputs} clipped quick inputs`);

  const logos = page.locator(".brand img");
  if (await logos.count() !== 2) failures.push(`${scenario.name}: expected header and footer logos`);
  for (const logo of await logos.all()) {
    await logo.scrollIntoViewIfNeeded();
    await logo.evaluate((img) => img.decode());
    const data = await logo.evaluate((img) => ({ loaded: img.complete && img.naturalWidth > 0, ratio: img.getBoundingClientRect().width / img.getBoundingClientRect().height, alt: img.alt, width: img.getAttribute("width"), height: img.getAttribute("height"), href: img.closest("a").getAttribute("href") }));
    if (!data.loaded || Math.abs(data.ratio - 3) > 0.01 || data.alt !== "FIX WORLD" || data.width !== "1440" || data.height !== "480" || data.href !== "/") failures.push(`${scenario.name}: invalid logo ${JSON.stringify(data)}`);
  }

  await page.locator(".search-box button").click();
  if (await page.locator("#problem-search").getAttribute("aria-invalid") !== "true") failures.push(`${scenario.name}: blank input accepted`);
  await page.locator("#problem-search").fill("qa-private-input <script>alert(1)</script>");
  await page.locator(".search-box button").click();
  if (!(await page.locator("#input-notice").innerText()).includes(scenario.locale === "ko" ? "전송되거나 저장되지" : "not sent or stored")) failures.push(`${scenario.name}: preview disclosure missing`);
  await page.locator(".category-card").first().click();
  if (!(await page.locator("#problem-search").inputValue()).endsWith(": ")) failures.push(`${scenario.name}: category selection failed`);
  if (!(await page.locator("#problem-search").evaluate((input) => input === document.activeElement))) failures.push(`${scenario.name}: category did not focus input`);
  const targetLocale = scenario.locale === "en" ? "ko" : "en";
  if (!(await page.locator(".language-link").getAttribute("href"))?.endsWith(`/${targetLocale}`)) failures.push(`${scenario.name}: locale switch target incorrect`);
  await page.locator(".quick-inputs button").first().click();
  if (!(await page.locator("#input-notice").innerText()).includes(scenario.locale === "ko" ? "수집되지" : "collected")) failures.push(`${scenario.name}: quick input disclosure missing`);
  await page.locator("#problem-search").fill("");
  if (leakedInputRequests.length) failures.push(`${scenario.name}: unexpected data request ${leakedInputRequests.join(",")}`);
  if (runtimeErrors.length) failures.push(`${scenario.name}: browser errors ${runtimeErrors.join(",")}`);

  for (const id of ["community-info", "privacy", "terms"]) {
    const details = page.locator(`#${id}`);
    const summary = details.locator("summary");
    await summary.focus();
    await summary.press("Enter");
    if (!(await details.getAttribute("open")) && await details.getAttribute("open") !== "") failures.push(`${scenario.name}: ${id} failed to open by keyboard`);
    if (!(await details.locator("p").isVisible())) failures.push(`${scenario.name}: ${id} content hidden`);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    if (overflow) failures.push(`${scenario.name}: expanded ${id} overflows`);
    const height = await summary.evaluate((element) => element.getBoundingClientRect().height);
    if (height < 44) failures.push(`${scenario.name}: ${id} touch target too small`);
    await summary.press("Enter");
  }

  const contact = page.locator(".footer__contact a");
  const email = await contact.innerText();
  const contactLabel = scenario.locale === "ko" ? "상담·문의" : "Contact";
  if (await contact.getAttribute("href") !== `mailto:${email}`) failures.push(`${scenario.name}: contact mailto mismatch`);
  if (await contact.getAttribute("aria-label") !== `${contactLabel}: ${email}`) failures.push(`${scenario.name}: contact accessible name mismatch`);
  if (await page.locator('a[href^="mailto:"]').count() !== 1) failures.push(`${scenario.name}: contact must appear once in footer`);
  if (!(await page.locator(".footer__intro + .footer__contact").isVisible())) failures.push(`${scenario.name}: contact placement incorrect`);
  if (await contact.evaluate((link) => link.getBoundingClientRect().height) < 44) failures.push(`${scenario.name}: contact touch target too small`);
  await contact.focus();
  if (!(await contact.evaluate((link) => document.activeElement === link))) failures.push(`${scenario.name}: contact keyboard focus failed`);

  await page.addScriptTag({ content: axe.source });
  const axeResults = await page.evaluate(async () => window.axe.run(document, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"] },
  }));
  for (const violation of axeResults.violations) {
    const targets = violation.nodes.map((node) => node.target.join(" ")).join(", ");
    failures.push(`${scenario.name}: axe ${violation.id} (${violation.impact}) on ${targets}`);
  }

  if (scenario.width < 600) {
    const menuButton = page.locator(".menu-button");
    await menuButton.focus();
    await menuButton.press("Enter");
    if (!(await page.locator("#mobile-navigation").isVisible())) failures.push(`${scenario.name}: keyboard menu failed`);
    await page.locator("#mobile-navigation a").first().focus();
    await page.keyboard.press("Escape");
    if (await menuButton.getAttribute("aria-expanded") !== "false") failures.push(`${scenario.name}: Escape did not close menu`);
    if (!(await menuButton.evaluate((button) => button === document.activeElement))) failures.push(`${scenario.name}: menu focus not restored`);
  }

  await page.locator("#problem-search").evaluate((input) => input.blur());
  await page.screenshot({ path: `/tmp/fix-world-${scenario.name}.png`, fullPage: true });
  await page.close();
}

const routePage = await browser.newPage();
await routePage.goto(baseUrl);
if (!routePage.url().endsWith("/en")) failures.push("Root did not redirect to English");
await routePage.goto(`${baseUrl}/ko`);
await routePage.locator(".header .brand").click();
await routePage.waitForURL("**/en");
if (!routePage.url().endsWith("/en")) failures.push("Header logo root link failed");
await routePage.goto(`${baseUrl}/ko`);
await routePage.locator(".footer .brand").click();
await routePage.waitForURL("**/en");
if (!routePage.url().endsWith("/en")) failures.push("Footer logo root link failed");
const asset = await routePage.request.get(`${baseUrl}/brand/fix-world-logo-web.webp`);
if (!asset.ok() || !asset.headers()["content-type"]?.includes("image/webp")) failures.push("Logo asset unavailable or invalid content type");
const unavailableLocale = await routePage.goto(`${baseUrl}/ja`);
if (unavailableLocale?.status() !== 404) failures.push("Untranslated locale must return 404");
await routePage.close();
await browser.close();

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log(`Browser QA passed: ${scenarios.map((scenario) => scenario.name).join(", ")}`);
