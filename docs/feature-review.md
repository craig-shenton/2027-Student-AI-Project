# Review a feature

Use [the ticket template](../tickets/feature-template.md) to agree the outcome. From a clean branch based on current main, install Node 24, run `npm ci`, then `npx playwright install --with-deps chromium`. Run `npm run validate` before submitting the change.

The command runs HTTP, Chromium, accessibility and CSS checks. It attempts later suites after failures and returns a non-zero exit code for any failed suite. Put browser specs under `browser-tests/` and name accessibility specs `*-accessibility.spec.js`. New journey specs use `*.spec.js`. Use the shared isolated server fixture and fictional details. Zero CSS files is reported as no input. Inspect `test-results/validation/results.json` and the HTML reports under `playwright-report/`. Local failure traces may contain session data. Keep them local.

## Live form inspection

Start `npm run inspect:demo` from the current checkout. Use the exact URL printed by that process in a fresh Playwright MCP session. Check its revision marker at `/__review` against the terminal output before entering fictional data. Stop the server with Ctrl+C. Record any unavailable tools and guidance fallback in the PR.

## Review on GitHub

Open **Checks → Feature validation** on the current PR revision. Compare the PR head SHA with the latest commit. The checkout SHA can identify GitHub's test merge. Read the job summary and download the evidence within seven days. Open each suite's HTML report to inspect failed steps, screenshots and attached axe JSON. A setup failure can leave only logs. Review any skipped and untested scenarios manually.

The project owner reviews feature acceptance, including changes to tests or validation rules. For a solo repository, review the diff and evidence before merging. A second maintainer should review changes to validation policy when available.

After the first check runs, a repository administrator should require **Feature validation** on main, require PRs and check that a failing revision blocks merging and a new push reruns validation. Enable a required independent approval only once another reviewer is available. Record the observed settings and outcome in the PR.
