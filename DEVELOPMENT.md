# Development Guide

## Current state

This repository contains the frontend MVP using Node.js 20.9+ compatible Next.js 16.4.0, React 19.3.0, TypeScript 5.9.3, and npm. It has no backend, database, authentication, AI engine, or production environment.

## Commands

- `npm ci` — install the pinned dependency graph.
- `npm run dev` — run the local development server.
- `npm run lint` — run Biome's maintained JavaScript/TypeScript/React rules.
- `npm run typecheck` — regenerate Next.js route types and run strict TypeScript checks.
- `npm run build` — produce and validate the production frontend build.
- `npm run qa:browser` — test English/Korean mobile and desktop rendering, overflow, metadata, keyboard menu behavior, and WCAG 2.2 AA rules against a running production server.

## Workflow

1. Read [AGENTS.md](AGENTS.md), [MASTER.md](MASTER.md), relevant domain documents, and current ADRs.
2. Confirm scope and make the minimum safe change; do not duplicate capabilities.
3. Verify external technology against official current documentation before proposing it.
4. Record architectural choices in [DECISIONS.md](DECISIONS.md) and keep affected documents synchronized.
5. Add proportionate tests and run the future repository-defined checks.
6. Report changes, executed checks, skipped checks, risks, commit state, and deployment status.

Do not create a worktree for onboarding; use the existing checkout unless explicitly requested. Never commit secrets. Production is forbidden until AUTO QA passes and a human approves deployment.
