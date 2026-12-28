---
name: govuk-component-workflow
description: Use when planning, implementing or reviewing a new or changed form field, question page, validation error, or GOV.UK component in the demo. Retrieve Design System guidance and check the installed GOV.UK Frontend macro before proposing or editing the component.
---

# GOV.UK component workflow

1. Read the assigned ticket and find the affected route and template. Identify the form pattern and component you need to look up.
2. Before proposing or editing the component, use the `govuk-design-system` MCP server. Call `get_pattern` for the form pattern and `get_component_guidance` for the component when both apply. For example, a new telephone question calls for the phone numbers pattern and the text input component. If the MCP call fails, say so and consult the corresponding public Design System page if available.
3. Check the installed `govuk-frontend` version with `npm ls govuk-frontend --depth=0`. In `node_modules/govuk-frontend/dist/govuk/components/<component>/`, read the relevant example in `fixtures.json` and confirm the option names in `macro-options.json` or `macro.njk`. Use a targeted lookup such as `rg -n 'telephone|autocomplete|errorMessage' <file>`. The folder for Text input is `input`.
4. For implementation tasks, reuse the official macro and the existing form, validation and error-summary structure. Make only the assigned change and run its acceptance checks and `npm test`. If the change adds or edits project CSS, also run `npm run lint:css`. For planning or review tasks, show what you found without editing the app.
5. For an implemented form or component change, use Playwright MCP to exercise the affected page if the demo is running. Check what the browser renders, including the error summary and its links if validation changed. If you cannot run the browser check, say why.
6. Report the guidance source, the installed fixture or macro path, and what you verified. Distinguish what the live MCP returned from what you checked in local files.
