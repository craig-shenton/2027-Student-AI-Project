# 013 · Check project styles with GDS Stylelint

**Status** Ready for review

**Depends on** The browser and accessibility checks merged in [PR #3](https://github.com/craig-shenton/2027-Student-AI-Project/pull/3) and [PR #4](https://github.com/craig-shenton/2027-Student-AI-Project/pull/4)

## Why

A later feature might introduce a stylesheet for the demo. A page can look right in Chromium and pass its accessibility scan while still containing a CSS mistake or breaking a project convention. Stylelint gives the agent a rule ID and line number it can use to correct the stylesheet before handing back a ticket.

The current demo serves the GOV.UK Frontend stylesheet from its npm dependency and has no authored styles. This ticket prepares a check for future changes without introducing styles just to have something to lint.

## Work

- Add the existing `stylelint-config-gds` preset and a compatible Stylelint version as development dependencies. Check the preset's declared peer dependency and lock both versions.
- Add `npm run lint:css` to check project-authored styles under `app/`. Allow a clean run when there are no styles to scan. Keep dependencies and generated CSS outside the scan.
- Document how to run the check and update the component workflow to call it when a ticket adds or edits project styles. Keep the current browser and accessibility checks independently runnable.

## Show it working

1. Run `npm run lint:css` in the current checkout. Show that the command succeeds with no project styles present.
2. Use the project configuration to scan two temporary examples. Show that valid CSS exits successfully and that CSS violating a rule enabled by the GDS preset returns the rule ID, line number and a non-zero exit code. Remove the examples after the demonstration.
3. Include the actual commands and output in the review. No visual change to the demo is needed.

See [the CSS check and review evidence](../docs/stylelint.md).
