# 008 · Use component fixtures from the installed package

**Status** Delivered
**Depends on** 007

## Why

The Design System explains when to use a component. The package installed by the starter shows exactly how that version renders it and what options the macro accepts. Checking both means a later ticket can use an error, hint or autocomplete option that actually exists in the app's installed version.

## Work

- Document how to run `npm ci` and confirm the resolved version of `govuk-frontend`.
- Document the component directory under `node_modules/govuk-frontend/dist/govuk/components/`. Show how to find a component's `fixtures.json`, `macro-options.json` and `macro.njk` where supplied.
- Use the existing address page as the example. Trace one field from the `govukInput` call to the installed `input` component, and show a fixture for an input with an error. Read the package files directly. A fixture CLI and copied fixture library are outside this ticket.

## Show it working

Ask the agent to report the installed version, give the path and name of the input error fixture, and identify how its options relate to the current address form. Check the answer against the installed files. The demo app should still run with its existing forms.
