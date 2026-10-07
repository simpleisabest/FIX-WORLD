# Architecture Decision Log

## Accepted foundation decisions

- **D-001:** Static/SSR and edge-cache first; AI last.
- **D-002:** `Source -> Evidence -> Verify -> Approve -> DB`; AI has no direct write path.
- **D-003:** Anonymous search/diagnosis/resolution; passwordless email only for community writing/comments.
- **D-004:** Thirteen default languages share canonical facts and synchronized quality gates.
- **D-005:** Data-driven extensible taxonomy; no empty indexable category pages.
- **D-006:** Start with a modular monolith unless evidence justifies distribution.
- **D-007:** AUTO QA and explicit human approval gate production.

## Open ADRs

Web/runtime framework, persistence/search, hosting/edge, authentication provider, job execution, analytics, exact locale-region policy, content licensing, and initial category. Each ADR must state context, options, evidence, security/privacy/cost impact, decision, consequences, and rollback.

