# Browser checks for the demo

From the project root, run:

```sh
npm ci
npx playwright install chromium
```

Both browser checks use that Chromium installation. On Linux, use `npx playwright install --with-deps chromium` if the system browser libraries are missing.

## Inspect a live page through MCP

Start the demo with `npm start` and open a fresh project session after registering the `playwright` MCP server. The project adapter is already configured in `.codex/config.toml`. For a different client with local stdio support, register this command with your actual checkout path:

```sh
node /absolute/path/to/project/scripts/playwright-mcp.mjs
```

The launcher uses an isolated, headless browser profile and allows the local demo on port 3000 and isolated inspection on port 3107. Confirm the session shows browser navigation and snapshot tools. Approve the browser calls if your client prompts for permission.

Try this prompt:

> Open http://127.0.0.1:3000/ through Playwright MCP. Select Start, then submit the name page with both fields blank. Show the error summary and follow its First name link. Report what the browser actually shows.

## Run the saved journey check

```sh
npm run test:browser
```

This command starts its own server on a temporary local port and points `DATABASE_PATH` at a temporary SQLite file. It checks the telephone error summary, correction, review, editing, confirmation and the saved timestamp in the submissions list, then removes its test server and database. It runs independently of the live demo and the MCP connection. Run `npm test` separately for the existing HTTP tests.

## Review evidence

The demonstration above was run through the configured Playwright MCP server. The browser reached the heading **What is your name?** and returned this fragment after the blank submission:

```text
- heading "There is a problem" [level=2]
  - link "Enter your first name":
    - /url: "#firstName"
  - link "Enter your last name":
    - /url: "#lastName"
```

After the first link was selected, the browser returned `{"hash":"#firstName","focused":"firstName"}`. The demonstration stopped on the error page without saving a submission.

The standalone Chromium check passed, including the saved entry and its UTC timestamp. The normal demo database files had identical checksums before and after the automated tests.

## Scan the telephone page for accessibility findings

Run `npm run test:a11y` after installing Chromium. The check uses the same isolated server and temporary database as the browser journey. It scans the initial telephone question and its validation error state, reports each URL and violation count, and shows rule IDs and affected selectors when it finds violations. A finding fails the command. The scan covers these two states and supplements keyboard and manual checks.

To demonstrate a failing scan, run:

```sh
A11Y_REMOVE_TELEPHONE_LABEL=1 npm run test:a11y
```

This removes the telephone label from the first rendered page in memory. It leaves the template intact. In the verified run, both normal scans reported zero violations. The demonstration reported `label` against `#telephone` and exited with status 1.
