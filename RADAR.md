# 24/7 RADAR

RADAR is a budgeted discovery and revalidation pipeline, not an autonomous publisher.

- UNKNOWN ERROR RADAR clusters unmatched, privacy-sanitized signals.
- NEW PRODUCT RADAR proposes product and version coverage.
- ERROR TREND RADAR detects meaningful changes while controlling noise and abuse.
- RECALL / SERVICE BULLETIN RADAR prioritizes official regulator/manufacturer notices.

Pipeline: scheduled fetch from allowlisted sources -> immutable snapshot/hash -> deduplicate -> classify -> risk prioritize -> reviewer queue -> verify/approve -> publish through the normal boundary. Enforce robots/license terms, rate limits, provenance, retries, backoff, source health, spend ceilings, and kill switches. Roadmap rollout begins with a small official-source allowlist and measured review capacity.

