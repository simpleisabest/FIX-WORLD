# Risk Register

| Risk | Initial mitigation |
|---|---|
| Unsafe or inapplicable fixes | Machine/version scope, Safety Gate, human review, escalation |
| Incorrect or stale evidence | Snapshots, integrity hashes, freshness rules, withdrawal |
| Prompt/source poisoning | Zero trust, injection firewall, allowlists, isolation, audit |
| Privacy leakage in uploads/logs | Minimization, EXIF/PII removal, isolated parsing, retention |
| Empty/duplicate SEO expansion | Evidence and uniqueness gates; no auto-created pages |
| Translation changes safety meaning | canonical facts, specialist review, locale QA |
| Denial of wallet / AI overuse | known-data first, cache, budgets, quotas, circuit breaker |
| Supply-chain compromise | pinning, verification, SBOM, scans, least privilege |
| Community misinformation/abuse | auth for writing, moderation, reputation and rate limits |
| Taxonomy complexity | versioned flexible relations and narrow initial category |
| Licensing violations | source/license registry and legal review |
| Premature architecture | ADRs, modular monolith, measured extraction |

Owners, likelihood, impact, residual risk, and review dates must be assigned during Phase 0 before implementation begins.

