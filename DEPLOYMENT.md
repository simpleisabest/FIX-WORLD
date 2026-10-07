# Deployment

Production deployment is prohibited at this foundation stage. A future pipeline should promote immutable artifacts through local/CI, preview, staging, and production with environment separation and least-privilege credentials.

Before production: approved ADR and threat model, passing AUTO QA, reviewed migrations and rollback, backups and restore evidence, monitoring/alerts, incident ownership, security review, content readiness, legal/license checks, and explicit human approval. Prefer canary or phased rollout, verify representative functional behavior after deployment, and retain a tested rollback. AI, radar, uploads, community writes, and publication each require independent kill switches.

