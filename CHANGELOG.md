# Changelog

All notable changes will be documented here. The project has not released a version.

## Unreleased

### Added

- LIVE RADAR: `scripts/radar-collect.mjs` + `scripts/radar-collect.test.mjs` collect official
  status, release and security feeds from a robots-checked allowlist (`data/radar/sources.json`)
  with deterministic parsers, dedupe, retention and per-source controls; the result feeds
  `/[locale]/radar` (15 locales, sitemap entries) and `data/radar/feed.json`. No paid API, no
  secret, no third-party body text — headline, state, time and link only (owner brief 2026-12-06).
- `.github/workflows/fix-world-radar.yml`: twice-daily collection, unit tests, feed commit.
- `lib/ad-config.ts` `adsenseAccountMeta` and unconditional loader in
  `components/adsense-script.tsx`: every page (all 15 locales, `/blog`, `/`) now emits
  `<meta name="google-adsense-account" content="ca-pub-6775676862232694">` and loads
  `adsbygoogle.js?client=ca-pub-6775676862232694` (`async`, `crossOrigin="anonymous"`) for
  AdSense site verification (owner brief 2026-12-05). Ad units stay fail-closed (D-015 revised).

### Changed

- `app/[locale]/layout.tsx`, `app/(root)/layout.tsx`, `app/(blog)/layout.tsx`: publisher meta on
  all three root layouts; the blog and root layouts now also load the AdSense script.
- `scripts/browser-qa.mjs`, `scripts/universal-browser-qa.mjs`, `scripts/customer-copy-qa.mjs`, `scripts/qa-report.mjs`:
  ad gates now separate the always-on AdSense loader from ad units — no *visible* ad surface and
  no authored unit may render, AdSense publisher endpoints (googlesyndication, doubleclick,
  adtrafficquality, recaptcha) are allowed in the no-transport checks, and `QA_LOCALES` scopes
  browser/universal runs locally.
- `MONETIZATION.md`, `DECISIONS.md`, `ARCHITECTURE.md`, `FEATURES.md`, `README.md`, `ROADMAP.md`,
  `TODO.md`, `.env.example` updated to the “publisher always on, units fail-closed” state.

## Printer & scanner knowledge slice — 2026-12-04

### Added

- `content/fixes/{hp,canon,brother,epson}.json`: 17 guides built from 18 official manufacturer
  documents, each with scope, risk, confidence, retrieval date, sources and English/Korean text.
- `/[locale]/fixes` (15 locales) and `/[locale]/fixes/[slug]` (en/ko) with topic filters, related
  guides, source lists and BEFORE YOU FIX™ safety sections.
- Homepage search now matches approved guides locally; the Printers & Office card opens the section.
- `radar/` discovery pipeline (allowlist, robots check, hash, dedupe, reviewer queue, killswitch,
  budget, retry/backoff) and `radar/workflows/radar-collect.yml` (artifact only, no push; copy into `.github/workflows/` to activate).
- AdSense: `lib/ad-config.ts`, `app/ads.txt`, `components/ad-slot.tsx`, `components/adsense-script.tsx`,
  `.env.example` — fail-closed, disabled by default.
- `reports/docs-code-consistency.md` mapping each documentation claim to code and a real check.

### Changed

- `lib/translations.json`: new `content` namespace in all 15 locales.
- `scripts/language-leakage-qa.mjs` / `language-leakage-dom.mjs`: content-route scenarios, content
  provenance checks, `QA_WIDTHS`/`QA_LOCALES` for scoped runs; new pages registered in `coveredPages`.

### Verified

- typecheck, biome lint, production build (70 static pages), static i18n gate (15 locales, 1,980 values),
  HTTP checks for new routes, `/ads.txt`, `/sitemap.xml`, and one real RADAR run.
- Browser suites were not run here: Chromium cannot start without libnspr4/libnss3 in this container.

### Added

- Initial FIX WORLD repository foundation and product, architecture, security, quality, operations, growth, and governance documentation.
- Frontend-only responsive homepage MVP with English and Korean routes, 13-locale registry, honest empty states, safety-first content, metadata, and accessible interactions.

### Changed

- Preserved the existing frontend stack and requested homepage section order; added an explicit preview notice, localized accessible navigation, empty-input validation, local category selection, keyboard menu dismissal, and meaningful footer disclosures.
- Extracted UI messages with compile-time English/Korean parity checks and expanded responsive, interaction, privacy, route, and accessibility browser QA.
- Corrected outdated README implementation status; documented absent official branding assets and blocked Vercel access.

- Applied the official horizontal logo to Header and Footer with root links, intrinsic dimensions, a proportional WebP derivative, and mobile header wrapping. Preserved the original PNG and all symbol, wordmark, and tagline content; favicon unchanged.
- Logo QA: lint, typecheck, build, unchanged-source/dimensions checks, eight English/Korean responsive browser scenarios, logo asset HTTP/MIME, Header/Footer root navigation, and accessibility checks pass. Manual Header/Footer screenshots reviewed; initial-load CLS measured 0 at 320, 900, and 1440px.

## Official favicon

The approved 721×721 PNG `fix-world-favicon.png` remains unchanged; an identical source copy is preserved at `public/brand/fix-world-favicon-original.png`. Proportional Lanczos downscaling produces 16, 32, 48, 180, 192, and 512px PNGs in a source-fingerprinted directory under `public/brand/`. No symbol, color, text, or background changes are applied. `app/favicon.ico` contains 16/32/48px frames and uses Next.js file-based favicon metadata. Shared typed metadata connects sized PNG icons, the 180px Apple Touch Icon, and a minimal icon-only Web Manifest. Fingerprinted static paths provide normal asset versioning; no service worker, installation flow, or other PWA behavior is added. Existing logo, layout, translations, canonical/OG/title/description, and preview indexing policy are unchanged.

Favicon validation: lint → typecheck → build → asset checks → metadata/favicon checks PASS. ICO uses opaque RGBA PNG frames as required by Next.js's image decoder, preserving all original RGB colors. Verified 16/32/48px symbol identity, Apple safe margins, light/dark appearance, English/Korean metadata, all asset HTTP 200 responses, and existing logos; eight responsive/accessibility browser scenarios PASS. Run `node scripts/favicon-qa.mjs` against a production server at port 3002 (or set `QA_BASE_URL`). Original files, logo components, and homepage CSS match `origin/main` byte-for-byte.

## White footer alignment

Footer now matches the white Header: Deep Navy primary text/navigation, neutral gray secondary/copyright text, Technology Blue hover/expansion indicators, and light gray dividers. The approved logo and its aspect ratio remain unchanged. Brand copy sits directly below the left-aligned logo. Community, Privacy, and Terms disclosures appear once within footer navigation, preserving their content and anchor IDs with keyboard-accessible native details controls. Spacing is compact; links and summaries retain 44px touch targets. Header, homepage body, and all brand assets are unchanged.

Footer validation: lint, typecheck, build, eight English/Korean responsive scenarios, axe WCAG 2.2 AA checks, keyboard disclosure controls, retained logo/root links, contrast, touch targets, and overflow checks PASS. Expanded disclosures additionally passed accessibility checks at 320/900/1440px. Initial CLS is 0 in every scenario. Desktop/tablet/mobile screenshots reviewed. Header/main source and brand assets are unchanged.

## Footer contact

Official contact appears below the existing footer logo and brand description, using `Contact` in English and `상담·문의` in Korean. The email is stored once in `lib/brand-config.ts`; translations contain only the label, allowing all 13 target locales to reuse the same address. The mailto link has a localized accessible name, 44px touch target, and restrained styling on the existing white footer. Header, Hero, logos, favicon, main layout, and footer navigation remain unchanged.

Contact validation: lint → typecheck → build → responsive/link QA PASS. Eight English/Korean scenarios cover 320px mobile through tablet/desktop, mailto target, localized accessible name, unique footer-only placement, keyboard focus, 44px touch target, retained navigation, contrast/accessibility, overflow, and initial CLS (0 throughout). Existing Header, Hero, main content, logo, and favicon are unchanged.

## Hero trust message readability

The English/Korean Hero trust message now uses 1.35rem (1.8× its former 0.75rem), weight 700, and the existing deeper Technology Blue shade used by the search hover state for stronger contrast. Its Green Status Dot and centered alignment are retained; 20–28px spacing separates it from the main headline. Text wraps naturally on narrow screens. Type hierarchy remains Main Headline > What's wrong? > Trust Message > description. Other Hero controls, logo, search, and layout are unchanged.

Trust-message validation: lint, typecheck, production build, eight English/Korean responsive/accessibility scenarios PASS. Confirmed 21.6px/700 text on 320/900/1440px screens, 8px Green Dot, expected headline/question/trust/description hierarchy, mobile wrapping, and screenshots. Initial CLS is 0 throughout. The only UI change is scoped trust-message CSS.

## 15-language global architecture — 2026-10-08

- Expanded the former 13-language policy to 15, adding Arabic RTL and Russian while activating all target locales. Chinese routes use `zh-CN`/`zh-TW` with permanent script-alias redirects.
- Added complete dictionaries for every locale, shared current-language selectors with active checks, localized SEO metadata, reciprocal hreflang and a 15-locale Sitemap. Existing English/Korean UI, official brand assets, white footer/contact, and frontend-only behavior remain.
- Added direction-aware layout/icons and bidi isolation without mirroring logos or changing identifiers. Updated current policy documents; earlier 13-language history is preserved.

Validation: lint, typecheck, production build, 1,380 translated string values, 45 responsive/accessibility scenarios, Arabic RTL regression, actual language navigation, reciprocal SEO/Sitemap, and all-locale light/dark favicon checks PASS. Initial CLS is 0; official brand assets remain unchanged. Hosted deployment status cannot be verified through the environment's blocked GitHub status API.

## 15-language AUTO QA and live test

Expanded reusable regression to 390/768/1440px rendering, all 225 language transition pairs, actual navigation/quick-input/category actions, localized input, font/encoding/clipping evidence, translation sanity, disabled-ad checks, and client dictionary payload checks. Added a live runner and ordered CI-compatible QA command with separate FAIL/BLOCKED exit codes. Fixed all-locale translation data in the client bundle by passing only the current dictionary; added the previously absent disabled AdSlot/configuration foundation outside the Search region, without requests or visible placeholders. Live target is owner-confirmed fixworld.app; current managed proxy returns 403, so live acceptance remains BLOCKED.

Visual QA additionally corrected Arabic-only empty search placeholder alignment; entered Latin identifiers retain automatic LTR direction. Official logos, favicon assets, and English/Korean layouts remain unchanged.

## Universal Language Layer™ — 2026-10-08

Added 15 CORE LANGUAGES + UNIVERSAL LANGUAGE LAYER™ foundation: searchable More Languages, nonintrusive detection/preferences, localized unavailable states, provider-neutral adapter, bounded versioned memory cache, identifier/evidence/safety gates, cost-control and existing-RADAR/analytics ports. No provider calls, extra locale pages, telemetry or indexing activation. Existing 13-language history and Core 15 brand/layout/routes are preserved.

Validation: Core 45 + Universal 45 states, 225 Core transitions, cache/safety/cost domain gates, Type Check/Build, official assets, accessibility and payload checks PASS. Fixed ICU-induced hydration mismatch with static catalog names and synchronized manual preference across Header/Footer. Live access remains separately blocked.

## 2026-10-08 — Customer-facing copy cleanup

- Replaced Hero development status with localized symptom/error-code guidance in all 15 Core languages.
- Removed footer internal runtime/status copy; retained brand, white layout, contact and policy navigation.
- Rewrote policy, unavailable diagnosis/input and Universal-language guidance around actual customer-facing availability; no diagnosis/provider/upload backend was activated and input remains unsent.
- Replaced evidence-pipeline wording in the empty Trending section with a truthful no-verified-data notice.
- Added a reusable customer-copy terminology and rendered-state gate to local/live QA. Existing indexing, locale/RTL, SEO, brand assets and disabled advertisements are unchanged.
- Strengthened that gate so I18N requires both zero missing keys and zero rendered wrong-language leakage across visible copy, metadata, ARIA labels, placeholders, interaction notices, Footer disclosures and Universal Language status UI. Native language names in selectors remain intentional.

Validation: Lint/Type Check/Build, 15-language parity/sanity (1,515 strings), 45 Core viewport/accessibility states, 45 Universal modal states, 75 customer-copy states, font coverage and all-locale favicon/metadata PASS. Initial CLS 0; no internal copy matches or troubleshooting-input transport. Hosted deployment is not inferred from local success.

## 2026-10-08 — Core locale browser-translation guard

- Prevented browser auto-translation from rewriting verified Core locale copy after render by adding the standard `translate=no` document policy and Google `notranslate` metadata. The reported Korean phrase does not exist in the dictionaries or Git history; translating the protected `FIX WORLD` brand into Korean identified post-render browser translation as the reproducible risk path.
- Added guard assertions, mutation controls and 45 full-page screenshot artifacts to the rendered Golden Copy gate. Core dictionaries, Universal provider logic, routes, noindex policy, branding and layout are unchanged.

## 2026-10-08 — Language leakage detection and repair

- Added permanent value/script/source, hard-coded UI/metadata/accessibility and real DOM leakage gates, with narrowly scoped native-name/brand/technical/shared-word exceptions and failing mutation controls.
- Removed two hard-coded English metadata defaults and localized the inactive AdSlot accessible label across Core 15.
- Replaced English-only Universal option subtitles with language codes; native/English/code search and fixed hydration-safe catalog names remain supported.
- Added full rendered-copy comparison to all 225 language selector transitions/reloads and connected the 45-viewport interaction gate to AUTO QA, Live QA, prebuild and GitHub CI.
- Preserved original branding, footer/contact, Arabic RTL, existing layout, disabled ads, noindex policy and disconnected diagnosis/translation services. Production Korean leakage is not attributed to a guessed cause when Live access is unavailable.

Validation: 15×102 values, 45×22 rendered states, five failing mutation controls, 225 full-copy selector transitions/reloads, Core 45 and Universal 45 WCAG/RTL/layout states, software/prebuild/source/fallback/font gates PASS. No local Korean/other-script leakage remains. Local and hosted acceptance are recorded separately in `reports/15-language-leakage-qa.md`.
