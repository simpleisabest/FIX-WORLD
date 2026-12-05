# 24/7 RADAR — discovery pipeline

This folder is the internal discovery queue. The public, twice-daily status radar that feeds
`/[locale]/radar` lives beside it in `data/radar/` and `scripts/radar-collect.mjs` (see RADAR.md).

RADAR finds new official support documents. It does not write guides, does not
touch `content/`, and does not deploy.

## What one run does

1. Reads the approved allowlist in `sources.json`.
2. Fetches each source's `robots.txt` and checks the sitemap path against it.
3. Fetches the sitemap, hashes it (source integrity), and extracts URLs.
4. Filters by the source's include rules and known non-printing model prefixes.
5. Deduplicates against `state/seen.json`.
6. Writes at most `maxQueueItemsPerRun` items to `queue/YYYY-MM-DD.json` with
   `status: pending_review` and `humanApproved: false`, plus a run log.

Nothing in the queue is visible on the website. A reviewer turns an accepted
item into a content record through a pull request, with its own sources,
verification date and safety review.

## Controls

| Control | Where | Effect |
|---|---|---|
| Killswitch | `radar/KILLSWITCH` file or `RADAR_DISABLED=1` | Exits before any network request |
| Request budget | `policy.maxRequestsPerRun` | Hard ceiling per run |
| Rate limit | `policy.requestDelayMs` | Delay between requests to one host |
| Retries / backoff | `policy.retries` | Retries only on 5xx and network errors |
| Caps | `maxCandidatesPerSource`, `maxQueueItemsPerRun` | Stops runaway growth |
| Dry run | `RADAR_DRY_RUN=1` | Fetches and reports without writing files |
| No auto-publish | code | Queue entries are never read at build time |

## Source admission

A source is admitted only when all of these hold:

- an official manufacturer, standards body or regulator publishes it;
- `robots.txt` allows the exact sitemap/feed path for our user agent;
- terms permit automated retrieval of an index (we store URLs and a hash only);
- the content is product/support material, not user data.

`sources.json` keeps rejected candidates with the reason, so the same blocked
site is not retried every month. Current rejections are 403s from HP, Canon USA,
Epson and Samsung, and an address-restricted Brother answers site.

## Enabling the scheduled run

The workflow definition lives at `radar/workflows/radar-collect.yml`. It is not in
`.github/workflows/` because the GitHub App used for this branch is not allowed to create
workflow files. To turn the schedule on, copy it once:

```sh
cp radar/workflows/radar-collect.yml .github/workflows/radar-collect.yml
git add .github/workflows/radar-collect.yml && git commit -m "ci: enable radar discovery schedule"
```

The workflow runs daily at 20:00 UTC (05:00 KST) and on manual dispatch. It uploads the queue
as a 30-day artifact, has `contents: read`, and fails if anything under `content/` changed.

## Running locally

```sh
node radar/collect.mjs
RADAR_DRY_RUN=1 node radar/collect.mjs
RADAR_DISABLED=1 node radar/collect.mjs
```
