# FIX WORLD Master Specification

## Mission and non-negotiables

FIX WORLD identifies failures across devices, software, infrastructure, vehicles, machinery, and protocols, then offers the safest evidence-backed next action. Search, diagnosis, and resolution require no account; only FIX COMMUNITY writing and comments require email passwordless authentication.

The system is static/SSR and edge-cache first, known-data first, and AI last. AI cannot write to the database. Publication follows `Source -> Evidence -> Verify -> Approve -> DB` with auditability, confidence, and safety gates.

## Core domain system

| System | Purpose |
|---|---|
| ERROR PASSPORT™ | Canonical, versioned identity and lifecycle of an error |
| ERROR FINGERPRINT™ | Normalized observable signature used for matching |
| ERROR DNA™ | Structured attributes, causes, conditions, and variants |
| ERROR GRAPH™ | Relationships among errors, products, causes, fixes, and evidence |
| MACHINE PASSPORT™ | Normalized product/model/firmware/software context |
| FIX PATH™ | Ordered diagnostic and remediation path with branches |
| FIX SCORE™ | Evidence-, outcome-, recency-, and risk-aware fix quality score |
| BEFORE YOU FIX™ | Preconditions, backup, warranty, hazard, and rollback guidance |
| SMART QUESTION ENGINE™ | Chooses the next safe clarifying question |
| Information Gain Diagnosis | Reduces uncertainty with the fewest useful questions |
| UNSOLVED LOOP™ | Preserves unresolved cases and returns users when evidence improves |
| UNKNOWN ERROR RADAR | Detects unmatched error clusters |
| NEW PRODUCT RADAR | Identifies new products requiring coverage |
| ERROR TREND RADAR | Detects changing error frequency and patterns |
| RECALL / SERVICE BULLETIN RADAR | Tracks official safety and service notices |
| PROTOCOL ERRORS™ | Models standards and protocol-level failures |
| ERROR LOG ANALYZER™ | Extracts signals from sanitized logs |
| Multi-Modal Error Input | Accepts text, image, audio, and documents safely |
| TELEMETRY INPUT™ | Accepts explicitly authorized, minimized telemetry |
| Evidence Snapshot | Immutable capture of cited evidence at review time |
| Source Integrity Hash | Detects evidence changes or substitution |
| Confidence Score | Communicates calibrated evidence strength, not certainty |
| Safety Gate | Blocks or escalates hazardous guidance |
| FIX COMMUNITY™ | Moderated field reports and discussion |
| FIX SHARE™ | Privacy-safe links, cards, and QR sharing |
| AUTO QA™ | Automated quality gates for data, content, and releases |
| 24/7 RADAR | Scheduled discovery and revalidation pipeline |

## Category architecture

The taxonomy is hierarchical, versioned, and many-to-many: `domain -> category -> product family -> product/model -> subsystem -> symptom/error`. Content is published only when it meets evidence thresholds; taxonomy nodes never imply empty indexable pages.

Long-term domains: Home Appliances; Computer & IT; Mobile; Software; Programming / Development; Network / Server / Cloud; Protocol Errors; Printer / Office; Game; Automotive; Motorcycle; EV; Agriculture; Construction Equipment; Industrial Machinery; Factory Automation; Energy / ESS / Solar; Smart Home / IoT; Robotics / Drone; Telecom; Security Equipment; Commercial Equipment; Building / HVAC / Elevator; Marine; Rail; Aviation; Medical Equipment; Laboratory Equipment; Tools; Other / Unknown.

## Global and economic targets

Core locales (15): English, Korean, Japanese, Spanish, Portuguese, German, French, Simplified Chinese, Traditional Chinese, Hindi, Indonesian, Italian, Vietnamese, Arabic, and Russian.

Cost loop: `CREATE ONCE -> VERIFY ONCE -> CACHE -> SERVE MILLIONS -> LEARN -> UPDATE ONLY WHEN NEEDED`.

Maturity targets: static delivery above 90%, cache hit above 95%, known-error DB hit above 95%, AI invocation below 0.1%, and duplicate AI research approximately zero.

## Governance

This document is the product-level source of truth. PRD scopes releases; architecture documents implementation constraints; ADRs record irreversible choices. Conflicts require explicit human resolution and documentation updates.

## Universal Language Layer™ — 2026-10-08

Official global architecture is **15 CORE LANGUAGES + UNIVERSAL LANGUAGE LAYER™**. Core dictionaries/routes/QA remain full localization. Additional language requests are accepted through a searchable picker and canonical BCP 47 tags; no extra locale is activated in this phase. Manual choice wins; no automatic redirect, paid provider, backend, DB or AI service is introduced.
