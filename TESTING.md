# Testing Strategy

Use layered, risk-based tests: unit tests for normalization/scoring/safety rules; contract tests for APIs and schemas; integration tests for publication, indexing, cache invalidation, auth, and audit; end-to-end tests for anonymous diagnosis and authenticated community flows; and accessibility, localization, performance, security, backup-restore, and failure-mode tests.

Evidence fixtures must include source revisions and expected hashes. AI evaluations use versioned datasets for groundedness, citation validity, injection resistance, calibration, unsafe advice, multilingual equivalence, and abstention. Tests never substitute model output for deterministic assertions on critical policy.

Frontend checks are `npm run lint`, `npm run typecheck`, `npm run build`, and—against a running production build—`npm run qa:browser`. Browser QA covers all 15 active locales at mobile, tablet, and desktop viewports, WCAG 2.2 AA axe rules, overflow, metadata, labels, duplicate IDs, forbidden auth labels, and keyboard menu operation. Lighthouse supplies measured performance and a second accessibility audit. CI must report executed test counts and distinguish pass, fail, skip, expected failure, and not run.

Browser QA additionally covers 320px screens, 900px tablet layout, search validation, local category selection and focus, input privacy, quick-input disclosures, valid section anchors, browser runtime errors, locale switch targets, root redirect, and unavailable-locale 404 behavior. Screenshots are written to `/tmp/fix-world-*.png`. These checks validate the frontend preview and do not prove a diagnosis service exists. Official graphical branding remains pending receipt of assets.

The current browser gate uses 45 locale/viewport scenarios plus 15 real selector navigations and reciprocal Sitemap checks. Dictionary completeness is checked recursively before any browser test runs. Run `node scripts/favicon-qa.mjs` with `QA_BASE_URL` to check brand/icon metadata and assets across all 15 locales in light/dark themes. Safety-critical future content translation review is separate from UI regression.
