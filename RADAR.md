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
