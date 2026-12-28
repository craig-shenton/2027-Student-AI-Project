# 011 · Add one repeatable Playwright journey check

**Status** Ready for review

**Deliver together with** [010 · Connect Playwright MCP](010-playwright-mcp.md)

## Why

Playwright MCP is useful for investigating a page interactively. A saved Playwright test gives every developer and agent the same repeatable check after a change. The test command must work independently of the MCP connection. It covers wiring that an HTTP smoke test alone cannot show, including moving through the form with real browser controls.

## Work

- Add one Chromium test for the existing submission journey and expose it as `npm run test:browser`. Document how to install the browser.
- Start the test app on its own local port with `DATABASE_PATH` pointing to a fresh temporary SQLite file. Use fictional data and clean up the test server and database afterwards.
- Use role and label locators to enter a name, UK address and email. Check that review shows the answers, submit the form, and follow the link to the saved entry.

## Show it working

Run `npm run test:browser` from the project root without an MCP session. Record the command and result alongside the interactive browser evidence from ticket 010. Show that the browser saw confirmation and found the new entry in **Submissions**, with a non-empty timestamp. Verify that the test used its temporary database and left the normal demo data untouched.

See [the browser check documentation and review evidence](../docs/playwright.md).
