# TODO

## Phase 0

- [ ] Select the initial evidence-rich, lower-risk category and define acceptance criteria.
- [ ] Create ADRs for framework, database/search, hosting, authentication, jobs, and analytics.
- [ ] Define a concrete threat model, data classification, retention schedule, and incident roles.
- [ ] Prototype taxonomy, machine/error identity, evidence snapshot/hash, and fix-path schema.
- [ ] Define confidence and FIX SCORE™ calibration without deceptive precision.
- [ ] Build the source allowlist and licensing/review process.
- [ ] Define SLOs, performance/cost budgets, and analytics event review.
- [ ] Specify locale-region policy and safety-critical translation review.
- [ ] Write Phase 1 testable requirements and AUTO QA thresholds.
- [ ] Choose a project license or explicitly retain proprietary status.

Feature implementation, paid services, and production deployment are intentionally excluded until these gates are resolved.

## Next after the first knowledge slice (2026-12-04)

- [ ] Human review of the 17 printer/scanner guides (Korean wording, model scope) before indexing.
- [ ] Decide whether `/[locale]/fixes` stays server-rendered or moves to static topic routes.
- [ ] Add a second approved RADAR source once a vendor grants a permitted feed (HP/Canon/Epson/Samsung currently 403). The live radar already covers CUPS releases for printing.
- [ ] Wire radar entries to specific fix guides once guide coverage passes printers (today the radar links to the guide index).
- [ ] Define the reviewer workflow that turns `radar/queue` items into content PRs.
- [ ] AdSense: add the site, verify with the published `/ads.txt` and `google-adsense-account` tag, create the slot, set Vercel env.
- [ ] Indexing decision: policy pages, content coverage for 15 locales, then sitemap/hreflang update.
- [ ] Replace JSON records with a database/search layer when the catalogue passes a few hundred records.
