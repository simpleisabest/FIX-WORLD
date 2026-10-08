# 15-language leakage QA and repair — 2026-10-08

Local software/I18N: **PASS**. Hosted release: **BLOCKED** until Live QA is possible. An inaccessible origin does not establish a cache, routing, client or server cause.

## Findings and repairs

- The reported Korean phrase `세상을 고치다` does not exist in the current dictionaries, components or Git history. Core routing, state, storage and caches have no Korean merge/fallback path. Its literal replacement of the `FIX WORLD` brand is evidence of browser translation mutating DOM after application render; the document previously had no translation opt-out. Core pages now set the standard `translate=no` policy and Google `notranslate` metadata, and the rendered gate fails if either guard is absent.
- Korean leakage: 0 in the 1,530 dictionary values. Only approved native-name configuration contained Korean outside dictionaries. The reported Production strings are absent from Git and match post-render browser translation; the missing document guard was the application-side root cause and is now covered by mutation tests.
- English dictionary fallback: 0. Browser baseline in `/ja`, `/ar`, `/es` showed 46 English secondary language-name labels in each Universal dialog. One English-fixed display binding was replaced with Native Name + language code; native/English/code search remains supported.
- Hard-coded ordinary UI/metadata strings: 3 — root redirect description, locale-layout default title, and disabled AdSlot accessible label. Root description now reads the English dictionary; shared title contains only the brand; ad label is translated in Core 15. Normal page metadata was already localized, and ads remain disabled.
- Other dictionary language/script leakage: 0. No stale-cache/routing/client/server/interaction-message defect was reproduced. A rapid App Router metadata audit initially ran before streamed metadata reached head; readiness now requires correct metadata within five seconds, without disabling its checks.

Root-cause inventory: `HARD_CODED_STRING` 3; English-only catalog display 1. Four source paths repaired, including 15 new ad-label translations. No dictionary was repaired using a guessed language classification.

## Permanent gates and local evidence

- 102 values per locale / 1,530 total: recursive parity, nonempty, scripts, source/fallback, encoding and terminology PASS.
- Source audit covers TS/JS JSX, accessible attributes, metadata and direct message/notification literals. Unregistered new pages fail `MISSING_UI_COVERAGE` until a rendered scenario is implemented.
- Exact reviewed key/value/locale exceptions cover valid loanwords/cognates/shared Han spelling. CI never regenerates the inventory. Native-name exceptions require verified control context, language tag/name/code/href/direction/active mapping; arbitrary `lang` attributes and whole containers are not exempt.
- Brands and normal HTTP/DNS/TLS/Wi-Fi/USB/API/URL/model/error identifiers remain intact. User input is distinct from application copy.
- 45 viewports / 990 DOM snapshots: direct URL, reload, actual switch with a prior source-language notice, full UI/metadata, menu, empty search, submit, all six Quick Inputs, category, Community/Privacy/Terms, Universal modal/unavailable/request/error states. Zero findings, overflow, runtime or broken-asset errors.
- 45 full-page PNGs are paired with the locale/viewport DOM evidence; every row records its screenshot path. Browser-translation-guard mutation controls supplement the existing leakage mutations.
- Five DOM mutation controls caught Hangul injection, misleading `lang=ko`, Spanish English fallback, Arabic Russian copy and Russian Arabic copy. Static controls also reject Hangul in every non-Korean locale, Portuguese source copy in Spanish and English pasted into another key.
- 225 actual selector pairs compare full UI after navigation and reload: 450 additional DOM comparisons. Core responsive/WCAG 2.2 AA: 45 PASS, initial CLS 0. Universal modal/WCAG 2.2 AA: 45 PASS. Software/prebuild/fallback/font gates PASS.
- Static gate runs before Build. Rendered gates run in AUTO QA, Live QA, the 225-pair suite and main/PR GitHub CI. CI YAML and pinned official Action tags were verified locally; hosted CI execution and branch-protection settings are not claimed.
- Brand files, logo component, favicon metadata, contact configuration, locale/direction registry and Universal domain/provider logic are unchanged. Ads, diagnosis and translation transport are not activated.

## Per-locale matrix

Every row covers 390px / 768px / 1440px. Existing localized notices/error states are checked without introducing a new Toast feature.

| Locale / route | Initial / direct | Navigation / Hero | Search / Quick | Interaction / Modal | Footer | Metadata | Reload / switch | Leakage / layout | Live |
|---|---|---|---|---|---|---|---|---|---|
| `en` / `/en` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | BLOCKED |
| `ko` / `/ko` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | BLOCKED |
| `ja` / `/ja` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | BLOCKED |
| `es` / `/es` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | BLOCKED |
| `pt` / `/pt` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | BLOCKED |
| `de` / `/de` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | BLOCKED |
| `fr` / `/fr` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | BLOCKED |
| `zh-CN` / `/zh-CN` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | BLOCKED |
| `zh-TW` / `/zh-TW` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | BLOCKED |
| `hi` / `/hi` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | BLOCKED |
| `id` / `/id` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | BLOCKED |
| `it` / `/it` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | BLOCKED |
| `vi` / `/vi` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | BLOCKED |
| `ar` / `/ar` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | BLOCKED |
| `ru` / `/ru` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | BLOCKED |

Arabic passes RTL, translated placeholders/notices, LTR model/error/protocol/URL input, mirrored CTA arrow, unmirrored logo and requested-language name direction. Existing brand/contact/white-footer/disabled-ad regressions pass.

## Reproduction and artifacts

Run Lint → Type Check → Build/prebuild → qa:translation → qa:language-leakage → qa:browser → qa:universal → qa:language-switch with QA_BASE_URL pointed at the built server; typography-qa.py checks font coverage. Default suite entry is qa:auto; qa:live runs against QA_LIVE_URL after origin preflight.

- Baseline: `/tmp/fw-language-leakage/baseline-source.json`, `/tmp/fw-language-leakage/baseline-modal.json`.
- DOM/matrix: `/tmp/fw-language-leakage-final/language-leakage-results.json`, plus per-locale/width DOM files.
- Core: `/tmp/fw-leakage-core/results.json`; Universal: `/tmp/fw-leakage-universal.log`; switch: `/tmp/fw-leakage-switch/language-switch.json`.
- Live: `https://fixworld.app`. A post-Push origin preflight denial blocks all 15 Live routes; it is not a measured origin outage or PASS.

Script/source/DOM integrity checks do not certify every sentence's linguistic semantics or replace native-speaker review. No external language-ID/translation provider or paid service was added.
