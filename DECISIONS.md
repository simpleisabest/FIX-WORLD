# Architecture Decision Log

## Accepted foundation decisions

- **D-001:** Static/SSR and edge-cache first; AI last.
- **D-002:** `Source -> Evidence -> Verify -> Approve -> DB`; AI has no direct write path.
- **D-003:** Anonymous search/diagnosis/resolution; passwordless email only for community writing/comments.
- **D-004:** Originally 13 default languages sharing canonical facts and synchronized quality gates; expanded to the active 15-language policy by D-010.
- **D-005:** Data-driven extensible taxonomy; no empty indexable category pages.
- **D-006:** Start with a modular monolith unless evidence justifies distribution.
- **D-007:** AUTO QA and explicit human approval gate production.
- **D-008:** The frontend MVP uses Next.js 16.4.0 App Router, React 19.3.0, TypeScript 5.9.3, and plain CSS. This provides static/SSR output, typed locale routes, accessibility-friendly server HTML, and direct Vercel compatibility without a component framework or backend dependency.
- **D-009:** Biome 2.5.15 provides frontend linting. The current ESLint 9 release is unsupported and ESLint 10 conflicts with peer ranges in Next.js 16.4.0's lint plugin chain; Biome avoids committing either an unsupported release or an invalid peer graph.

## Open ADRs

Persistence/search, production hosting/edge, authentication provider, job execution, analytics, exact locale-region policy beyond the implemented `/en` and `/ko` routes, content licensing, and initial category. Each ADR must state context, options, evidence, security/privacy/cost impact, decision, consequences, and rollback.

## Accepted global language expansion

- **D-010 (2026-10-08, owner authorized):** Official language architecture expands from 13 to 15 with Arabic (`ar`, RTL) and Russian (`ru`). All 15 locale routes are active. Chinese route identifiers are `zh-CN`/`zh-TW`, with legacy script aliases redirecting to them. One homepage, complete locale dictionaries, and one locale metadata registry are retained. Native-name selectors show current locale and all 15 choices. The global default remains English (`/` → `/en`, x-default `/en`); noindex remains unchanged. RTL uses logical layout and bidi isolation rather than mirrored brand artwork. Rollback restores the prior registry/routes/metadata from Git; no data migration or new service is needed.

## Universal Language Layer™ — 2026-10-08

**D-011 (2026-10-08, owner authorized):** Preserve Core 15 and extend through Universal Language Layer™. Selector-only frontend expansion uses a native dialog and existing React/Next/CSS stack. Local preference does not cause redirects. Default adapters/telemetry are disconnected; memory cache/guards are reference implementations behind replaceable ports. No extra indexed pages, shared DB, paid provider, automatic promotion or production configuration change. Human-reviewed full-locale activation is separate.
