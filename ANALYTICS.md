# Analytics

Measure product usefulness with minimal data: search success, context confirmation, diagnostic completion, safe resolution, unresolved rate, return-to-resolution, evidence coverage, citation validity, latency, cache/known-error hit, AI invocation, and cost per successful resolution.

Use consent where required, short retention, coarse geography, pseudonymous session identifiers, and aggregation thresholds. Never capture raw logs, uploaded artifacts, secrets, free-text PII, or medical/vehicle identifiers by default. Separate product analytics from security logs and community identity. Document every event, purpose, fields, retention, owner, and deletion path before collection.

## Universal Language Layer™ — 2026-10-08

Language event schema extends existing measurement with core/requested/on-demand tags, switch/request/cache/failure/solved/return types. The default port is a no-op: no network, analytics identifiers, raw search text, precise location, IP-country inference or usage statistics are collected. Manual language preference stores one tag locally. Any future collection requires documented purpose, consent/retention, coarse aggregation and approved transport.

## Revisit pixel — 2026-12-05

`lib/pixel` adds the family-wide first-party pixel: `page_view` (load and client route change),
`cta_click`, `lead` (form submit) and `revisit` (second visit from the same browser, derived server
side). It is the only measurement transport this site runs, and it is first-party only:
`POST /api/pixel/event` on the same origin.

- No PII: the client sends an event name, a query-free path, an opaque `pxv_…` visitor id kept in
  `localStorage`, and a fixed metadata allowlist (`surface`, `position`, `locale`, `source`,
  `medium`, `variant`, `step`, `tool`, `kind`). Names, phone numbers, email addresses, IPs and
  addresses are not accepted, stored or logged.
- Consent: analytics on by default (anonymous counting), advertising and marketing off.
  Meta Pixel starts with `fbq('consent','revoke')` and GA4 with Consent Mode `denied`, and both
  slots load only when their public id is configured. `window.__pixel.setConsent({…})` is the only
  place that grants more.
- Collector: same-origin JSON only, 2 KB body cap, 1200 requests/minute per instance, in-memory
  ring buffer plus one structured log line, `messagingEligible` always `false`.
- With no id and no consent, nothing loads and no error is raised; `GET /api/pixel/event` reports
  the policy and the configured slots.

