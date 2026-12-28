# 009 · Package the GOV.UK component workflow as a skill

**Status** Delivered
**Depends on** 008

## Why

The previous tickets give the agent two sources of information. A reusable skill gives it a repeatable way to use them when a feature ticket touches a form, without making every feature ticket repeat the same lookup and verification instructions.

## Work

- Add one project skill, `govuk-component-workflow`, with a `SKILL.md` that describes when to invoke it and what evidence to report.
- Have the skill identify the form requirement, retrieve the relevant Design System guidance, inspect the installed component fixture and macro options, and locate or use the official macro in the app.
- Finish with the relevant local check and a short report containing the guidance URL, fixture path, macro name and observed result. Use the app's existing commands at this stage. Browser tooling comes in the next ticket.

## Show it working

Invoke the skill in a fresh agent session and ask it to review the postcode field and its error state. It should identify the address guidance, the installed input fixture, the `govukInput` call and a way to exercise the invalid postcode path. This demonstration is a review of the existing page and needs no feature change.
