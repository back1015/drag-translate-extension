---
name: chrome-extension-orchestrator
description: Coordinate implementation and independent validation for substantial changes to this drag-to-translate Chrome extension. Use for multi-file features, security hardening, API architecture, or Chrome Web Store release preparation.
---

# Chrome Extension Orchestrator

Use a creation-verification workflow that separates code changes from independent release judgment.

## Context

1. Read `AGENTS.md`, `SECURITY_REVIEW.md`, Git status, and relevant `_workspace/` results.
2. Classify the request as a focused change, release audit, or implementation followed by release validation.
3. Reuse prior results only after confirming that their referenced files still match the working tree.

## Roles

- `extension-implementer`: `.agents/agents/extension-implementer.md`
- `security-privacy-reviewer`: `.agents/agents/security-privacy-reviewer.md`
- `release-verifier`: `.agents/agents/release-verifier.md`

## Execution

1. For implementation, delegate the bounded local code change to `extension-implementer`. Its output is `_workspace/change_implementer_result.md`.
2. After implementation, run `security-privacy-reviewer` and `release-verifier` independently and in parallel when both scopes apply. Neither validator consumes the other's result.
3. Collect both results after they finish. The orchestrator alone reconciles them and produces the final verdict with blockers first.
4. For a partial follow-up, rerun only the affected implementation role and validators whose boundaries changed.

Do not let two agents edit the same project files concurrently. Local source changes and local tests within the user's implementation request may proceed. Publishing, Git push, server deployment, Google Cloud credential or billing changes, and other external mutations require separate explicit authorization.

## Verdict and failure handling

- `NO-GO`: a security/privacy blocker, invalid manifest or syntax, missing required asset, failing core user flow, exposed secret, or incomplete mandatory validation.
- `CONDITIONAL`: code checks pass but store listing, privacy policy, screenshots, external deployment, or user-supplied configuration remains.
- `GO`: required local code, security, functional, packaging, and disclosure checks all pass; this does not guarantee store approval.
- Retry a failed role once after incorporating the concrete failure reason.
- If the retry fails or its output file is absent, create the expected result file with failure reason, missing coverage, and impact, then return at least `CONDITIONAL` or `NO-GO` according to the missing coverage.
- Preserve conflicting findings and explain which evidence determines the final decision.
