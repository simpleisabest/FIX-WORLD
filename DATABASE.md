# Data Architecture

## Core entities

`Category`, `ProductFamily`, `Machine`, `MachineVersion`, `Error`, `ErrorFingerprint`, `ErrorVariant`, `Cause`, `FixPath`, `FixStep`, `SafetyRule`, `Source`, `EvidenceSnapshot`, `Review`, `Publication`, `Outcome`, `UnsolvedCase`, `CommunityPost`, `AuditEvent`, and `RadarFinding`.

Relationships are explicit and versioned; machine/error/fix links are many-to-many where reality requires it. Locale content references a language-neutral canonical record. Published revisions are immutable; correction creates a new revision and invalidates affected indexes/caches.

## Write path

Only authenticated application services with least privilege may mutate data. The mandatory pipeline is `Source -> Evidence -> Verify -> Approve -> DB`. AI output is an untrusted proposal stored outside the publication write boundary. Human approval and policy checks issue the publication command. All transitions produce append-only audit events.

## Privacy and retention

Separate account/contact data from troubleshooting content. Strip or tokenize identifiers, define retention per data class, support deletion obligations, and prohibit raw secrets, unnecessary telemetry, EXIF, or uploaded PII. Analytics uses minimized, aggregated identifiers.

