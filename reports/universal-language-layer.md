# Universal Language Layer™ foundation

Policy: **15 CORE LANGUAGES + UNIVERSAL LANGUAGE LAYER™**.

This frontend release adds architecture and language controls. Core 15 remains the only active full-localization route set. 46 picker entries are discoverability metadata, not 46 activated translations. Arbitrary canonical BCP 47 tags can be requested without creating a page.

## Scope and behavior

- Current Core route continues rendering its actual `lang`/`dir`; language preference never forces a redirect. Browser/manual signals are operational; Accept-Language is a pure injection/parser interface compatible with future delivery signals without changing static rendering.
- Native/English/code search, More Languages and local preference are shared by Header/Footer. Unavailable-provider feedback is localized across all 15 dictionaries. Manual preference is refreshed whenever either picker opens.
- Default TranslationService has no adapter, network transport or paid provider. Capability checks use curated homepage title only; troubleshooting input is excluded.
- Cache interface has canonical content ID, source version/hash, target language and translation version; bounded memory reference includes TTL, stale-source invalidation and request deduplication. Shared durable cache is deliberately not implemented in this frontend phase.
- Verified statuses, source/target/version, identifiers and evidence/safety checks gate serving/cache reuse. ORANGE/RED need approved safety review and OFFICIAL/VERIFIED status; draft/unverified output cannot be served. Integrity checks do not certify semantic accuracy or replace trusted reviewer provenance.
- Disabled-by-default provider policy includes rate/budget, request dedup, pending limits, kill switch and an automation-check port. Authoritative distributed server/bot/budget enforcement remains a provider integration prerequisite.
- Language RADAR extends the existing 24/7 RADAR contract. Demand evaluator outputs proposals only, requiring human approval. Analytics sink is a no-op; no usage counts, country/device data, query text or user identifiers are collected or fabricated.
- RTL direction primitives include Hebrew/Persian/Urdu and script overrides. Native language names can use their own direction; no untranslated homepage changes its global direction to pretend that a requested language is active.
- On-demand translations create no routes, Sitemap/hreflang entries or indexed pages. Core preview noindex policy remains unchanged. Full promotion requires reviewed demand, human approval, full localization, semantic/font/safety QA and actual hosted QA.

## QA and fixes

Reusable `qa:universal-domain` and `qa:universal` supplement the existing Core suite and are included in `qa:auto`; live runner also includes Universal modal regression.

Tests cover normalization, detection/manual priority, blocked local storage, native/English search, disconnected status, Header/Footer preference synchronization, invalid tags, modal keyboard/accessibility, RTL names, cache TTL/hash invalidation/dedup, identifiers/evidence/critical risk gates, zero default provider calls, rate/budget/automation/kill controls, canonical error context and proposal-only promotion.

A Core regression caught server/browser ICU name differences causing hydration mismatch. Fixed picker label data now matches exactly on server/client. Test locators also distinguish existing Core choices from hidden picker links; no error/a11y rule is disabled. Manual mobile screenshots of Korean/Arabic picker were reviewed.

## Provider connection prerequisites

Trusted official/source/safety provenance and semantic translation review; shared cache and atomic version invalidation; authoritative server authorization/rate/budget/abuse/bot controls; provider license/privacy/cost review and approval; per-script/font local smoke plus actual Preview/Live acceptance. No provider was connected and no new on-demand locale was activated.

## Final local validation

PASS: Lint, Type Check, production Build, domain unit gates, Core 45 viewport states, Universal 45 modal states, 225 actual Core transitions with reload, 30 Header/Footer logo clicks, normal-motion smoke, translation sanity, font coverage, all-locale light/dark favicon/Apple/Manifest/HTTP assets and selected-locale-only payload checks. 102 localized strings per Core dictionary / 1,530 total; no missing keys/fallback. Final measured initial CLS max: 0.000000. Client JS gzip: 193,981 bytes; no external font downloads. Official brand assets and main layout are unchanged.

Live status is BLOCKED — LIVE QA REQUIRED under the existing managed proxy restrictions. Push does not prove deployment completion; no on-demand locale is activated or claimed live-ready.
