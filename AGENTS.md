# Working on this pilot

- Implement only the ticket the user explicitly assigns in the current conversation. A list of open tickets is a backlog. If the user asks for planning or review, keep the work at that level.
- Read the ticket before editing. Use its scope and acceptance checks as the boundary for the change.
- Use the existing structure. Propose scope changes before adding dependencies, tooling, refactors or features outside the ticket.
- Run the ticket's acceptance checks, inspect the diff for unrelated changes, and report the outcome and any unverified checks.
- Stop after the assigned ticket. Leave it for the user to review. Commit only when requested.

## GOV.UK form and component work

- For a request to plan, implement or review a new or changed form field, question page, validation error or GOV.UK component, read and follow [.agents/skills/govuk-component-workflow/SKILL.md](.agents/skills/govuk-component-workflow/SKILL.md) before proposing or editing the component.

## Feature delivery

- Start from current GitHub main on a dedicated branch. Preserve unrelated edits and use a separate checkout when necessary.
- Read the assigned ticket. Map each acceptance example to a test or manual check and resolve material ambiguities before coding. Use the component workflow above for form changes.
- Add coverage for the change, including existing records where relevant. Run `npm run validate`, inspect the diff and record gaps. Follow [the review guide](docs/feature-review.md) for isolated inspection and evidence.
- When authorised to publish, open one PR with the ticket, guidance, decisions and acceptance evidence. Check the latest run and address failures in scope. Leave merging to the reviewer unless explicitly requested.
