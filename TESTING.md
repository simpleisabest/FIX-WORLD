# Testing Strategy

Use layered, risk-based tests: unit tests for normalization/scoring/safety rules; contract tests for APIs and schemas; integration tests for publication, indexing, cache invalidation, auth, and audit; end-to-end tests for anonymous diagnosis and authenticated community flows; and accessibility, localization, performance, security, backup-restore, and failure-mode tests.

Evidence fixtures must include source revisions and expected hashes. AI evaluations use versioned datasets for groundedness, citation validity, injection resistance, calibration, unsafe advice, multilingual equivalence, and abstention. Tests never substitute model output for deterministic assertions on critical policy.

Frontend checks are `npm run lint`, `npm run typecheck`, `npm run build`, and—against a running production build—`npm run qa:browser`. Browser QA covers all 15 active locales at mobile, tablet, and desktop viewports, WCAG 2.2 AA axe rules, overflow, metadata, labels, duplicate IDs, forbidden auth labels, and keyboard menu operation. Lighthouse supplies measured performance and a second accessibility audit. CI must report executed test counts and distinguish pass, fail, skip, expected failure, and not run.

Browser QA additionally covers 320px screens, 900px tablet layout, search validation, local category selection and focus, input privacy, quick-input disclosures, valid section anchors, browser runtime errors, locale switch targets, root redirect, and unavailable-locale 404 behavior. Screenshots are written to `/tmp/fix-world-*.png`. These checks validate the frontend preview and do not prove a diagnosis service exists. Official graphical branding remains pending receipt of assets.

The current browser gate uses 45 locale/viewport scenarios plus 15 real selector navigations and reciprocal Sitemap checks. Dictionary completeness is checked recursively before any browser test runs. Run `node scripts/favicon-qa.mjs` with `QA_BASE_URL` to check brand/icon metadata and assets across all 15 locales in light/dark themes. Safety-critical future content translation review is separate from UI regression.

## 15-language AUTO QA and live gate

`npm run qa:auto` runs lint → typecheck → build → translation sanity → browser → favicon → performance, starting a local production server if QA_BASE_URL is absent. It exits 0 only after live QA also passes; code 1 means FAIL and code 2 means BLOCKED/live required. Individual scripts are reusable in CI/CD. Use `QA_LIVE_URL=https://fixworld.app npm run qa:live` against the confirmed deployment without altering domain configuration. Browser artifacts are written to QA_ARTIFACT_DIR (default `/tmp/fix-world-auto-qa`): 45 full-page screenshots, platform-font records, results.json. Browser tests use the supported reduced-motion preference for deterministic repeated clicks; normal-motion behavior is separately smoke-tested.

Required viewports are 390, 768, and 1440px for all 15 locales, including keyboard navigation, all Quick Inputs/Categories and navigation anchors, 225 actual locale transitions with reload, search input in every writing system, 44px buttons, WCAG 2.2 AA, component clipping, Arabic RTL, metadata and reciprocal Sitemap, preserved brand assets and disabled advertisements. `python scripts/typography-qa.py` additionally checks installed OpenType font coverage (requires fontTools/fontconfig plus appropriate CJK/Devanagari/Arabic fonts); font coverage alone does not certify joining or native translation quality.

Live URL access failure is BLOCKED, never PASS. No production-readiness statement is allowed while Live is blocked. Deployment smoke tests reuse the full suite with the managed proxy policy; do not bypass network restrictions.

`npm run qa:language-switch` is the independent 225-pair selector/retained-locale/logo navigation regression, included by `qa:auto` and `qa:live`. `npm run qa:motion` exercises English/Arabic mobile in the normal smooth-scroll mode in addition to deterministic reduced-motion interaction coverage.

`npm run qa:logo` performs 30 actual Header/Footer logo clicks across the 15 locale origins, awaiting completed / → /en frame navigation. `npm run qa:report` generates the per-locale matrix after successful individual gates; use QA_LIVE_RESULT when selecting a separately stored live result.

`npm run qa:customer-copy` is also the permanent rendered-language gate. I18N passes only when dictionary parity reports zero missing keys and five rendered states per Core locale report zero Korean leakage outside Korean, zero unexpected English fallback, and zero values copied from another locale. It scans visible text, metadata, ARIA labels, placeholders, empty/error states, Quick Input feedback, Footer disclosures, and Universal Language unavailable UI. Native language names use narrowly verified control/name/code exceptions; whole selector containers are not excluded.

## Universal layer regression

`qa:universal-domain` compiles the existing TypeScript modules into an isolated temporary directory and uses local stub adapters only to validate source hash/cache invalidation, TTL/dedup, immutable identifiers, safety/evidence, default no-provider state, rate/budget/kill/automation checks and proposal-only RADAR. `qa:universal` renders the More Languages dialog for each Core locale at 390/768/1440px and checks suggestions, native-name search, unsupported status, stored preference, RTL names, invalid tags, keyboard/modal accessibility, no transport, and no extra routes/Sitemap URLs. Both are included in qa:auto; browser Universal regression is also included in qa:live. Font coverage may include QA_FONT_CATALOGUE generated by domain QA. No on-demand locale is active; each future activation requires separate local and Live acceptance.

## Full DOM language-leakage gate

`qa:language-leakage` covers 45 viewports and 990 snapshots, including prior-source notices before switching and reload. `qa:customer-copy` shares its collector/rules while retaining the source-value comparison gate. Static dictionary/source checks run as prebuild; the 225-pair suite checks full rendered UI after transition/reload. A bounded readiness check waits for actual App Router metadata rather than omitting it. New unregistered pages fail the source coverage gate. main/PR GitHub CI runs these checks; local success does not establish hosted deployment or Live acceptance.

The same gate requires the document browser-translation guard and writes one full-page PNG for each Core locale at 390, 768 and 1440px beside its exact DOM/Golden Copy evidence. Mutation controls prove that removing either `translate=no` or Google `notranslate` fails the gate.
