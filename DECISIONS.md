# Architecture Decision Log

## Accepted foundation decisions

- **D-001:** Static/SSR and edge-cache first; AI last.
- **D-002:** `Source -> Evidence -> Verify -> Approve -> DB`; AI has no direct write path.
- **D-003:** Anonymous search/diagnosis/resolution; passwordless email only for community writing/comments.
- **D-004:** Originally 13 default languages sharing canonical facts and synchronized quality gates; expanded to the active 15-language policy by D-010.
- **D-005:** Data-driven extensible taxonomy; no empty indexable category pages.
- **D-006:** Start with a modular monolith unless evidence justifies distribution.
- **D-007:** AUTO QA and explicit human approval gate production.
- **D-008:** The frontend MVP uses Next.js 16.4.0 App Router, React 19.3.0, TypeScript 5.9.3, and plain CSS. This provides static/SSR output, typed locale routes, accessibility-friendly server HTML, and direct Vercel compatibility without a component framework or backend dependency.
- **D-009:** Biome 2.5.15 provides frontend linting. The current ESLint 9 release is unsupported and ESLint 10 conflicts with peer ranges in Next.js 16.4.0's lint plugin chain; Biome avoids committing either an unsupported release or an invalid peer graph.

## Open ADRs

Persistence/search, production hosting/edge, authentication provider, job execution, analytics, exact locale-region policy beyond the implemented `/en` and `/ko` routes, content licensing, and initial category. Each ADR must state context, options, evidence, security/privacy/cost impact, decision, consequences, and rollback.

## Accepted global language expansion

- **D-010 (2026-10-08, owner authorized):** Official language architecture expands from 13 to 15 with Arabic (`ar`, RTL) and Russian (`ru`). All 15 locale routes are active. Chinese route identifiers are `zh-CN`/`zh-TW`, with legacy script aliases redirecting to them. One homepage, complete locale dictionaries, and one locale metadata registry are retained. Native-name selectors show current locale and all 15 choices. The global default remains English (`/` → `/en`, x-default `/en`); noindex remains unchanged. RTL uses logical layout and bidi isolation rather than mirrored brand artwork. Rollback restores the prior registry/routes/metadata from Git; no data migration or new service is needed.

## Universal Language Layer™ — 2026-10-08

**D-011 (2026-10-08, owner authorized):** Preserve Core 15 and extend through Universal Language Layer™. Selector-only frontend expansion uses a native dialog and existing React/Next/CSS stack. Local preference does not cause redirects. Default adapters/telemetry are disconnected; memory cache/guards are reference implementations behind replaceable ports. No extra indexed pages, shared DB, paid provider, automatic promotion or production configuration change. Human-reviewed full-locale activation is separate.

## Accepted content and monetization slice — 2026-12-04

- **D-012:** Approved knowledge for the first category is stored as versioned JSON in
  `content/fixes/` and read at build time. Reason: no database or CMS is justified for 17 records,
  diffs are reviewable, and the reviewer boundary stays in Git. Consequence: a database or search
  service is still required before the knowledge base grows past a few hundred records. Rollback is
  removing the JSON and the two routes.
- **D-013:** Guide bodies are published in English and Korean only; the other 13 locales serve a
  localized index and the published-language titles with an explicit notice. Reason: 15-language
  machine translation of safety instructions would violate the evidence rule. Consequence: those
  locales have thinner content until a reviewed translation exists.
- **D-014:** RADAR writes only to `radar/` and CI uploads its queue as an artifact instead of
  committing. Reason: a bot push to `main` would trigger a production deployment without human
  approval. Consequence: a reviewer must fetch the artifact and open a content PR.
- **D-015 (revised 2026-12-05):** Publisher identity is always served — every page carries the
  `google-adsense-account` meta tag and the `adsbygoogle.js` loader for the issued id — while ad
  *units* load only when both `NEXT_PUBLIC_ADSENSE_ENABLED=true` and a numeric slot id are set;
  `/ads.txt` is static from the issued publisher id. Reason: AdSense site verification requires the
  tag and loader on every page; keeping units fail-closed means enabling an ad is still a Vercel
  environment change, not a code change. Consequence: the default HTML now includes one external
  loader script (no ad element, no reserved space).

- **D-016 (2026-12-05):** The 70-language layer is the shared engine in
  `packages/global-i18n-70` (Google Play 70-language basis, 4 RTL, tier order), wired in as a
  `file:` dependency with `transpilePackages`. Reason: the same registry must serve every global
  site instead of a hand-maintained list per site. Consequence: the picker's 70 rows, names,
  directions and search order come from one file; `qa:language-registry` and `qa:universal-domain`
  fail if the site's list and the engine disagree. Only the Core 15 still own routes, dictionaries,
  hreflang and Sitemap entries, so the other 55 stay discoverable request targets with the existing
  "translation not available yet" notice. Rollback is removing the dependency and the 55 rows.
- **D-017 (2026-12-05):** Adopt the family-wide revisit pixel (`lib/pixel`, `POST /api/pixel/event`,
  `window.__pixel`) in the same contract as the other owner sites: `page_view`, `cta_click`, `lead`,
  `revisit`; Meta/GA4 slots only when `NEXT_PUBLIC_META_PIXEL_ID` / `NEXT_PUBLIC_GA_ID` are set;
  `fbq('consent','revoke')` and GA4 Consent Mode `denied` before consent; no name/phone/email/IP
  accepted, stored or sent; a fail-closed collector whose rate limit is its own. Reason: one
  measurable revisit signal without a paid provider or a PII store. Consequence: each of the three
  root layouts mounts one client component, QA allows exactly the first-party pixel POST and nothing
  else non-GET, and `qa:pixel` covers the contract, the collector and the rendered behaviour.

