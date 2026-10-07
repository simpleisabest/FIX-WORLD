# 15-language AUTO QA result

Final: **BLOCKED**. Local software QA: **PASS**. Live target: https://fixworld.app.

| Locale | Route | Translation | Visual | Mobile | Overflow | Typography | Function | SEO | Accessibility | RTL/LTR | Live |
|---|---|---|---|---|---|---|---|---|---|---|---|
| en | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | BLOCKED |
| ko | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | BLOCKED |
| ja | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | BLOCKED |
| es | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | BLOCKED |
| pt | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | BLOCKED |
| de | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | BLOCKED |
| fr | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | BLOCKED |
| zh-CN | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | BLOCKED |
| zh-TW | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | BLOCKED |
| hi | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | BLOCKED |
| id | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | BLOCKED |
| it | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | BLOCKED |
| vi | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | BLOCKED |
| ar | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | BLOCKED |
| ru | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | BLOCKED |

RTL/LTR means Arabic RTL is tested for ar; other locales pass LTR regression. No breadcrumb is present in this homepage, so no breadcrumb UI was introduced.

- 45 production-mode screens: 390px mobile, 768px tablet, 1440px desktop. All initial CLS values: 0.
- 225 actual source/target selector transitions with reload retention; 30 Header/Footer logo/root navigations across all 15 locale origins.
- 92 strings per locale, 1,380 total; recursive parity, zero missing keys/empty strings/accidental English fallback/key leakage/corrupt encoding. Shared native loanwords and brand labels are explicitly documented, not translated unnecessarily. Linguistic certification by 15 native speakers was not performed.
- Actual localized search input, all Quick Inputs/Categories, navigation anchors, contact mailto/name, keyboard menus/disclosures/selectors, and truthful frontend-only states.
- axe WCAG 2.2 AA, visible button 44px targets, logo alt/accessibility, form labels, contrast, runtime/console/asset checks.
- 15 reciprocal metadata/Sitemap URLs plus x-default; canonical, lang, dir, localized title/description/OG, preserved noindex/nofollow preview policy.
- System font cmap coverage and actual platform-font records; manual review of all 15 mobile Hero/Footer screenshots and Arabic/Russian desktop, Arabic tablet. Normal-motion English/Arabic mobile smoke also passes.
- Client JS: 612207 bytes raw / 190147 bytes gzip; no dictionaries embedded in JS, only selected locale payload, no external font download. This is a byte/payload check, not a hosted Lighthouse timing claim.
- AdSlot foundation is disabled; no ad request, iframe or visible placeholder; reserved placement follows main content, outside Search/CTA. No ad provider or enablement added.
- favicon/Apple/Manifest/light-dark HTTP asset and official logo/source regression passes all 15 locales.

## Findings and fixes

1. All 15 translation dictionaries were included in client JS: fixed via server-selected dictionary props.
2. No AdSlot/adsEnabled foundation existed: added minimal disabled configuration/slot outside main Search content; returns null, preserving layout.
3. Arabic empty Search placeholder aligned left: fixed Arabic-only placeholder alignment; technical identifiers retain dir=auto.

Product findings: 3; corrected: 3; remaining local FAIL: 0. Test-harness navigation/scroll races were separately corrected; no accessibility rule disabled.

## Live gate

**BLOCKED — LIVE QA REQUIRED**

page.goto: net::ERR_TUNNEL_CONNECTION_FAILED at https://fixworld.app/
Call log:
[2m  - navigating to "https://fixworld.app/", waiting until "networkidle"[22m


Managed proxy denied fixworld.app (CONNECT 403 / ERR_TUNNEL_CONNECTION_FAILED). This is not a site HTTP failure measurement. No remote locale, rendering or deployment result is claimed. Remaining blocker: permitted read-only access to the confirmed deployment URL; rerun live checks after Push and confirm deployed revision. No production-readiness claim, domain change, indexing change, or manual production deployment.

## Reproduction

Use npm run qa:auto with QA_LIVE_URL; independent scripts support CI/CD and QA_BASE_URL. Browser evidence directory: /tmp/fix-world-auto-qa. Screenshots/font records/results JSON are generated artifacts, not committed brand assets.
