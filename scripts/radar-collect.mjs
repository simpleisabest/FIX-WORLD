#!/usr/bin/env node
// FIX WORLD RADAR — public status and advisory collector.
//
// One run reads an operator-approved allowlist of official, machine-readable
// feeds (status pages, release channels, security catalogs), keeps only the
// headline, state, timestamp and permalink of each entry, and writes a
// deterministic feed for /[locale]/radar. It never copies article bodies,
// never calls a paid API, never needs a secret, and never publishes anything
// that is not on the allowlist.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dataDir = join(root, "data/radar");
const feedPath = join(dataDir, "feed.json");
const sourcesPath = join(dataDir, "sources.json");

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: "\"", apos: "'", nbsp: " " };

export function decodeEntities(value) {
  return String(value)
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&([a-z]+);/gi, (match, name) => ENTITIES[name.toLowerCase()] ?? match);
}

export function stripTags(value) {
  return decodeEntities(String(value))
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function cdata(value) {
  const match = String(value).match(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/);
  return match ? match[1] : value;
}

function tag(block, name) {
  const match = block.match(new RegExp(`<${name}\\b[^>]*>([\\s\\S]*?)</${name}>`, "i"));
  return match ? cdata(match[1]).trim() : "";
}

function atomLink(block) {
  const links = [...block.matchAll(/<link\b([^>]*)\/?>/gi)].map((match) => match[1]);
  const pick = links.find((attrs) => !/rel="(?!alternate)/i.test(attrs)) ?? links[0] ?? "";
  const href = pick.match(/href="([^"]+)"/i);
  return href ? decodeEntities(href[1]) : "";
}

export function parseFeed(xml) {
  const body = String(xml);
  const blocks = [...body.matchAll(/<item\b[\s\S]*?<\/item>/gi)].map((match) => match[0]);
  const entries = blocks.length > 0 ? blocks : [...body.matchAll(/<entry\b[\s\S]*?<\/entry>/gi)].map((match) => match[0]);
  return entries
    .map((block) => {
      const link = tag(block, "link") || atomLink(block);
      const published = tag(block, "pubDate") || tag(block, "published") || tag(block, "updated") || tag(block, "dc:date");
      return {
        title: stripTags(tag(block, "title")),
        link: stripTags(link),
        id: stripTags(tag(block, "guid")) || stripTags(tag(block, "id")),
        published,
        body: tag(block, "description") || tag(block, "content") || tag(block, "summary"),
      };
    })
    .filter((entry) => entry.title);
}

export function parseRobots(text) {
  const groups = [];
  let current = null;
  let readingAgents = false;
  for (const line of String(text ?? "").split(/\r?\n/)) {
    const clean = line.replace(/#.*$/, "").trim();
    if (!clean) continue;
    const [rawKey, ...rest] = clean.split(":");
    const key = rawKey.trim().toLowerCase();
    const value = rest.join(":").trim();
    if (key === "user-agent") {
      if (!readingAgents) {
        current = { agents: [], rules: [] };
        groups.push(current);
      }
      current.agents.push(value.toLowerCase());
      readingAgents = true;
      continue;
    }
    readingAgents = false;
    if (!current) continue;
    if ((key === "allow" || key === "disallow") && value) current.rules.push({ allow: key === "allow", path: value });
  }
  return groups;
}

function ruleMatches(pattern, path) {
  if (pattern === "/") return true;
  const anchored = pattern.endsWith("$");
  const body = anchored ? pattern.slice(0, -1) : pattern;
  const escaped = body.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
  return new RegExp(`^${escaped}${anchored ? "$" : ""}`, "i").test(path);
}

export function robotsAllows(groups, path, agent = "*") {
  const token = String(agent).toLowerCase();
  const specific = groups.filter((group) => group.agents.some((name) => name !== "*" && token.includes(name)));
  const chosen = specific.length > 0 ? specific : groups.filter((group) => group.agents.includes("*"));
  const rules = chosen.flatMap((group) => group.rules).filter((rule) => ruleMatches(rule.path, path));
  if (rules.length === 0) return true;
  rules.sort((a, b) => b.path.length - a.path.length);
  return rules[0].allow;
}

const STATUS_WORDS = [
  [/^(resolved|completed|restored|recovered)$/i, "resolved"],
  [/^(scheduled|scheduled maintenance|maintenance scheduled)$/i, "scheduled"],
  [/^(investigating|identified|monitoring|update|in progress|verifying|ongoing|started)$/i, "ongoing"],
];

export function mapStatusLabel(label) {
  const value = stripTags(label).replace(/[^a-z ]/gi, "").trim();
  for (const [pattern, status] of STATUS_WORDS) if (pattern.test(value)) return status;
  return "notice";
}

export function statusFromBody(body) {
  const html = decodeEntities(String(body ?? ""));
  const match = html.match(/<strong>\s*([^<]+?)\s*<\/strong>/i) ?? html.match(/<(?:b|em)>\s*([^<]+?)\s*<\/(?:b|em)>/i);
  return match ? mapStatusLabel(match[1]) : "notice";
}

export function normalizeUrl(value) {
  try {
    const url = new URL(String(value));
    if (url.protocol === "http:") url.protocol = "https:";
    url.hash = "";
    url.search = "";
    return url.toString().replace(/\/$/, "");
  } catch {
    return "";
  }
}

export function itemId(sourceId, key) {
  return createHash("sha256").update(`${sourceId}|${String(key).trim()}`).digest("hex").slice(0, 16);
}

function isoDate(value) {
  const time = Date.parse(value);
  return Number.isNaN(time) ? null : new Date(time).toISOString();
}

function severityFrom(text, fallback = "incident") {
  if (/outage|disruption|unavailable|\bdown\b/i.test(text)) return "outage";
  if (/maintenance/i.test(text)) return "maintenance";
  if (/degrad|error rate|latency|slow|intermittent/i.test(text)) return "degraded";
  return fallback;
}

function cleanupTitle(value, limit = 140) {
  const text = stripTags(value).replace(/\s+/g, " ").trim();
  return text.length > limit ? `${text.slice(0, limit - 1).trimEnd()}…` : text;
}

export function mapStatuspageEntry(entry) {
  const title = cleanupTitle(entry.title);
  const link = normalizeUrl(entry.link || entry.id);
  if (!title || !link) return null;
  return {
    key: link,
    title,
    url: link,
    publishedAt: isoDate(entry.published),
    status: statusFromBody(entry.body),
    severity: severityFrom(title),
    kind: "incident",
  };
}

export function mapAwsEntry(entry) {
  const title = cleanupTitle(entry.title);
  const guid = String(entry.id || entry.link || "").trim();
  if (!title) return null;
  const region = guid.match(/(?<![a-z])([a-z]{2}-[a-z]+(?:-[a-z]+)?-\d+)/i);
  return {
    key: guid || `${title}|${entry.published}`,
    title,
    url: "https://status.aws.amazon.com/",
    publishedAt: isoDate(entry.published),
    status: "notice",
    severity: severityFrom(title),
    kind: "incident",
    region: region ? region[1].toLowerCase() : undefined,
  };
}

export function mapGenericEntry(entry) {
  const title = cleanupTitle(entry.title);
  const link = normalizeUrl(entry.link || entry.id);
  if (!title || !link) return null;
  return {
    key: link,
    title,
    url: link,
    publishedAt: isoDate(entry.published),
    status: "notice",
    severity: "update",
    kind: "update",
  };
}

export function mapAppleEvents(data) {
  const services = Array.isArray(data?.services) ? data.services : [];
  const items = [];
  for (const service of services) {
    const events = Array.isArray(service.events) ? service.events : [];
    for (const event of events) {
      const title = cleanupTitle(event.message ?? service.serviceName ?? "");
      if (!title) continue;
      const start = Number(event.epochStartDate);
      items.push({
        key: `${service.serviceName}|${event.messageId ?? start}|${event.startDate ?? ""}`,
        title,
        url: "https://www.apple.com/support/systemstatus/",
        publishedAt: Number.isFinite(start) ? new Date(start).toISOString() : isoDate(event.startDate),
        status: /resolved|completed/i.test(String(event.eventStatus ?? "")) ? "resolved" : "ongoing",
        severity: /maintenance/i.test(String(event.statusType ?? "")) ? "maintenance" : severityFrom(title, "degraded"),
        kind: "incident",
      });
    }
  }
  return items;
}

export function mapKevEntries(data, since) {
  const entries = Array.isArray(data?.vulnerabilities) ? data.vulnerabilities : [];
  const cutoff = since ? Date.parse(since) : Number.NEGATIVE_INFINITY;
  return entries.flatMap((entry) => {
    const added = isoDate(entry.dateAdded);
    if (!added || Date.parse(added) < cutoff) return [];
    const name = String(entry.vulnerabilityName ?? entry.cveID ?? "");
    const prefix = `${entry.vendorProject ?? ""} ${entry.product ?? ""}`.trim();
    const title = cleanupTitle(prefix && !name.toLowerCase().startsWith(prefix.toLowerCase()) ? `${prefix}: ${name}` : name);
    return [{
      key: String(entry.cveID ?? title),
      title,
      url: `https://nvd.nist.gov/vuln/detail/${encodeURIComponent(String(entry.cveID ?? ""))}`,
      publishedAt: added,
      status: "notice",
      severity: "advisory",
      kind: "security",
      identifier: entry.cveID,
    }];
  });
}

export function mapGithubReleases(releases, source) {
  const repo = String(source.url).match(/\/repos\/([^/]+\/[^/]+)\/releases/)?.[1] ?? source.publisher;
  // Some hardware makers publish every firmware build as a GitHub pre-release
  // (Meshtastic, for one). For those sources the pre-release channel IS the
  // public one, so `includePrereleases` opts them in; drafts are always skipped.
  const allowPrerelease = source.includePrereleases === true;
  return (Array.isArray(releases) ? releases : []).flatMap((release) => {
    if (release.draft || (release.prerelease && !allowPrerelease)) return [];
    const label = release.name || release.tag_name;
    const title = cleanupTitle(`${repo.split("/").pop()} ${label}`);
    if (!title) return [];
    return [{
      key: String(release.html_url ?? `${repo}@${release.tag_name}`),
      title,
      url: String(release.html_url ?? `https://github.com/${repo}/releases`),
      publishedAt: isoDate(release.published_at),
      status: "notice",
      severity: "update",
      kind: "update",
    }];
  });
}

export function mapGoogleIncidents(data) {
  const list = Array.isArray(data) ? data : [];
  return list.flatMap((incident) => {
    const title = cleanupTitle(incident?.external_desc ?? incident?.most_recent_update?.text ?? "");
    const id = String(incident?.id ?? "").trim();
    if (!title || !id) return [];
    return [{
      key: id,
      title,
      url: `https://status.cloud.google.com/incidents/${encodeURIComponent(id)}`,
      publishedAt: isoDate(incident?.created ?? incident?.begin),
      status: incident?.end ? "resolved" : "ongoing",
      severity: severityFrom(title),
      kind: "incident",
    }];
  });
}

export function mapEntries(source, payload) {
  if (source.kind === "apple-json") return mapAppleEvents(payload);
  if (source.kind === "google-incidents") return mapGoogleIncidents(payload);
  if (source.kind === "cisa-kev") return mapKevEntries(payload, source.since);
  if (source.kind === "github-releases") return mapGithubReleases(payload, source);
  const entries = Array.isArray(payload) ? payload : parseFeed(payload);
  const filtered = source.titleIncludes ? entries.filter((entry) => entry.title.includes(source.titleIncludes)) : entries;
  const mapper = source.kind === "statuspage-rss" ? mapStatuspageEntry : source.kind === "aws-rss" ? mapAwsEntry : mapGenericEntry;
  return filtered
    .map((entry) => mapper(entry))
    .filter(Boolean)
    .map((item) => ({
      ...item,
      severity: source.severity ?? item.severity,
      kind: source.severity === "advisory" ? "security" : item.kind,
    }));
}

export function toFeedItem(source, raw, now, previous) {
  const id = itemId(source.id, raw.key);
  const old = previous?.items?.find((item) => item.id === id);
  const publishedAt = raw.publishedAt ?? now.toISOString();
  return {
    id,
    source: source.id,
    publisher: source.publisher,
    category: source.category,
    kind: raw.kind,
    title: raw.title,
    url: raw.url,
    status: raw.status,
    severity: raw.severity,
    region: raw.region,
    identifier: raw.identifier,
    lang: "en",
    publishedAt,
    firstSeen: old?.firstSeen ?? now.toISOString().slice(0, 10),
    updatedAt: old && old.status !== raw.status ? now.toISOString() : (old?.updatedAt ?? publishedAt),
  };
}

export function buildFeed({ sources, entries, health, previous, now, policy }) {
  const cutoff = now.getTime() - policy.retentionDays * 24 * 60 * 60 * 1000;
  const byId = new Map();
  for (const item of previous?.items ?? []) {
    if (policy.excludeScheduledMaintenance && item.status === "scheduled") continue;
    if (Date.parse(item.publishedAt) >= cutoff) byId.set(item.id, item);
  }
  for (const entry of entries) {
    // Planned maintenance windows are not faults: they would fill the radar with
    // future-dated windows and hide real incidents. Active maintenance still
    // arrives as an ongoing incident.
    if (policy.excludeScheduledMaintenance && entry.raw.status === "scheduled") continue;
    const item = toFeedItem(entry.source, entry.raw, now, previous);
    if (Date.parse(item.publishedAt) < cutoff) continue;
    byId.set(item.id, item);
  }
  let items = [...byId.values()];
  // Never publish an empty radar while official history exists: keep the newest
  // few entries even when they fall outside the retention window.
  if (items.length < 6) {
    const extra = (previous?.items ?? [])
      .filter((item) => !byId.has(item.id))
      .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
      .slice(0, 6 - items.length);
    items = [...items, ...extra];
  }
  const rank = { ongoing: 0, scheduled: 1, resolved: 2, notice: 3 };
  const perSource = new Map();
  for (const item of items) {
    const bucket = perSource.get(item.source) ?? [];
    bucket.push(item);
    perSource.set(item.source, bucket);
  }
  items = [...perSource.values()].flatMap((bucket) =>
    bucket
      .sort((a, b) => (rank[a.status] ?? 4) - (rank[b.status] ?? 4) || Date.parse(b.publishedAt) - Date.parse(a.publishedAt) || a.id.localeCompare(b.id))
      .slice(0, policy.maxItemsPerSourceInFeed ?? policy.maxItems),
  );
  items.sort((a, b) => (rank[a.status] ?? 4) - (rank[b.status] ?? 4) || Date.parse(b.publishedAt) - Date.parse(a.publishedAt) || a.id.localeCompare(b.id));
  items = items.slice(0, policy.maxItems);
  return {
    version: 2,
    generatedAt: now.toISOString(),
    timezone: "UTC",
    policy: { retentionDays: policy.retentionDays, maxItems: policy.maxItems },
    sources: sources.map((source) => {
      const result = health?.find((entry) => entry.id === source.id);
      return {
        id: source.id,
        publisher: source.publisher,
        category: source.category,
        url: source.url,
        robotsResult: source.robotsResult,
        termsNote: source.termsNote,
        status: result?.status ?? "not_run",
        checkedAt: result?.checkedAt ?? null,
        itemCount: items.filter((item) => item.source === source.id).length,
        note: result?.note,
      };
    }),
    items,
  };
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function request(url, { userAgent, timeoutMs, retries, maxBytes }, extraHeaders = {}) {
  for (let attempt = 0; ; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: { "user-agent": userAgent, accept: "*/*", ...extraHeaders },
        signal: AbortSignal.timeout(timeoutMs),
        redirect: "follow",
      });
      const length = Number(response.headers.get("content-length") ?? 0);
      if (length > maxBytes) throw new Error(`response too large (${length} bytes)`);
      const text = await response.text();
      if (text.length > maxBytes) throw new Error(`response too large (${text.length} chars)`);
      if (response.status >= 500 && attempt < retries) {
        await sleep(1000 * 2 ** attempt);
        continue;
      }
      return { status: response.status, ok: response.ok, text };
    } catch (error) {
      if (attempt >= retries) throw error;
      await sleep(1000 * 2 ** attempt);
    }
  }
}

function parsePayload(source, text) {
  if (source.kind === "apple-json") {
    const start = text.indexOf("{");
    const end = text.lastIndexOf("}");
    return JSON.parse(text.slice(start, end + 1));
  }
  if (source.kind === "cisa-kev" || source.kind === "github-releases" || source.kind === "google-incidents") return JSON.parse(text);
  return text;
}

async function collectSource(source, config, robotsCache, counter) {
  const health = { id: source.id, status: "started", checkedAt: new Date().toISOString() };
  try {
    const robotsUrl = new URL(source.robots);
    if (!robotsCache.has(robotsUrl.host)) {
      counter.requests += 1;
      const response = await request(robotsUrl.toString(), config);
      robotsCache.set(robotsUrl.host, response.status === 404 ? [] : parseRobots(response.ok ? response.text : ""));
      health.robotsStatus = response.status;
    }
    const groups = robotsCache.get(robotsUrl.host);
    const target = new URL(source.url);
    if (!robotsAllows(groups, `${target.pathname}${target.search}`, config.userAgent)) {
      return { health: { ...health, status: "blocked_by_robots" }, entries: [] };
    }
    counter.requests += 1;
    // Only the GitHub API host ever receives a token, and only the scheduled
    // workflow's own short-lived GITHUB_TOKEN.
    const token = process.env.GITHUB_TOKEN;
    const headers = token && target.host === "api.github.com" ? { authorization: `Bearer ${token}` } : {};
    const response = await request(source.url, config, headers);
    health.httpStatus = response.status;
    if (!response.ok) return { health: { ...health, status: `http_${response.status}` }, entries: [] };
    const payload = parsePayload(source, response.text);
    const mapped = mapEntries(source, payload).filter((entry) => !(config.excludeScheduledMaintenance && entry.status === "scheduled"));
    const entries = mapped.slice(0, config.maxItemsPerSource);
    const keys = new Set();
    const unique = entries.filter((entry) => {
      if (keys.has(entry.key)) return false;
      keys.add(entry.key);
      return true;
    });
    return { health: { ...health, status: "ok", itemCount: unique.length }, entries: unique };
  } catch (error) {
    return { health: { ...health, status: "error", note: error.message }, entries: [] };
  }
}

function readJson(path, fallback) {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch {
    return fallback;
  }
}

async function main() {
  const sourcesConfig = readJson(sourcesPath, null);
  if (!sourcesConfig) {
    console.error(`RADAR: missing ${sourcesPath}`);
    process.exitCode = 1;
    return;
  }
  if (process.env.RADAR_DISABLED === "1" || existsSync(join(dataDir, "KILLSWITCH"))) {
    console.log("RADAR disabled by killswitch; nothing fetched.");
    return;
  }
  const dryRun = process.env.RADAR_DRY_RUN === "1";
  const config = { ...sourcesConfig.policy, userAgent: sourcesConfig.userAgent };
  const now = new Date();
  const cutoff = new Date(now.getTime() - config.retentionDays * 86400000).toISOString();
  const previous = readJson(feedPath, { items: [] });
  const enabled = sourcesConfig.sources.filter((source) => source.enabled);
  const robotsCache = new Map();
  const counter = { requests: 0 };
  const health = [];
  const entries = [];
  for (const source of enabled) {
    if (counter.requests >= config.maxRequestsPerRun) {
      health.push({ id: source.id, status: "skipped_budget", checkedAt: now.toISOString() });
      continue;
    }
    const result = await collectSource({ ...source, since: cutoff }, config, robotsCache, counter);
    health.push(result.health);
    for (const raw of result.entries) entries.push({ source, raw });
    await sleep(config.requestDelayMs);
  }
  const feed = buildFeed({ sources: enabled, entries, health, previous, now, policy: config });
  const summary = {
    generatedAt: feed.generatedAt,
    items: feed.items.length,
    ongoing: feed.items.filter((item) => item.status === "ongoing").length,
    requests: counter.requests,
    sources: feed.sources.map((source) => ({ publisher: source.publisher, status: source.status, items: source.itemCount })),
  };
  if (dryRun) {
    console.log(JSON.stringify({ dryRun: true, ...summary }, null, 2));
    return;
  }
  mkdirSync(dataDir, { recursive: true });
  writeFileSync(feedPath, `${JSON.stringify(feed, null, 2)}\n`);
  console.log(JSON.stringify(summary, null, 2));
  const ok = feed.sources.filter((source) => source.status === "ok").length;
  if (ok === 0) {
    console.error("RADAR: every source failed; the previous feed is kept so the page does not empty itself.");
    process.exitCode = 1;
  }
}

const entry = process.argv[1] ? pathToFileURL(process.argv[1]).href : "";
if (import.meta.url === entry) {
  await main();
}
