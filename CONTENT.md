# Content Operations

## Lifecycle

Discover source -> capture Evidence Snapshot -> compute Source Integrity Hash -> extract facts -> normalize entities -> verify against authoritative sources -> safety/legal review -> localize -> AUTO QA -> human approve -> publish -> monitor -> revalidate or retire.

Official manufacturer, standards body, regulator, safety authority, and project documentation are preferred. Community experience may support outcomes but never replaces authoritative safety evidence. Every claim stores provenance, scope, applicable versions, reviewer, freshness policy, and confidence.

Templates cover identity, symptoms, affected versions, causes, BEFORE YOU FIX™, diagnostic path, fix steps, rollback, escalation, evidence, and change history. Substantive updates create new revisions; stale or integrity-failed content is demoted, blocked, or withdrawn.

## Record shape — 2026-12-04

Approved guides live as JSON under `content/fixes/<brand>.json`, one record per fix:

| Field | Meaning |
|---|---|
| `slug`, `topic`, `brand` | Identity and taxonomy; slug is the canonical URL segment |
| `risk`, `confidence` | Procedure risk (low/medium/high) and evidence confidence (high/medium) |
| `retrieved` | Date the cited documents were actually read |
| `sources[]` | Publisher, document title, URL, retrieval date — official manufacturer pages only |
| `en`, `ko` | Published text: title, symptom, appliesTo, before, causes, checks, steps, rollback, escalate, searchTerms |

Rules applied in this batch:

- Every step traces to the linked document; where the vendor stops ("contact service"), the
  guide stops too and says so under `escalate`.
- `before` carries the vendor's own hazard warnings (fuser heat, encoder strip, ink).
- Only English and Korean are published. The other 13 locales show the index chrome plus the
  published-language titles and an explicit notice; no machine translation is used.
- Adding a guide requires a source URL that resolves and a `retrieved` date. `radar/` items
  never become records automatically.
