# Testing Strategy

Use layered, risk-based tests: unit tests for normalization/scoring/safety rules; contract tests for APIs and schemas; integration tests for publication, indexing, cache invalidation, auth, and audit; end-to-end tests for anonymous diagnosis and authenticated community flows; and accessibility, localization, performance, security, backup-restore, and failure-mode tests.

Evidence fixtures must include source revisions and expected hashes. AI evaluations use versioned datasets for groundedness, citation validity, injection resistance, calibration, unsafe advice, multilingual equivalence, and abstention. Tests never substitute model output for deterministic assertions on critical policy.

Required commands will be defined after stack selection. CI must report executed test counts and distinguish pass, fail, skip, expected failure, and not run.

