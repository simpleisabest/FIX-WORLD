# FIX WORLD Agent Rules

These rules apply to the entire repository.

1. Inspect the complete repository and relevant documentation before work.
2. Do not silently change established decisions. Preserve an existing stack and structure first.
3. Before introducing technology, prove the existing approach cannot meet the need.
4. Make the minimum safe change. Do not duplicate an Engine, Agent, Skill, Tool, or API.
5. Verify real versions and official documentation before using an external library, API, or SDK. Never use deprecated or speculative APIs.
6. AI must never write directly to the production database. Enforce `Source -> Evidence -> Verify -> Approve -> DB`.
7. Treat every input as untrusted. Defend against prompt injection and pass high-impact actions through a Safety Gate.
8. Minimize collection and retention of personal data.
9. Review cost before adding any feature that can increase variable spend.
10. Synchronize global features across the 13 default languages and consider SEO, AEO, and GEO together.
11. A failed AUTO QA gate blocks deployment. Production deployment always requires explicit human approval.
12. Update affected Markdown documents with every behavioral or architectural change.
13. At completion, report changed files, tests, unresolved risks, commit state, and push state.

Repository onboarding must use the existing checkout. Do not create a Git worktree unless the user explicitly requests one.

