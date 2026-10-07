# API Principles

No concrete API surface is committed yet. Future APIs must be versioned, schema-validated, least-privilege, observable, and documented from an executable specification.

Public reads cover approved search, machine/error identity, fix paths, evidence metadata, locales, and safe sharing. Authenticated writes cover community actions and feedback. Administrative ingestion, review, approval, radar, and publication endpoints are isolated from public routes and require strong authorization.

All inputs have size/type limits and canonicalization. Enforce rate limits, quotas, idempotency for retried mutations, pagination bounds, timeouts, safe error messages, SSRF-resistant outbound access, and abuse detection. Responses expose provenance and freshness but never internal prompts, secrets, private evidence, or raw user data. AI has no database credentials and cannot call approval/publication operations.

