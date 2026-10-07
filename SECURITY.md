# Security Architecture

## Mandatory controls

- **ZERO TRUST INPUT™:** validate, canonicalize, size-limit, and authorize every input and transition.
- **Prompt Injection Firewall™:** isolate instructions from content, restrict tools, verify provenance, schema-check output, and require policy approval.
- **AI Write Isolation:** models have no direct production DB or publication capability.
- **Source Integrity Hash:** hash immutable snapshots and revalidate before use.
- **Immutable Audit Log:** append-only, access-controlled events for ingestion, review, approval, publication, and administration.
- **File Upload Security:** allowlisted types, signature checks, size/decompression limits, malware scanning, sandboxed parsing, random names, isolated storage, and no execution.
- **EXIF/PII removal:** strip metadata and detect/redact personal data before storage or inference.
- **API rate limits/quotas:** per route, identity/risk tier, and cost budget.
- **Denial-of-Wallet defense:** budgets, concurrency limits, caching, circuit breakers, and AI kill switch.
- **Supply-chain security:** pinned dependencies, verified registries/signatures/checksums, SBOM, scanning, review, and rapid patching.
- **Secret management:** managed vault/injection, least privilege, rotation, no repository/log/prompt exposure.
- **SSRF defense:** deny-by-default egress, destination allowlists, DNS/IP revalidation, redirect limits, and metadata/private-network blocking.
- **Kill switch:** independently disable AI, ingestion, uploads, community writes, radar, or publication.
- **Backup/disaster recovery:** encrypted, access-tested backups with defined RPO/RTO and regular restore drills.

Threat modeling covers account takeover, malicious uploads, injection, poisoned sources, unsafe fixes, impersonation, scraping/abuse, privacy leakage, cache poisoning, and compromised maintainers. Production requires independent authorization, secure defaults, incident ownership, and completed security gates.

## Universal Language Layer™ — 2026-10-08

Language tags are length-limited and canonicalized; UI is React text, never raw HTML. Curated canonical source copy alone reaches the capability checker, never troubleshooting text/logs/secrets. Source hashes, target/version, identifiers and evidence/safety status are validated before serving/caching. GREEN UI requires quality verification; YELLOW retains source/evidence; ORANGE/RED additionally require approved safety review and OFFICIAL/VERIFIED status. Authoritative risk and reviewer metadata must come from a trusted source boundary, not browser flags. Current in-memory rate/budget/dedup/pending bounds, automation-check port and disabled-by-default kill switch are reference controls, not distributed bot defenses. Server authorization, durable atomic budget/rate reservations and bot/abuse controls are mandatory before paid integration. No credential or external provider is connected.
