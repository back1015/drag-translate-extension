---
name: chrome-extension-change
description: Implement focused changes to this Manifest V3 drag-to-translate Chrome extension. Use for UI, selection behavior, messaging, settings, translation integration, or permission changes; use the orchestrator for broad release work.
---

# Chrome Extension Change

Implement the requested change without expanding product scope.

## Project boundaries

- Treat `manifest.json`, `content.js`, `background.js`, popup/options files, and `icons/` as the extension surface.
- Preserve Manifest V3 and bundled local code; do not add remote executable code, `eval`, or `new Function`.
- Never hardcode API keys or commit credentials. Current user-provided Google key storage is a known temporary risk recorded in `SECURITY_REVIEW.md`.
- A request to change code does not authorize publishing, pushing, billing changes, or external service configuration.

## Workflow

1. Read the affected files, `SECURITY_REVIEW.md`, and current Git status.
2. Identify the smallest implementation surface and its message/storage/permission boundaries.
3. Make the focused change while preserving unrelated user edits.
4. Validate changed JavaScript with `node --check` and parse `manifest.json` when touched.
5. Test observable invariants relevant to the change, including popup lifecycle, rapid selections, scrolling, missing credentials, and network errors as applicable.
6. Record non-trivial implementation notes in `_workspace/change_implementer_result.md` with changed files, verification, and remaining risks.

For release-wide work or changes that affect permissions, data transmission, credentials, or store policy, record the affected boundaries in the result and return that the orchestrator must schedule follow-up validation. Do not invoke the orchestrator recursively.

