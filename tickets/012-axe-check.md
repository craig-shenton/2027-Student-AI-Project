# 012 · Add an automated accessibility check with axe-core

**Status** Ready for review

**Depends on** Playwright setup and telephone page merged in [PR #3](https://github.com/craig-shenton/2027-Student-AI-Project/pull/3)

## Why

The Playwright journey proves that a user can reach the telephone page, correct an error and submit. A browser can still complete that journey if the telephone input loses its accessible label. An axe-core scan gives the agent a rule ID and the affected element so it can locate the problem in the rendered page.

## Work

- Add `@axe-core/playwright` and expose `npm run test:a11y`. Reuse the installed Chromium and the isolated server and SQLite setup from the browser journey. Keep the existing `npm run test:browser` command independently runnable.
- Reach the telephone page with fictional details. Scan it before answering, then submit a clearly invalid value and scan the rendered error state. Assert that the expected page or error state is present before scanning.
- When a scan finds violations, report the URL, page state, axe rule ID and affected element selectors. Return a non-zero exit code so an agent can act on the result. Document how to run the check and which page states it covers.
- Keep app fixes, scans of other pages, CI gating and broader accessibility assessment outside this ticket. Automated findings supplement the existing keyboard-focus and error-link checks.

## Show it working

1. Run `npm run test:a11y` and record the real results for the initial and invalid telephone states. If the existing page has a finding, report it with its rule and target.
2. In a separate demonstration, remove the telephone label from the rendered page in memory and run the same scan and assertion. Show that axe reports the `label` rule against `#telephone` and that the command exits non-zero. Leave the source template and normal demo data untouched.
3. Run `npm run test:browser` separately and confirm the submission journey still passes. Include the scan output and the deliberately failing example in the PR.
