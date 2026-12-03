#!/usr/bin/env node
// 24/7 RADAR — discovery only.
//
// This process never writes to content/ and never publishes. It reads an
// operator-approved allowlist, stores a review queue, and stops. A human moves
// an accepted item into content/fixes and the normal review path.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const root = join(dirname(new URL(import.meta.url).pathname), "..");
const file = (path) => join(root, path);
const config = JSON.parse(readFileSync(file("radar/sources.json"), "utf8"));
const runDate = new Date().toISOString().slice(0, 10);
const killswitch = process.env.RADAR_DISABLED === "1" || existsSync(file("radar/KILLSWITCH"));
const dryRun = process.env.RADAR_DRY_RUN === "1";

const state = existsSync(file("radar/state/seen.json")) ? JSON.parse(readFileSync(file("radar/state/seen.json"), "utf8")) : { seen: {} };
const log = { runDate, startedAt: new Date().toISOString(), killswitch, sources: [], errors: [], queued: 0, skipped: 0 };

function save() {
  if (dryRun) return;
  const queuePath = file(`radar/queue/${runDate}.json`);
  mkdirSync(dirname(queuePath), { recursive: true });
  mkdirSync(file("radar/logs"), { recursive: true });
  mkdirSync(file("radar/state"), { recursive: true });
  const existing = existsSync(queuePath) ? JSON.parse(readFileSync(queuePath, "utf8")) : { runDate, items: [] };
  const byId = new Map(existing.items.map((item) => [item.id, item]));
  for (const item of log.sources.flatMap((source) => source.items ?? [])) byId.set(item.id, item);
  writeFileSync(queuePath, `${JSON.stringify({ runDate, items: [...byId.values()] }, null, 2)}\n`);
  writeFileSync(file("radar/logs/last-run.json"), `${JSON.stringify(log, null, 2)}\n`);
  writeFileSync(file("radar/state/seen.json"), `${JSON.stringify(state, null, 2)}\n`);
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function request(url, attempt = 0) {
  try {
    const response = await fetch(url, { headers: { "user-agent": config.userAgent }, signal: AbortSignal.timeout(config.policy.timeoutMs) });
    if (response.status >= 500 && attempt < config.policy.retries) {
      await sleep(1000 * 2 ** attempt);
      return request(url, attempt + 1);
    }
    return response;
  } catch (error) {
    if (attempt < config.policy.retries) {
      await sleep(1000 * 2 ** attempt);
      return request(url, attempt + 1);
    }
    throw error;
  }
}

function parseRobots(text) {
  const lines = text.split(/\r?\n/u).map((line) => line.replace(/#.*$/u, "").trim());
  const groups = [];
  let current = null;
  for (const line of lines) {
    if (!line) continue;
    const [rawKey, ...rest] = line.split(":");
    const key = rawKey.toLowerCase();
    const value = rest.join(":").trim();
    if (key === "user-agent") { current = { agent: value.toLowerCase(), rules: [] }; groups.push(current); continue; }
    if (!current) continue;
    if (key === "disallow" || key === "allow") current.rules.push({ allow: key === "allow", path: value });
  }
  const mine = groups.filter((group) => group.agent === "*" || config.userAgent.toLowerCase().includes(group.agent));
  return mine.flatMap((group) => group.rules);
}

function allowed(rules, path) {
  const matched = rules.filter((rule) => rule.path && path.startsWith(rule.path));
  if (matched.length === 0) return true;
  matched.sort((a, b) => b.path.length - a.path.length);
  return matched[0].allow;
}

function modelOf(url) {
  const match = url.match(/\/product-support\/([A-Za-z]+)/u);
  return match ? match[1].toUpperCase() : "";
}

function normalizeUrl(url) {
  try {
    const parsed = new URL(url);
    parsed.hash = "";
    parsed.search = "";
    return parsed.toString().replace(/\/$/u, "");
  } catch { return null; }
}

function queueItem(source, rawUrl, extra) {
  const url = normalizeUrl(rawUrl);
  if (!url) return null;
  const id = createHash("sha256").update(url).digest("hex").slice(0, 16);
  if (state.seen[id]) { log.skipped += 1; return null; }
  if (log.queued >= config.policy.maxQueueItemsPerRun) { log.skipped += 1; return null; }
  state.seen[id] = { url, source: source.id, firstSeen: runDate };
  log.queued += 1;
  return {
    id,
    url,
    source: source.id,
    publisher: source.publisher,
    status: "pending_review",
    reason: "New official support page discovered by RADAR; needs a reviewer to map it to a product family and decide whether a guide is warranted.",
    matched: extra.matched,
    evidence: extra.evidence,
    discoveredAt: runDate,
    humanApproved: false,
  };
}

async function collectSource(source) {
  const entry = { id: source.id, url: source.url, status: "started", items: [], notes: [] };
  try {
    const robotsResponse = await request(source.robots);
    entry.robotsStatus = robotsResponse.status;
    const rules = robotsResponse.ok ? parseRobots(await robotsResponse.text()) : [];
    const path = new URL(source.url).pathname;
    if (!allowed(rules, path)) {
      entry.status = "blocked_by_robots";
      log.sources.push(entry);
      return;
    }
    await sleep(config.policy.requestDelayMs);
    const response = await request(source.url);
    entry.status = response.status === 200 ? "ok" : `http_${response.status}`;
    if (!response.ok) { log.sources.push(entry); return; }
    const body = await response.text();
    entry.sitemapHash = createHash("sha256").update(body).digest("hex").slice(0, 16);
    entry.sitemapBytes = body.length;
    const urls = [...body.matchAll(/<loc>\s*(?:<!\[CDATA\[)?([^<\]]+)(?:\]\]>)?\s*<\/loc>/gu)].map((match) => match[1].trim());
    entry.urlCount = urls.length;
    const prefixes = source.includeModelPrefixes ?? [];
    const excluded = source.excludeModelPrefixes ?? [];
    const candidates = urls
      .filter((url) => !source.include || url.includes(source.include))
      .filter((url) => {
        const model = modelOf(url);
        if (!model) return true;
        if (excluded.some((prefix) => model.startsWith(prefix))) return false;
        return prefixes.length === 0 || prefixes.some((prefix) => model.startsWith(prefix));
      })
      .slice(0, config.policy.maxCandidatesPerSource);
    entry.candidateCount = candidates.length;
    for (const url of candidates) {
      const item = queueItem(source, url, { matched: "model-prefix", evidence: { sitemap: source.url, sitemapHash: entry.sitemapHash } });
      if (item) entry.items.push(item);
    }
  } catch (error) {
    entry.status = "error";
    entry.error = error.message;
    log.errors.push({ source: source.id, message: error.message });
  }
  log.sources.push(entry);
}

if (killswitch) {
  log.status = "disabled";
  console.log("RADAR disabled by killswitch; nothing fetched.");
} else {
  for (const source of config.sources.filter((item) => item.enabled)) await collectSource(source);
  log.status = log.errors.length ? "completed_with_errors" : "completed";
  save();
  console.log(JSON.stringify({ status: log.status, queued: log.queued, skipped: log.skipped, sources: log.sources.map((source) => ({ id: source.id, status: source.status, urls: source.urlCount, candidates: source.candidateCount })) }, null, 2));
}
