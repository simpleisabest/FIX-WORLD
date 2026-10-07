# Deployment

Production deployment is prohibited at this foundation stage. A future pipeline should promote immutable artifacts through local/CI, preview, staging, and production with environment separation and least-privilege credentials.

Before production: approved ADR and threat model, passing AUTO QA, reviewed migrations and rollback, backups and restore evidence, monitoring/alerts, incident ownership, security review, content readiness, legal/license checks, and explicit human approval. Prefer canary or phased rollout, verify representative functional behavior after deployment, and retain a tested rollback. AI, radar, uploads, community writes, and publication each require independent kill switches.

## Frontend preview

The owner authorized frontend commits and `origin/main` pushes after passing frontend software checks, and Vercel Preview deployment if access is available. Use a Preview target only; never use `--prod` or attach `fixworld.app`. Preview pages remain `noindex, nofollow`. At the current execution environment, there is no linked Vercel project, CLI session, or configured Vercel token; `api.vercel.com` returns a proxy 403. Preview deployment and remote Live Test are blocked until project access and network permission are supplied. Local production-mode browser QA remains available.
