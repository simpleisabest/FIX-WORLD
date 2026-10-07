# AI Architecture

## Role

AI is a last-resort assistant for extraction, clustering, translation drafts, question suggestions, and evidence-grounded synthesis when deterministic retrieval is insufficient. Known-error retrieval and cached approved content remain the default path.

## Isolation and controls

- Treat prompts, retrieved text, files, tool output, and model output as untrusted.
- Apply Prompt Injection Firewall™ rules: instruction/data separation, allowlisted tools, least privilege, content provenance, output schemas, and policy validation.
- AI Write Isolation: no production DB credentials, no direct publish action, no autonomous safety approval.
- Require citations to Evidence Snapshots, integrity-hash verification, confidence calibration, Safety Gate review, human approval, and immutable audit events.
- Redact secrets and PII before inference; apply retention and provider-review requirements before selecting a model.

Cache verified results by normalized task, source versions, locale, and model/prompt version. Deduplicate research. Monitor invocation rate, unsupported claims, citation validity, safety failures, drift, latency, and cost. A kill switch disables AI while approved knowledge remains available.

## Universal Language Layer™ — 2026-10-08

TranslationAdapter is provider independent: official repository → verified cache → ordered open-source/AI/human adapters. AI_TRANSLATED/UNVERIFIED are retained draft statuses and are not served by the verified-cache gate. The default service has no provider or transport. Provider linking requires independent security/cost/source/semantic QA review; this phase performs zero external translation calls.

Current quality checks enforce integrity/identifiers/status and fail closed; they do not certify semantic translation accuracy. Provider-reported verification flags must not replace authoritative provenance and reviewer/quality approval when integration is enabled. High-risk guidance requires trusted official source and safety approval; no draft repair content is rendered by this foundation.
