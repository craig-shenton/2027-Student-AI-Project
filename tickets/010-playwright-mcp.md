# 010 · Connect Playwright MCP for live browser inspection

**Status** Ready for review
**Deliver together with** [011 · Add one repeatable Playwright journey check](011-playwright-check.md)

**Depends on** The form workflow and Design System MCP merged in PRs #1 and #2

## Why

The Design System connection tells the agent what a form should do. Playwright MCP lets the agent check what the running app actually does. For example, the error-summary guidance says each error should link to its input. A live browser session can show whether the summary renders, what it says and where its links go.

This is the browser tool an agent can call while working on a ticket. Include ticket 011 in the same PR so the harness also has a repeatable browser check that runs without an agent session.

## Work

- Connect the existing [Playwright MCP server](https://playwright.dev/mcp/clients/other-clients) alongside the Design System MCP. Use a pinned server version and document the launch command in a form any client with local stdio MCP support can register.
- Document the browser prerequisite, how to start the demo with `npm start`, and how to confirm the browser tools are available in a fresh project session. Use a dedicated browser session for the demo and fictional data.
- Update the existing component workflow to ask for a browser check when a proposed change is implemented and the app is running. Have the agent report what it observed and say when a browser check could not run.
- Demonstrate the tool on the existing name page. Adding a telephone page and fixing any issues discovered during the demonstration are separate work. Ticket 011 supplies the repeatable check.

## Show it working

1. In a fresh project session, ask the agent to use Playwright MCP to open `http://127.0.0.1:3000/`, select **Start**, and report the heading of the resulting page.
2. Ask it to select **Continue** with both name fields blank. Capture the browser snapshot showing **There is a problem** and the two field errors.
3. Ask it to follow **Enter your first name** from the summary and report the destination. Show evidence from the browser tool that the link targets the first-name input. Record any difference between what the Design System guidance calls for and what the browser shows.
4. Include the prompt, actual browser tool output and result in the review. The demonstration finishes on the invalid name page without saving a submission.

See [the browser check documentation and review evidence](../docs/playwright.md).
