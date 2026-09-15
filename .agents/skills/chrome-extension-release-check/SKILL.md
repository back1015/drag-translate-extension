---
name: chrome-extension-release-check
description: Audit this Chrome extension for release readiness without modifying it. Use for Chrome Web Store, security, privacy, permission, packaging, or final verification requests.
---

# Chrome Extension Release Check

Produce an evidence-based go/no-go result. Do not fix findings unless the user separately asks for changes.

## Inputs

- Current working tree and `manifest.json`
- `SECURITY_REVIEW.md`
- `_workspace/change_implementer_result.md` when present
- Current official Chrome Web Store and Google Cloud documentation when policy or API behavior may have changed

## Checks

1. Parse the manifest and run `node --check` on every JavaScript file.
2. Inspect for embedded secrets, unsafe dynamic execution, remote code, overly broad permissions, and untrusted message/data flows.
3. Compare selected-text collection, Google transmission, storage, consent, and retention behavior with store disclosures.
4. Check synthetic-event abuse, throttling, quota/cost controls, failure handling, race conditions, and content-script lifecycle behavior.
5. Verify icon files, manifest-root packaging, stale documentation, and exclusion of development-only or secret files.
6. Distinguish code blockers, store-listing requirements, and optional hardening.

## Output

Write `_workspace/release_verifier_result.md` containing:

- verdict: `GO`, `CONDITIONAL`, or `NO-GO`
- findings ordered by severity with exact `file:line` evidence
- commands/tests run and their results
- required follow-up and remaining uncertainty

Do not claim store approval is guaranteed. If a check cannot run, state the missing coverage and its impact.
