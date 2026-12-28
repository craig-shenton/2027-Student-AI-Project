# 001 · Serve an introduction page

**Status** Ready for review  
**Owner** Codex

## Outcome

A developer can start the fictional Report an incident service locally and open its introduction page.

## Scope

Set up Express, Nunjucks and GOV.UK Frontend. Add one GET route at `/`, an introduction template and a smoke test. Document the local run and test commands in the README.

Later tickets can cover the question journey, submission, session storage and agent tool integrations.

## Acceptance checks

- A clean checkout can install dependencies and start the app using the documented commands.
- GET `/` returns HTTP 200 with a visible “Report an incident” heading.
- The introduction uses the GOV.UK Frontend page template and loads the GOV.UK Frontend stylesheet.
- The documented smoke test passes.
