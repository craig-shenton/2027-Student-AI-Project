# AI harness for a GOV.UK Frontend demo

**Can a team keep an AI coding agent using GOV.UK Frontend as a service grows, and does that reduce the work needed to change it later?**

Students build a harness around a working submission service. The harness combines project instructions, component guidance, automated checks and human review. Its purpose is to help agents reuse the installed components and shared application code, and to make unnecessary custom implementations easier to spot.

**[Open the HTML guide](docs/index.html)** in a browser from your checkout. Start with [GDS and GOV.UK Frontend](docs/gds.html), [how a harness works](docs/harness.html), [what reuse looks like in code](docs/feature.html) and [how to measure maintenance effort](docs/experiment.html). The guide uses local images and CSS.

## Choose a branch

- [starter](https://github.com/craig-shenton/2027-Student-AI-Project/tree/starter) contains the original application and HTTP tests for students building their own harness.
- [main](https://github.com/craig-shenton/2027-Student-AI-Project/tree/main) contains the worked example and harness. The commands below apply to main.

## Run the worked example

Use Node.js 24 and npm. Run these commands from the repository root.

```sh
npm ci
npx playwright install chromium
npm run validate
npm start
```

Open [the local demo](http://127.0.0.1:3000/). Use fictional data. The app stores drafts and submissions in `data/submissions.sqlite`. Anyone using the demo can view saved entries. For a temporary database, use `npm run inspect:demo` and follow the URL it prints.

## Work on a change

Start with the [feature ticket template](tickets/feature-template.md). The numbered files under `tickets/` record the original build. See the [remaining backlog](docs/feature-workflow-backlog.md) for further work.

- [Design System guidance](docs/design-system-mcp.md) and [component workflow](.agents/skills/govuk-component-workflow/SKILL.md)
- [Browser and accessibility checks](docs/playwright.md) and [CSS checks](docs/stylelint.md)
- [Feature review and GitHub evidence](docs/feature-review.md)
