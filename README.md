# GOV.UK agent harness

Use [starter](https://github.com/craig-shenton/2027-Student-AI-Project/tree/starter) for the original exercise. The main branch includes the telephone page and worked harness. See [feature review](docs/feature-review.md) for setup, isolated inspection and PR evidence. Run `npm run validate` for all checks.

Build a small fictional details submission service, then use it to test how project instructions, GOV.UK Design System guidance and automated checks affect coding-agent changes. Use synthetic data throughout.

The application uses Express, Nunjucks and GOV.UK Frontend. Put application code in `app/`, route handlers in `app/routes/`, templates in `app/views/` and automated checks in `tests/`.

## Run locally

Use Node.js 24 or later.

```sh
npm ci
npm test
npm start
```

Open [the introduction page](http://127.0.0.1:3000/). The app stores drafts and submissions in `data/submissions.sqlite` using Node's built-in SQLite module. Saved submissions are visible on the local submissions page. Use fictional details only.

## Student project

This example collects a first and last name, UK postal address, email and optional telephone number on separate pages. Users can review and edit their answers before submitting. Successful submissions receive a confirmation number and appear in the submissions list with a UTC timestamp.

Use the same starter revision for each agent run. Build the harness separately, then compare how an agent implements the same new feature with and without the harness. Keep the scoring rubric outside the agent's checkout.

## Browser checks

See [Browser checks for the demo](docs/playwright.md) for the live MCP inspection and the standalone journey test.
