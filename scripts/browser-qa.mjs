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
  { name: "mobile-en", locale: "en", width: 375, height: 812 },
  { name: "mobile-ko", locale: "ko", width: 390, height: 844 },
  { name: "desktop-en", locale: "en", width: 1440, height: 1000 },
  { name: "desktop-ko", locale: "ko", width: 1440, height: 1000 },
];

const failures = [];

for (const scenario of scenarios) {
  const page = await browser.newPage({ viewport: { width: scenario.width, height: scenario.height } });
  const response = await page.goto(`${baseUrl}/${scenario.locale}`, { waitUntil: "networkidle" });

  if (!response?.ok()) failures.push(`${scenario.name}: HTTP ${response?.status() ?? "no response"}`);
  const pageData = await page.evaluate(() => ({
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
    missingAlt: document.querySelectorAll("img:not([alt])").length,
    forbiddenAuthLabels: /\b(login|sign in|join)\b/i.test(document.body.innerText),
    clippedQuickInputs: [...document.querySelectorAll(".quick-inputs button")]
      .filter((button) => {
        const box = button.getBoundingClientRect();
        return box.left < 0 || box.right > window.innerWidth || box.width < 70;
      }).length,
  }));

  if (pageData.lang !== scenario.locale) failures.push(`${scenario.name}: html lang is ${pageData.lang}`);
  if (!pageData.title.includes("FIX WORLD")) failures.push(`${scenario.name}: title missing brand`);
  if (!pageData.h1) failures.push(`${scenario.name}: missing h1`);
  if (pageData.scrollWidth > pageData.clientWidth) failures.push(`${scenario.name}: horizontal overflow ${pageData.scrollWidth}/${pageData.clientWidth}`);
  if (!pageData.canonical?.endsWith(`/${scenario.locale}`)) failures.push(`${scenario.name}: incorrect canonical ${pageData.canonical}`);
  if (!pageData.robots?.includes("noindex")) failures.push(`${scenario.name}: preview must be noindex`);
  if (pageData.duplicateIds.length) failures.push(`${scenario.name}: duplicate IDs ${pageData.duplicateIds.join(",")}`);
  if (pageData.unlabeledButtons) failures.push(`${scenario.name}: ${pageData.unlabeledButtons} unlabeled buttons`);
  if (pageData.missingAlt) failures.push(`${scenario.name}: ${pageData.missingAlt} images missing alt`);
  if (pageData.forbiddenAuthLabels) failures.push(`${scenario.name}: forbidden auth label rendered`);
  if (pageData.clippedQuickInputs) failures.push(`${scenario.name}: ${pageData.clippedQuickInputs} clipped quick inputs`);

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
  }

  await page.screenshot({ path: `/tmp/fix-world-${scenario.name}.png`, fullPage: true });
  await page.close();
}

await browser.close();

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log(`Browser QA passed: ${scenarios.map((scenario) => scenario.name).join(", ")}`);
