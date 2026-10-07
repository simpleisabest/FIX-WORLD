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
