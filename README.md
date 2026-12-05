# FIX WORLD™

> 고장나면 FIX WORLD. / If it breaks, FIX WORLD.

FIX WORLD is a universal troubleshooting platform for identifying failures, errors, and abnormal signals across hardware, software, and protocols, then resolving them safely with official evidence and verified real-world outcomes.

## Why

Troubleshooting knowledge is fragmented, duplicated, hard to verify, and often unsafe. FIX WORLD turns trustworthy sources and observed outcomes into reusable diagnostic paths, with transparent confidence and safety controls.

## Architecture at a glance

The intended read path is client/static/SSR first, edge-cached, and backed by a known-error knowledge base. AI is a last-resort research and synthesis layer—not the primary request path and never a direct database writer. Content enters through `Source -> Evidence -> Verify -> Approve -> DB`, then is cached and served globally.

Core concepts include ERROR PASSPORT™, ERROR FINGERPRINT™, ERROR DNA™, ERROR GRAPH™, MACHINE PASSPORT™, FIX PATH™, FIX SCORE™, BEFORE YOU FIX™, SMART QUESTION ENGINE™, Information Gain Diagnosis, FIX COMMUNITY™, AUTO QA™, and 24/7 RADAR. See [MASTER.md](MASTER.md).

## Development principles

- Simple in front, powerful behind; minimum change and no duplicate systems.
- Client-side, static/SSR, and edge-cache first; AI last.
- Official sources, evidence, safety, privacy, and human approval first.
- Fifteen default languages; SEO, AEO, and GEO considered together.
- Production is blocked until AUTO QA passes and a human approves it.

## Documentation

- Product: [PRD.md](PRD.md), [FEATURES.md](FEATURES.md), [USER-FLOW.md](USER-FLOW.md)
- System: [ARCHITECTURE.md](ARCHITECTURE.md), [DATABASE.md](DATABASE.md), [API.md](API.md), [AI.md](AI.md)
- Experience and growth: [UI-UX.md](UI-UX.md), [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md), [I18N.md](I18N.md), [SEO.md](SEO.md), [AEO-GEO.md](AEO-GEO.md)
- Trust and operations: [SECURITY.md](SECURITY.md), [TESTING.md](TESTING.md), [QA.md](QA.md), [DEPLOYMENT.md](DEPLOYMENT.md), [MONITORING.md](MONITORING.md)
- Planning and governance: [ROADMAP.md](ROADMAP.md), [DECISIONS.md](DECISIONS.md), [RISKS.md](RISKS.md), [TODO.md](TODO.md), [DEVELOPMENT.md](DEVELOPMENT.md)

## First knowledge slice (2026-12-04)

`/[locale]/fixes` and `/[locale]/fixes/[slug]` publish 17 printer and scanner guides built from
official HP, Canon, Brother and Epson support documents, in English and Korean. Each record
carries scope, risk, confidence, retrieval date and source links; safety checks come before any
step. The homepage search matches these guides locally without sending input anywhere.

`radar/` is a discovery-only pipeline (allowlist, robots check, sitemap hash, dedupe, reviewer
queue, killswitch, budget) that never writes content and never deploys. `data/radar/` is its
public sibling: `scripts/radar-collect.mjs` reads official status, release and security feeds
(robots-checked allowlist, headline-level metadata only, no paid API) and publishes
`/[locale]/radar` in all 15 languages twice a day. `MONETIZATION.md` shows
the AdSense wiring: the publisher meta tag and loader are on every page, while ad units stay off
until an operator sets the environment values.

## Frontend MVP

The existing Next.js App Router, React, TypeScript, and plain CSS stack serves all 15 active locale routes from shared components, dictionaries, and metadata, including Arabic RTL and Russian. The mobile-first homepage includes the requested search, quick inputs, trust, trend empty state, categories, safety checks, steps, outcome empty state, and footer. Search and input controls explain preview availability without sending or storing troubleshooting data. No backend, database, AI engine, authentication, or fabricated statistics are implemented.

Run `npm ci`, `npm run lint`, `npm run typecheck`, `npm run build`, then `npm run start` and `npm run qa:browser` in another terminal. In restricted environments use `npm ci --cache /tmp/fix-world-npm-cache`.

The official horizontal logo is preserved at `fix-world-logo.png`; its proportionally optimized WebP derivative is served from `public/brand/fix-world-logo-web.webp` in Header and Footer. The official favicon source is preserved in `public/brand/`; sized browser, Apple, and Web Manifest icons are connected through Next.js metadata. Preview deployment requires Vercel access. Production deployment and connecting `fixworld.app` remain prohibited.
