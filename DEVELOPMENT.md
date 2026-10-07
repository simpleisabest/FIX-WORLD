# Development Guide

## Current state

This repository contains documentation only. No framework, package manager, runtime, build command, or production environment is selected.

## Workflow

1. Read [AGENTS.md](AGENTS.md), [MASTER.md](MASTER.md), relevant domain documents, and current ADRs.
2. Confirm scope and make the minimum safe change; do not duplicate capabilities.
3. Verify external technology against official current documentation before proposing it.
4. Record architectural choices in [DECISIONS.md](DECISIONS.md) and keep affected documents synchronized.
5. Add proportionate tests and run the future repository-defined checks.
6. Report changes, executed checks, skipped checks, risks, commit state, and deployment status.

Do not create a worktree for onboarding; use the existing checkout unless explicitly requested. Never commit secrets. Production is forbidden until AUTO QA passes and a human approves deployment.

