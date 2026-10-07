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
- Thirteen default languages; SEO, AEO, and GEO considered together.
- Production is blocked until AUTO QA passes and a human approves it.

## Documentation

- Product: [PRD.md](PRD.md), [FEATURES.md](FEATURES.md), [USER-FLOW.md](USER-FLOW.md)
- System: [ARCHITECTURE.md](ARCHITECTURE.md), [DATABASE.md](DATABASE.md), [API.md](API.md), [AI.md](AI.md)
- Experience and growth: [UI-UX.md](UI-UX.md), [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md), [I18N.md](I18N.md), [SEO.md](SEO.md), [AEO-GEO.md](AEO-GEO.md)
- Trust and operations: [SECURITY.md](SECURITY.md), [TESTING.md](TESTING.md), [QA.md](QA.md), [DEPLOYMENT.md](DEPLOYMENT.md), [MONITORING.md](MONITORING.md)
- Planning and governance: [ROADMAP.md](ROADMAP.md), [DECISIONS.md](DECISIONS.md), [RISKS.md](RISKS.md), [TODO.md](TODO.md), [DEVELOPMENT.md](DEVELOPMENT.md)

## Next step

Phase 0 defines measurable acceptance criteria and selects a stack through an ADR. Phase 1 may then build a narrow, evidence-backed vertical slice. No framework has been selected and no feature implementation has begun.

> **Status:** repository foundation only. Production deployment is prohibited.

