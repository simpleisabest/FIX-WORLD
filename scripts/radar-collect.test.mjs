import assert from "node:assert/strict";
import { test } from "node:test";
import {
  buildFeed,
  decodeEntities,
  itemId,
  mapAppleEvents,
  mapAwsEntry,
  mapGithubReleases,
  mapGoogleIncidents,
  mapKevEntries,
  mapStatusLabel,
  mapStatuspageEntry,
  normalizeUrl,
  parseFeed,
  parseRobots,
  robotsAllows,
  statusFromBody,
  stripTags,
} from "./radar-collect.mjs";

const source = { id: "github-status", publisher: "GitHub", category: "cloud" };
const policy = { retentionDays: 60, maxItems: 5 };

test("entities and tags are decoded without keeping markup", () => {
  assert.equal(decodeEntities("Incident &amp; fix &#39;now&#39; &#x41;"), "Incident & fix 'now' A");
  assert.equal(stripTags("<p>Hello <strong>world</strong></p>"), "Hello world");
  assert.equal(stripTags("<script>alert(1)</script>Safe"), "Safe");
});

test("RSS items keep title, link and date", () => {
  const xml = `<rss><channel><item><title><![CDATA[Incident with Actions]]></title><link>https://www.githubstatus.com/incidents/abc</link><pubDate>Thu, 04 Dec 2026 02:30:00 +0000</pubDate><description>&lt;p&gt;&lt;strong&gt;Resolved&lt;/strong&gt; - done&lt;/p&gt;</description></item></channel></rss>`;
  const [entry] = parseFeed(xml);
  assert.equal(entry.title, "Incident with Actions");
  assert.equal(entry.link, "https://www.githubstatus.com/incidents/abc");
  assert.equal(entry.body.includes("Resolved"), true);
});

test("Atom entries use href links and updated dates", () => {
  const xml = `<feed><entry><title>Stable Channel Update for Desktop</title><link rel="alternate" href="https://chromereleases.googleblog.com/2026/12/x.html"/><updated>2026-12-04T00:00:00Z</updated></entry></feed>`;
  const [entry] = parseFeed(xml);
  assert.equal(entry.link, "https://chromereleases.googleblog.com/2026/12/x.html");
  assert.equal(entry.published, "2026-12-04T00:00:00Z");
});

test("robots rules honour disallow, allow and longest match", () => {
  const groups = parseRobots("User-agent: *\nDisallow: /api/\nDisallow: /embed/\nAllow: /api/public\n");
  assert.equal(robotsAllows(groups, "/api/v2/summary.json", "FixWorldRadar/1.0"), false);
  assert.equal(robotsAllows(groups, "/api/public/feed", "FixWorldRadar/1.0"), true);
  assert.equal(robotsAllows(groups, "/history.rss", "FixWorldRadar/1.0"), true);
  assert.equal(robotsAllows([], "/anything", "FixWorldRadar/1.0"), true);
});

test("robots groups are split per user-agent block", () => {
  const groups = parseRobots("User-agent: BadBot\nDisallow: /\n\nUser-agent: *\nDisallow: /private\n");
  assert.equal(robotsAllows(groups, "/private/x", "FixWorldRadar/1.0"), false);
  assert.equal(robotsAllows(groups, "/public", "FixWorldRadar/1.0"), true);
});

test("status labels map to the three public states", () => {
  assert.equal(mapStatusLabel("Resolved"), "resolved");
  assert.equal(mapStatusLabel("Monitoring"), "ongoing");
  assert.equal(mapStatusLabel("Scheduled Maintenance"), "scheduled");
  assert.equal(mapStatusLabel("Something else"), "notice");
});

test("the newest update in a status description sets the state", () => {
  const html = "&lt;p&gt;&lt;strong&gt;Monitoring&lt;/strong&gt; - mitigated&lt;/p&gt;&lt;p&gt;&lt;strong&gt;Resolved&lt;/strong&gt; - earlier&lt;/p&gt;";
  assert.equal(statusFromBody(html), "ongoing");
  assert.equal(statusFromBody("<p>no status</p>"), "notice");
});

test("a statuspage entry carries state, severity and a canonical link", () => {
  const item = mapStatuspageEntry({
    title: "Degraded performance",
    link: "https://status.npmjs.org/incidents/xyz/?utm=1#top",
    published: "2026-12-04T02:30:00Z",
    body: "<p><strong>Resolved</strong></p>",
  });
  assert.equal(item.url, "https://status.npmjs.org/incidents/xyz");
  assert.equal(item.status, "resolved");
  assert.equal(item.severity, "degraded");
});

test("AWS entries stay unique by guid and expose the region", () => {
  const first = mapAwsEntry({ title: "Service disruption: Increased Error Rates", id: "https://status.aws.amazon.com/#multipleservices-me-central-1_1789468030", published: "Tue, 15 Sep 2026 03:27:10 PDT" });
  const second = mapAwsEntry({ title: "Service disruption: Increased Error Rates", id: "https://status.aws.amazon.com/#multipleservices-us-east-1_1789468031", published: "Tue, 15 Sep 2026 03:27:10 PDT" });
  assert.notEqual(first.key, second.key);
  assert.equal(first.region, "me-central-1");
  assert.equal(first.status, "notice");
});

test("Apple events keep the official message and state", () => {
  const data = {
    services: [
      { serviceName: "Apple Cash", events: [{ messageId: "1", statusType: "Issue", message: "Some users may have been experiencing issues with Apple Cash.", epochStartDate: 1796083200000, eventStatus: "resolved" }] },
      { serviceName: "iCloud", events: [{ messageId: "2", statusType: "Outage", message: "iCloud is unavailable for some users.", epochStartDate: 1796083200000, eventStatus: "ongoing" }] },
    ],
  };
  const [resolved, ongoing] = mapAppleEvents(data);
  assert.equal(resolved.status, "resolved");
  assert.equal(ongoing.status, "ongoing");
  assert.equal(ongoing.severity, "outage");
});

test("only recently added exploited vulnerabilities are kept", () => {
  const data = { vulnerabilities: [
    { cveID: "CVE-2026-0001", vendorProject: "Acme", product: "Router", vulnerabilityName: "Remote code execution", dateAdded: "2026-12-04" },
    { cveID: "CVE-2020-0002", vendorProject: "Old", product: "Tool", vulnerabilityName: "Old flaw", dateAdded: "2020-01-01" },
  ] };
  const items = mapKevEntries(data, "2026-11-06T00:00:00Z");
  assert.equal(items.length, 1);
  assert.equal(items[0].identifier, "CVE-2026-0001");
  assert.equal(items[0].severity, "advisory");
  assert.ok(items[0].url.startsWith("https://nvd.nist.gov/vuln/detail/"));
});

test("draft and pre-release builds do not reach the radar", () => {
  const releases = [
    { draft: false, prerelease: false, name: "v2.4.11", tag_name: "v2.4.11", html_url: "https://github.com/OpenPrinting/cups/releases/tag/v2.4.11", published_at: "2026-12-01T00:00:00Z" },
    { draft: false, prerelease: true, name: "v2.5rc1", tag_name: "v2.5rc1", html_url: "https://github.com/OpenPrinting/cups/releases/tag/v2.5rc1", published_at: "2026-12-02T00:00:00Z" },
  ];
  const items = mapGithubReleases(releases, { url: "https://api.github.com/repos/OpenPrinting/cups/releases", publisher: "CUPS" });
  assert.equal(items.length, 1);
  assert.equal(items[0].title, "cups v2.4.11");
});

test("feed building dedupes, tracks a status change and caps the list", () => {
  const now = new Date("2026-12-06T00:00:00Z");
  const raw = { key: "https://example.com/a", title: "Incident A", url: "https://example.com/a", publishedAt: "2026-12-05T00:00:00Z", status: "ongoing", severity: "degraded", kind: "incident" };
  const previous = { items: [{ ...raw, id: itemId("github-status", raw.key), source: "github-status", publisher: "GitHub", category: "cloud", firstSeen: "2026-12-05", updatedAt: "2026-12-05T00:00:00Z", lang: "en" }] };
  const updated = { ...raw, status: "resolved" };
  const feed = buildFeed({ sources: [source], entries: [{ source, raw: updated }], health: [{ id: "github-status", status: "ok", checkedAt: "2026-12-06T00:00:00Z" }], previous, now, policy });
  assert.equal(feed.items.length, 1);
  assert.equal(feed.items[0].status, "resolved");
  assert.equal(feed.items[0].firstSeen, "2026-12-05");
  assert.equal(feed.sources[0].itemCount, 1);
});

test("ongoing incidents sort first and the cap holds", () => {
  const now = new Date("2026-12-06T00:00:00Z");
  const entries = ["a", "b", "c", "d", "e", "f"].map((key, index) => ({
    source,
    raw: { key, title: `Entry ${key}`, url: `https://example.com/${key}`, publishedAt: `2026-12-0${index + 1}T00:00:00Z`, status: index === 5 ? "ongoing" : "notice", severity: "update", kind: "update" },
  }));
  const feed = buildFeed({ sources: [source], entries, health: [], previous: { items: [] }, now, policy });
  assert.equal(feed.items.length, 5);
  assert.equal(feed.items[0].title, "Entry f");
});

test("old entries fall out of the retention window", () => {
  const now = new Date("2026-12-06T00:00:00Z");
  const entries = [{
    source,
    raw: { key: "old", title: "Old entry", url: "https://example.com/old", publishedAt: "2025-01-01T00:00:00Z", status: "resolved", severity: "incident", kind: "incident" },
  }];
  const feed = buildFeed({ sources: [source], entries, health: [], previous: { items: [] }, now, policy });
  assert.equal(feed.items.length, 0);
});

test("urls are normalised for dedupe without losing the path", () => {
  assert.equal(normalizeUrl("https://Example.com/Path/?q=1#x"), "https://example.com/Path");
  assert.equal(normalizeUrl("not a url"), "");
});

test("google cloud incidents JSON becomes dated, linked incidents", () => {
  const items = mapGoogleIncidents([
    { id: "Xs2XTHzAVC9YnafnPyzj", created: "2026-10-20T08:35:37+00:00", end: "2026-10-20T12:08:00+00:00", external_desc: "Multiple services were experiencing issues in the europe-west2 region." },
    { id: "live-1", created: "2026-12-07T01:00:00+00:00", end: null, external_desc: "Elevated error rates in asia-northeast3" },
    { id: "", created: "2026-12-07T01:00:00+00:00", external_desc: "no id is dropped" },
  ]);
  assert.equal(items.length, 2);
  assert.equal(items[0].status, "resolved");
  assert.equal(items[1].status, "ongoing");
  assert.equal(items[1].url, "https://status.cloud.google.com/incidents/live-1");
  assert.equal(items[1].publishedAt, "2026-12-07T01:00:00.000Z");
});

test("the radar allowlist covers every machine and software category with a unique id and feed", async () => {
  const { readFile } = await import("node:fs/promises");
  const config = JSON.parse(await readFile(new URL("../data/radar/sources.json", import.meta.url), "utf8"));
  const required = ["ai", "cloud", "network", "os", "browser", "mobile", "printer", "appliance", "automotive", "industrial", "aviation", "marine", "outdoor", "game", "security"];
  const categories = new Set(config.sources.map((source) => source.category));
  for (const category of required) assert.ok(categories.has(category), `category ${category} has at least one official source`);
  assert.equal(new Set(config.sources.map((source) => source.id)).size, config.sources.length, "source ids are unique");
  for (const source of config.sources) {
    assert.match(source.url, /^https:\/\//, `${source.id}: https only`);
    assert.match(source.robots, /^https:\/\//, `${source.id}: robots url`);
    assert.ok(source.termsNote, `${source.id}: has a terms note`);
    assert.ok(source.robotsChecked, `${source.id}: robots checked date`);
    assert.equal(source.enabled, true, `${source.id}: enabled`);
  }
  assert.ok(config.sources.length >= 45, "the allowlist widened well beyond printers");
  assert.ok(config.policy.maxRequestsPerRun >= config.sources.length, "the request budget fits one pass over the allowlist");
});

test("pre-release firmware builds are read only for sources that ask for them", () => {
  const release = { name: "v2.8.3", tag_name: "v2.8.3", html_url: "https://github.com/meshtastic/firmware/releases/tag/v2.8.3", published_at: "2026-11-30T00:54:48Z", prerelease: true, draft: false };
  const source = { id: "meshtastic-releases", publisher: "Meshtastic", url: "https://api.github.com/repos/meshtastic/firmware/releases?per_page=5" };
  assert.equal(mapGithubReleases([release], source).length, 0, "default: pre-releases are skipped");
  assert.equal(mapGithubReleases([release], { ...source, includePrereleases: true }).length, 1, "opted-in source keeps its pre-release channel");
  assert.equal(mapGithubReleases([{ ...release, draft: true }], { ...source, includePrereleases: true }).length, 0, "drafts are never published");
});
