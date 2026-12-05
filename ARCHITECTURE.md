# Architecture

## Principles and logical flow

`Input -> normalize/sanitize -> identify machine/error -> retrieve approved knowledge -> ask high-information questions -> Safety Gate -> ranked FIX PATH -> outcome feedback`.

The serving plane is read-optimized: static generation or SSR, CDN/edge cache, search/index, and a read API over approved records. The ingestion plane is isolated: source acquisition, evidence snapshot/hash, extraction, verification, human approval, database publication, indexing, and cache invalidation. AI may assist only inside the isolated pipeline or as a gated fallback; it cannot publish or write directly.

## Boundaries

- Web client: accessible input, result rendering, locale negotiation, privacy controls.
- Delivery: static assets, SSR where required, edge cache, rate limits.
- Domain services: identity, diagnosis, knowledge retrieval, safety, sharing, community.
- Data: transactional approved knowledge, immutable evidence/audit objects, search index, analytics with minimized identifiers.
- Workers: source/radar scheduling, validation, translation workflow, indexing, integrity checks.

The category model is data-driven and versioned, not hard-coded into routes. A page becomes indexable only after evidence, uniqueness, localization, and quality thresholds pass.

## Technology candidates (not decisions)

Evaluate a typed web framework with mature static/SSR support; a relational database with graph-capable relations; object storage for immutable evidence; a search engine only if database search is insufficient; edge/CDN delivery; and a queue only when background-work requirements justify it. Selection criteria: static output, accessibility, i18n routing, operational simplicity, security maintenance, portability, ecosystem health, testability, measured performance, and total cost. Prefer fewer managed components and existing capabilities. Record selections in [DECISIONS.md](DECISIONS.md) before implementation.

## Evolution constraints

Start as a modular monolith with explicit module boundaries. Extract services only with measured scaling or security isolation needs. Cache keys include content version and locale. Every mutation is authenticated, authorized, validated, audited, idempotent where applicable, and never initiated directly by AI.

## Frontend MVP implementation

The frontend uses Next.js 16.4.0 App Router, React 19.3.0, TypeScript 5.9.3, and plain CSS. All 15 language homepages are pre-rendered from one shared component and complete dictionary set; Arabic is RTL. One registry drives routes, selectors, metadata, and Sitemap. The search, upload, category, and diagnosis controls are honest interface previews and collect no data until reviewed backend boundaries exist.

## Universal Language Layer™ — 2026-10-08

`lib/universal/` extends the existing shared language architecture: languages/detection/preference, TranslationService/Adapter/Cache and existing-RADAR extension ports. Requests use canonical content ID + source version/hash + target tag + translation version. The current cache is bounded in-memory with TTL and stale-source invalidation; a future shared cache must implement the same port. No persistent store, service or engine is duplicated. Frontend selected-locale-only payload delivery remains.

## Approved content and search — 2026-12-04

- Knowledge records are versioned JSON in `content/fixes/`, aggregated by `lib/content.ts`.
  No database, CMS or runtime AI is introduced for this slice.
- `/fixes` and `/fixes/[slug]` render from those records; articles are static, the index is
  server-rendered for the `?topic=` filter.
- The homepage search box filters the same records in the browser through a small
  `searchIndex(locale)` projection (title, symptom, search terms). The query never leaves the
  device; there is no API call and no logging.
- `radar/collect.mjs` is an isolated ingestion process. It writes only to `radar/`, can be
  disabled by file or environment, and its output is a review queue, not published data.
- Ads: `lib/ad-config.ts` (publisher identity + fail-closed unit flags) +
  `components/adsense-script.tsx` (loader on every page) + `components/ad-slot.tsx` (one placement
  after the article body, gated by the unit flags).
