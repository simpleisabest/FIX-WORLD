# Architecture Decision Log

## Accepted foundation decisions

- **D-001:** Static/SSR and edge-cache first; AI last.
- **D-002:** `Source -> Evidence -> Verify -> Approve -> DB`; AI has no direct write path.
- **D-003:** Anonymous search/diagnosis/resolution; passwordless email only for community writing/comments.
- **D-004:** Thirteen default languages share canonical facts and synchronized quality gates.
- **D-005:** Data-driven extensible taxonomy; no empty indexable category pages.
- **D-006:** Start with a modular monolith unless evidence justifies distribution.
- **D-007:** AUTO QA and explicit human approval gate production.
- **D-008:** The frontend MVP uses Next.js 16.4.0 App Router, React 19.3.0, TypeScript 5.9.3, and plain CSS. This provides static/SSR output, typed locale routes, accessibility-friendly server HTML, and direct Vercel compatibility without a component framework or backend dependency.
- **D-009:** Biome 2.5.15 provides frontend linting. The current ESLint 9 release is unsupported and ESLint 10 conflicts with peer ranges in Next.js 16.4.0's lint plugin chain; Biome avoids committing either an unsupported release or an invalid peer graph.

## Open ADRs

Persistence/search, production hosting/edge, authentication provider, job execution, analytics, exact locale-region policy beyond the implemented `/en` and `/ko` routes, content licensing, and initial category. Each ADR must state context, options, evidence, security/privacy/cost impact, decision, consequences, and rollback.
