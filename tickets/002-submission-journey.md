# 002 · Build a generic submission journey

**Status** Ready for review  
**Owner** Codex

## Scope

Collect a name, postal address and email for a fictional local demo. Let users review and change answers before submitting, see confirmation afterwards and open a list of submissions with UTC timestamps. Use a local SQLite file and fictional data.

## Acceptance checks

- Each question validates on the server and retains the entered value on error.
- Review shows all answers and supports editing.
- Confirmation follows a successful save, and repeating the submit request creates one record.
- The list excludes drafts and shows saved submissions newest first with timestamps.
- Saved submissions remain available after restarting the application.
