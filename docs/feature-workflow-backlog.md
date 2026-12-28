# Feature workflow backlog

## Delivered through PR 6

The [feature workflow PR](https://github.com/craig-shenton/2027-Student-AI-Project/pull/6) introduced the validation runner, GitHub Actions job, review evidence, templates and isolated inspection. See the [HTML guide](index.html) for the current workflow.

## 018 · Verify repository rules

The check ran successfully on PR 6. Confirm repository settings separately and record the observed outcome before marking enforcement complete.

- [ ] Inspect the current GitHub rules and available reviewers. Require the stable validation check on main. Agree who reviews app changes and who reviews changes to workflows, test exclusions and agent instructions. For a solo project, document a workable owner review process before requiring another approver.
- [ ] Verify that a failed or missing required check blocks merging and that pushing a new revision prompts a fresh check. Use a disposable PR and document the result.

## Next improvements

### 019 · Extend coverage as features arrive

- [ ] Require each changed form page to have assertions for valid, invalid and optional answers as applicable, error focus, correction, review/edit and saved values. Register initial and error states for axe. Add a narrow mobile viewport and a keyboard-only journey. Record remaining manual checks such as wording and screen-reader behaviour.
- [ ] Prove coverage on a second question page. Show exactly which state fails when a temporary defect is introduced.

### 020 · Verify old data and upgrades

- [ ] Add a fixture for a pre-telephone SQLite database, including a submitted record and an unfinished draft. Check migration, reopening, review and display. Test duplicate submission and recovery from a failed save.
- [ ] Show that the migration runs twice without losing existing answers or duplicating records. Use an isolated database for every run.

### 021 · Make the harness reproducible for another developer

- [ ] Verify a clean installation on a second machine. Check Node, Chromium, uv and both MCP connections. Record versions and a troubleshooting path for missing browsers or an unavailable guidance server.
- [ ] Add an upgrade check for the upstream MCP package and its import workaround. Verify tool discovery and a real guidance lookup after dependency changes.

## Example review summary

Illustrative layout for ticket 016. Values should come from the current run.

| Acceptance criterion | Evidence | Result |
| --- | --- | --- |
| Invalid answer keeps its value | Chromium assertion and failure trace | Pass or fail |
| Error link focuses the input | Browser focus assertion | Pass or fail |
| Question and error states scanned | axe report with both state names | Counts and selectors |
| Styling follows the preset | Stylelint report | Files checked or no input |
| Question wording suits users | Reviewer reads the rendered page | Awaiting review |
