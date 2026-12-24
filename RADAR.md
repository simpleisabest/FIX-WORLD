# 24/7 RADAR

RADAR is a budgeted discovery and revalidation pipeline, not an autonomous publisher.

- UNKNOWN ERROR RADAR clusters unmatched, privacy-sanitized signals.
- NEW PRODUCT RADAR proposes product and version coverage.
- ERROR TREND RADAR detects meaningful changes while controlling noise and abuse.
- RECALL / SERVICE BULLETIN RADAR prioritizes official regulator/manufacturer notices.

Pipeline: scheduled fetch from allowlisted sources -> immutable snapshot/hash -> deduplicate -> classify -> risk prioritize -> reviewer queue -> verify/approve -> publish through the normal boundary. Enforce robots/license terms, rate limits, provenance, retries, backoff, source health, spend ceilings, and kill switches. Roadmap rollout begins with a small official-source allowlist and measured review capacity.

## Universal Language Layer™ — 2026-10-08

Language RADAR™ is an extension port of existing **24/7 RADAR**, not a new engine. Its typed events and reviewed aggregate demand inputs support requested language/count, coarse country/device/query-language/cache/failure/solved/return/traffic/revenue/maintenance evaluation. No metrics are collected or fabricated in this frontend phase. The reference evaluator requires ≥100 requests, ≥50 unique users, reviewed quality/maintenance/safety/SEO opportunity and non-Core status; thresholds are planning defaults, not observed demand. Output is PROPOSAL_ONLY and humanApprovalRequired; no automatic full-locale promotion or publishing exists.

## First implementation — 2026-12-04

`radar/` implements the smallest honest version of this pipeline:

- `sources.json` — one admitted source (Brother USA product-support sitemap) with the
  robots result and terms note recorded, plus five rejected candidates (HP, Canon USA,
  Epson, Samsung KR, Brother answers) and the exact reason each is excluded.
- `collect.mjs` — robots check → sitemap fetch → SHA-256 of the sitemap → URL extraction →
  model-family filter → dedupe against `state/seen.json` → queue entries with
  `status: pending_review`, `humanApproved: false`.
- Controls: `radar/KILLSWITCH` or `RADAR_DISABLED=1`, request budget, 2 s delay per host,
  two retries with backoff, caps on candidates and queued items, `RADAR_DRY_RUN=1`.
- `radar/workflows/radar-collect.yml` — daily run definition (activate by copying to `.github/workflows/`) that uploads the queue as a 30-day
  artifact. It does not commit, push or deploy, and it fails if anything under `content/`
  changed during the run.

First production-shaped run: 1,560 sitemap URLs, 80 candidates examined, 40 queued for review,
0 writes to `content/`.

## Live status radar — 2026-12-06

The owner's rule for this site is that a fault has to be visible before anyone can fix it. This
slice adds the second, public half of RADAR: an allowlisted collector that reads official status,
release and security feeds and publishes a dated feed at `/[locale]/radar` in all 15 locales.

### Pipeline

`scripts/radar-collect.mjs` (Node standard library only, no dependencies, no paid API):

1. Reads `data/radar/sources.json` (allowlist, each source with its robots result and terms note).
2. Fetches the host's `robots.txt` once per host and refuses any path the rules block.
3. Fetches the feed with the site's user agent, a 25 s timeout, two retries with backoff, a 6 MB
   response cap, a per-run request budget (96) and a 0.7 s gap between sources.
4. Parses with deterministic code per kind: `statuspage-rss`, `aws-rss`, `rss`, `atom`,
   `apple-json`, `github-releases`, `cisa-kev`, `google-incidents`.
5. Keeps only the headline, state, severity, publisher, region/CVE identifier, publish time and
   permalink. Article bodies, update prose and release notes are **not** stored or shown.
6. Filters planned maintenance windows (they are not faults; active maintenance arrives as an
   ongoing incident), normalizes URLs, deduplicates by source + stable key, keeps 180 days, and
   caps 12 entries per source and 144 overall.
7. Writes `data/radar/feed.json` (with per-source health, robots result and terms note) and exits
   non-zero only when every source failed — the previous feed is then left in place.

### Admitted sources (2026-12-08, 53 feeds in 15 categories)

| Category | Sources |
|---|---|
| AI and models | OpenAI, Anthropic, Hugging Face, Replicate status; Ollama, vLLM releases |
| Cloud and platforms | GitHub, npm, Vercel, AWS, Apple, Azure, Google Cloud, DigitalOcean, Render, Supabase, MongoDB Atlas, Atlassian status; n8n releases |
| Network and delivery | Cloudflare, Discord, Slack status |
| Operating systems | Ubuntu, Debian, Linux kernel, OpenWrt, Kubernetes |
| Browsers | Chrome releases, Chromium blog, WebKit blog |
| Phones and tablets | Android Developers, Apple Developer news |
| Printers and office | OpenPrinting CUPS, SANE airscan |
| Home appliances and smart home | SmartThings status; Home Assistant, openHAB, ESPHome releases |
| Cars and mobility | openpilot, Speeduino releases |
| Factory machines and equipment | CISA ICS-CERT advisories, ICS medical advisories; LinuxCNC, Prusa, Marlin firmware |
| Aircraft and drones | PX4, ArduPilot releases |
| Ships and marine | OpenCPN releases |
| Outdoor and off-grid | Meshtastic firmware |
| Games and consoles | Epic Games, Unity status; Godot releases |
| Security advisories | CISA Known Exploited Vulnerabilities (public domain) |

The collector only reads what a maker publishes about its own machines: a status page, a release
channel or a regulator's advisory feed. Where a maker publishes nothing machine-readable (most
appliance, car, ship and aircraft manufacturers), the category stays thin or empty instead of
scraping a page the maker did not offer for that purpose.

Deferred, with the reason, in `data/radar/sources.json`: Fastly, FAA airworthiness directives
(403), Mozilla security advisories (no working feed path), NHTSA recalls (the free API needs a
make/model query, so there is no rolling feed), nodejs.org (robots.txt disallows `/dist`).

### Schedule (verified 2026-12-24)

`.github/workflows/fix-world-radar.yml` is the in-repo automated collector: daily cron
`0 22 * * *` (07:00 KST), unit tests → collect → commit `data/radar/feed.json`, with rebase and
up to three push retries, plus `workflow_dispatch`.

**It is currently disabled.** The repository is private, so GitHub Actions draws on the free
monthly minutes; those ran out and the workflow ended in 0-step failures on 2026-12-09..12-12,
then was disabled (`disabled_manually`). Re-enabling it needs either available Actions minutes
or a public repository — an owner decision, not something the site changes on its own.

Until then the daily refresh is run by the workspace scheduled action
`📡-멈춤-없는-레이더-3종-매일-갱신` (daily 05:20 KST). It runs `scripts/radar-collect.mjs`, commits
only `data/radar/feed.json`, pushes to `main` and lets Cloudflare Workers Builds deploy it.
Manual run: `npm run radar:collect`.

### Page

`app/[locale]/radar/page.tsx` renders the committed feed through `components/radar-explorer.tsx`:
one search box matches publisher, model, error code, identifier (CVE) and keyword in every
locale, category chips filter the 15 groups, and each card keeps a localized state chip, ISO
date, identifier where present and a link to the publisher's own page. The
static UI is translated in all 15 dictionaries; every entry headline is source-attributed data
bound to the committed feed JSON, and the rendered QA gate allows exactly the dictionary values
plus the feed fields (no third-party body text can appear).

Guide connection: the radar links to `/[locale]/fixes`, and printer/OS entries lead users to the
official page for the current state; the reviewed guides remain the fix path.

### Controls

`data/radar/KILLSWITCH` or `RADAR_DISABLED=1` stops before any request; `RADAR_DRY_RUN=1` reports
without writing; the workflow's `concurrency` group prevents overlapping runs, and a source that
starts failing is visible in the feed's `sources[].status` rather than by silently disappearing.

### Schedule

See the Schedule section above: the in-repo workflow definition is `.github/workflows/fix-world-radar.yml`
(disabled on 2026-12-12 after the private-repo Actions minutes ran out). The feed has been
refreshed daily since 2026-12-15 by the workspace scheduled action instead.

### Encyclopedia scope — 2026-12-24

The owner fixed the scope: every fault in software, hardware, machine tools (CNC, lathe, milling,
PLC, industrial robots), factory machines (compressor, pump, boiler, chiller, injection moulder,
press), electronics, home appliances, cars (OBD2, warning lights, EVs), discontinued products and
pet devices — and **not living things** (no human or animal disease, diagnosis or prescription).

`lib/hub/taxonomy.ts` holds the nine top-level domains and maps each to the radar feed categories
(`data/radar/feed.json`) and guide directories (`lib/content/blog-categories.ts`).
`components/hub-taxonomy.tsx` renders the scope hub on `/[locale]/radar` and `/[locale]/fixes`;
all visible text lives under `radar.hub.*` in `lib/translations.json` for the 15 locales.

### Adding a source

Add it to `data/radar/sources.json` only after: an official publisher, a robots check that allows
the exact feed path, terms that permit automated retrieval of an index, and a parser kind that
keeps headline-level metadata only. Record the robots date, result and terms note in the entry.
