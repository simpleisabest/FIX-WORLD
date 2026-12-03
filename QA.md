# AUTO QA™

AUTO QA gates content and software releases. A failure blocks deployment or publication; bypass requires documented human authorization, scope, expiry, and rollback.

Content gates: canonical identity, evidence availability/hash, official-source preference, applicability, citation support, confidence calibration, safety classification, prohibited actions, freshness, uniqueness, locale completeness, accessibility, and thin-page checks.

Software gates: build/type checks, unit/integration/E2E, schema compatibility, security and dependency scans, secrets scan, accessibility, locale parity, performance budgets, cache behavior, migrations/rollback, observability, and deployment smoke tests. Human review remains mandatory for production and high-risk guidance.

## Frontend validation — 2026-10-08 (Asia/Seoul)

- PASS: `npm run lint`, `npm run typecheck`, `npm run build`, and `npm run qa:browser`, in that order.
- PASS: 7 browser scenarios covering English/Korean at 320px, 375/390px mobile, 900px tablet, and 1440px desktop; axe WCAG 2.2 AA checks, runtime errors, input validation, category focus, quick-input disclosures, privacy requests, navigation, metadata, overflow, keyboard menu, locale targets, root redirect, and untranslated-route 404.
- PASS: manual inspection of English desktop and Korean 320px screenshots; `git diff --check`; npm audit reports 0 known vulnerabilities across the locked graph.
- Measured local Lighthouse 13.5.0 mobile English: Performance 99, Accessibility 100, Best Practices 100, SEO 63; LCP 2.1s, CLS 0, TBT 40ms. The SEO indexing audit fails intentionally because the preview is `noindex, nofollow`; indexing must not be enabled to raise the score. Measurements are local, not hosted Preview results or production guarantees.
- PENDING: official logo and favicon integration. No supplied brand assets are available in the checkout or shared workspace; retain the documented text brand rather than inventing replacements.
- BLOCKED: Vercel Preview deployment and remote Live Test; no project link/authentication is available and the Vercel API destination is proxy-denied (403). No production deployment or domain attachment was attempted.

Software checks pass; branding and remote Preview acceptance remain incomplete.

## Active 15-language frontend gate

The prior dated English/Korean QA above is historical. The current gate validates all 15 full locale dictionaries (recursive keys, types, nonempty values, array lengths, protected identifiers, no fallback), all 15 routes and selectors, localized lang/title/description/Open Graph, 15 reciprocal hreflang links plus x-default, and Sitemap parity. Browser checks run every locale at mobile/tablet/desktop, including long German/Portuguese/French/Hindi/Vietnamese/Russian strings, axe WCAG 2.2 AA, menu keyboard behavior, contact/asset/search regressions, overflow, and CLS. Arabic has explicit RTL direction, logical positions, mirrored arrows, unmirrored brand image, isolated contact, and LTR model/error/URL input checks. Unknown locale remains 404; legacy Chinese aliases redirect. Deployment results are reported separately from local QA.

## 15-language validation result — 2026-10-08 (Asia/Seoul)

- PASS: lint, typecheck, production build, asset/metadata/favicon checks, and global browser QA. All 15 locale pages are statically generated.
- PASS: 92 string values per dictionary, 1,380 total; exact recursive key/type/array parity, nonempty translations, protected brand identifiers, and no fallback.
- PASS: 45 locale/viewport scenarios at 320px mobile, 900px tablet, and 1440px desktop; WCAG 2.2 AA axe audit, 44px action targets, keyboard menus/disclosures/selectors, long-string overflow, search privacy, contact links, retained white footer, and official logo proportions. Initial CLS is 0 throughout.
- PASS: Arabic RTL search/icon/arrow positioning, unmirrored logo, isolated brand/contact, and intact LTR error/model/protocol/URL input; Russian full translations and responsive layout. Long-language screenshots were reviewed.
- PASS: 15 actual selector navigations, reciprocal 15-language plus x-default metadata/Sitemap, root English redirect, unknown-locale 404, and legacy Chinese redirects.
- PASS: unchanged official brand sources/derivatives; favicon, Apple Touch Icon, and Manifest assets return HTTP 200 across all 15 locales in light/dark themes.
- Test stabilization: accessibility audits reload the page after interaction tests to avoid pending scroll/focus movement affecting sticky-header hit-testing. No accessibility rule was disabled.
- Hosted deployment status remains separate: GitHub status API is Forbidden in this environment; local checks do not establish Vercel deployment success. Preview noindex and production-domain policy remain unchanged.

## 15-language AUTO QA + confirmed live target

Reusable scripts now cover STATIC/BUILD/browser/visual/mobile/SEO/accessibility/performance checks, all 225 actual selector source/target transitions with reload, normal-motion UX, and disabled AdSlot regression. Required screen widths are 390/768/1440px, yielding 45 states. Detailed per-locale results and remaining live gate are recorded in `reports/15-language-auto-qa.md`. Font coverage and screenshots supplement browser/axe checks; this is a language sanity review, not native-speaker linguistic certification.

The owner confirmed `https://fixworld.app` as the live target. Both HTTPS CONNECT and browser navigation are denied by the managed proxy (403 / ERR_TUNNEL_CONNECTION_FAILED). Record **BLOCKED — LIVE QA REQUIRED**; do not classify a proxy denial as a measured origin outage, claim hosted success, or infer deployment completion from a successful Push. Reusable `qa:live` distinguishes test failures (exit 1) from access blockers (exit 2). Local passing checks permit the authorized frontend fix Push, but do not establish the final release gate. Existing noindex/domain policy remains unchanged.

I18N acceptance requires both `Missing Translation Key = 0` and `Wrong-Language Leakage = 0`. The customer-copy gate renders five interaction states for every Core locale and rejects Korean text on non-Korean surfaces, unexpected English dictionary fallback, values copied from another locale, internal development terminology, and leakage in metadata, ARIA labels, placeholders, notices, Footer disclosures, or Universal Language status UI. Native language names in language selectors and protected product/technical identifiers are intentional exceptions.

Final local result: PASS for lint/typecheck/build, 1,380-string translation parity/sanity, 45 final-build viewport states, 225 language transitions, 30 Header/Footer logo clicks (15 locales), font coverage/visual review, all-locale light/dark icon metadata/assets, current-locale-only client payload, normal-motion smoke, and disabled advertisements. Initial CLS is 0. Three findings were corrected: client dictionary overloading, missing disabled ad foundation, Arabic placeholder alignment. The remaining overall result is BLOCKED solely by the confirmed live URL network denial.

## Universal Language Layer™ — 2026-10-08

Universal QA supplements Core 15 regression with More Languages/searchable native names, browser suggestions without redirects, manual preference and blocked storage, disconnected-provider states, keyboard/modal accessibility, mobile overflow, RTL name direction, invalid tags, cache TTL/source invalidation/dedup, evidence/safety/identifier preservation, noindex/no new sitemap URLs, cost/automation guards and zero transport. A requested non-Core language is not an activated locale. Activation requires per-script/font smoke and actual Preview/Live browser QA. A proxy-denied live run remains BLOCKED, not PASS.

Universal foundation validation: local PASS for domain/safety/cache/cost controls, Core 45 + Universal 45 screen states, 225 Core transitions, 30 logo clicks, normal-motion, 1,530 translated strings, font/script coverage, metadata/SEO/no extra routes, official assets, a11y and payload/performance. Hydration mismatch caused by ICU-generated labels was fixed with static catalog data; manual preference refresh keeps Header/Footer synchronized. Final Core initial CLS max 0.000000. Full evidence and integration prerequisites: `reports/universal-language-layer.md`. Provider calls and telemetry transmission remain zero. Hosted acceptance remains BLOCKED until the confirmed Live URL is reachable.

## Customer-facing copy gate — 2026-10-08

`npm run qa:customer-copy` automatically checks all 15 dictionaries for English and localized development terminology, then checks each locale's rendered Hero/Footer, search and quick-input notices, expanded policies and unavailable Universal translation state. English/Korean required guidance is exact, retired status keys are absent, current language stays intact and troubleshooting input is not transmitted. The gate is included in local `qa:auto` and permitted `qa:live` runs. Framework attributes, source-code identifiers, engineering docs, historical records and user-entered technical identifiers are outside the copy scan.

Core responsive/accessibility regression still covers mobile/tablet/desktop and Arabic RTL. A passing local build/copy scan does not prove the deployed revision; hosted access failures remain separately BLOCKED.

Cleanup validation result: PASS for Lint, Type Check, Build, 15 complete dictionaries (101 strings each / 1,515 total), translation/fallback sanity, font coverage, 45 Core responsive/WCAG 2.2 AA states, 45 Universal modal/accessibility states, 75 customer-copy states and all-locale light/dark favicon/metadata checks. Zero customer-copy terminology matches, zero horizontal overflow, initial CLS 0, and no diagnostic input transmission. English desktop, Korean mobile and Arabic mobile screenshots were reviewed. Official brand assets, contact, locale/RTL architecture and disabled AdSlot remain unchanged. Evidence: `/tmp/fw-cleanup-core/results.json`, `/tmp/fix-world-customer-copy-qa/customer-copy-results.json` and the Core/Universal/favicon QA logs. Hosted deployment acceptance remains separate.

## Language-leakage release gate — 2026-10-08

Permanent validation combines dictionary scripts/source values, hard-coded JSX/metadata/accessible-message scanning and real rendered DOM bindings. Exact native names, brands, technical identifiers and reviewed native shared words are the only approved exceptions. English-only secondary language labels were removed; metadata source defaults and the disabled ad accessible label are localized. The Core dictionary now has 102 strings / 1,530 across all 15 languages, including the inactive ad label.

Run `npm run qa:language-leakage` with `QA_BASE_URL` against the built server. The suite requires 45 viewports, direct/reload/switch checks, source-language notice regression, full UI/metadata, all six Quick Inputs, category/expanded policies, Universal modal/unavailable/error states, Arabic RTL/LTR identifiers and zero overflow/runtime/asset errors. Negative controls deliberately inject Hangul, English and foreign scripts, including a misleading `lang=ko` attribute, to prove that detection can fail. Source/translation gates run in prebuild; rendered gates also run on main Push/PR CI. CI YAML/source checks are local configuration verification, not proof that the hosted job ran or branch protection was configured.

225 real selector transitions now compare the full selected-language UI before and after reload. Overall release status remains BLOCKED if the confirmed live target is proxy-denied, even when all local software/I18N checks pass. Do not infer a stale cache, routing failure or client-state cause for an inaccessible deployment.

Rendered locale acceptance additionally requires `translate=no`, Google `notranslate` metadata, exact Golden Copy bindings, direct/reload/switch state checks and 45 linked full-page screenshots. This blocks browser auto-translation from converting protected Core copy or the FIX WORLD brand into the browser's preferred language after the application renders.

Final local leakage validation: PASS — 1,530 values, 45 viewports / 990 DOM snapshots, seven caught DOM mutation controls, 225 selector pairs with full-copy navigation/reload comparison, 45 Core responsive/axe screens and 45 Universal modal/axe screens. Lint/Type Check/Build/prebuild, fallback sanity and font coverage pass. Korean/other-script dictionary leakage and current source issues are 0; initial CLS is 0. Four earlier source paths plus the missing browser-translation guard were repaired. See `reports/15-language-leakage-qa.md`; hosted confirmation remains BLOCKED until Live access is possible.

## Content and RADAR coverage — 2026-12-04

- Static gate: 15 locales, 1,980 values, plus source audit. New pages are registered in
  `scripts/i18n-policy.mjs` `coveredPages`.
- Rendered gate: `scripts/language-leakage-qa.mjs` now checks `/fixes` in all 15 locales and
  one English and Korean article, including chrome bindings, language attributes, `lang` on
  published-language text, and content provenance (only reviewed JSON values are allowed).
- `QA_WIDTHS` and `QA_LOCALES` allow a scoped local run. CI keeps the full 15 × 390/768/1440
  matrix; a scoped local pass is not a release gate.
- RADAR has its own operational checks (`RADAR_DISABLED`, `RADAR_DRY_RUN`) and a CI guard that
  fails if a run modifies `content/`.
- Environment limitation observed on 2026-12-04: the local container cannot launch Chromium
  (missing libnspr4/libnss3 and no package manager), so browser suites were not run here.
  Build, typecheck, lint, the static i18n gate and HTTP route checks were run and are recorded
  in `reports/docs-code-consistency.md`.
