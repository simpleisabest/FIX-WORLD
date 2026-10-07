# Development Guide

## Current state

This repository contains the frontend MVP using Node.js 20.9+ compatible Next.js 16.4.0, React 19.3.0, TypeScript 5.9.3, and npm. It has no backend, database, authentication, AI engine, or production environment.

## Commands

- `npm ci` — install the pinned dependency graph.
- `npm run dev` — run the local development server.
- `npm run lint` — run Biome's maintained JavaScript/TypeScript/React rules.
- `npm run typecheck` — regenerate Next.js route types and run strict TypeScript checks.
- `npm run build` — produce and validate the production frontend build.
- `npm run qa:browser` — test all 15 locales at mobile, tablet, and desktop widths, overflow, metadata, keyboard menu behavior, and WCAG 2.2 AA rules against a running production server.

## Workflow

1. Read [AGENTS.md](AGENTS.md), [MASTER.md](MASTER.md), relevant domain documents, and current ADRs.
2. Confirm scope and make the minimum safe change; do not duplicate capabilities.
3. Verify external technology against official current documentation before proposing it.
4. Record architectural choices in [DECISIONS.md](DECISIONS.md) and keep affected documents synchronized.
5. Add proportionate tests and run the future repository-defined checks.
6. Report changes, executed checks, skipped checks, risks, commit state, and deployment status.

Do not create a worktree for onboarding; use the existing checkout unless explicitly requested. Never commit secrets. Production is forbidden until AUTO QA passes and a human approves deployment.

## Global regression commands

The browser suite now covers all 15 locales at 390/768/1440px, all 225 locale transition pairs, localized input and frontend states, metadata/SEO, Arabic RTL, assets and WCAG 2.2 AA. Use `npm run qa:auto` for the ordered gates, or `qa:translation`, `qa:browser`, `qa:favicon`, `qa:performance`, `qa:live` individually. Set QA_BASE_URL for an existing production server and QA_LIVE_URL for the confirmed deployed site; QA_ARTIFACT_DIR selects evidence storage. Provide browser/system fonts in CI; Playwright and axe are already pinned dependencies. The optional Python font coverage check requires fontTools/fontconfig. Live unavailable exits 2 and cannot be reported as complete QA PASS.

Universal layer tests use `npm run qa:universal-domain` and `QA_BASE_URL=<local production URL> npm run qa:universal`. Provider adapters and Language RADAR sinks remain disconnected. No additional dependencies, paid credentials, backend or database are needed for this foundation.
