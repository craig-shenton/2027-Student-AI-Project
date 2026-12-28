# 007 · Connect GOV.UK Design System MCP

**Status** Ready for review
**Depends on** None

## Why

Codex can read the app's templates, but those templates only show what the starter does today. When a ticket calls for a new interaction, the agent needs to retrieve the Design System guidance on when to use a pattern and how it should behave. The error summary gives us a concrete way to demonstrate that retrieval using the existing form.

## Work

- Add a project-scoped Codex MCP configuration for the existing [GOV.UK Design System MCP server](https://github.com/rbeatt/govuk-design-system-mcp). Use its documented `uvx` launch method and record the server version used.
- Document the prerequisite, where the configuration lives, and how to start a fresh Codex session with the server available. Record the name of the component guidance tool exposed in that session.
- Keep this ticket to documentation retrieval. It does not require changing the app's templates or writing a new MCP server.

## Show it working

1. Open a fresh Codex session in the project and confirm the GOV.UK Design System server is available.
2. Ask, “Use the Design System MCP to look up Error summary. What should happen after an invalid submission, and where should each summary link go?”
3. Show the MCP tool call, the guidance returned, and its source. A correct answer from memory alone does not demonstrate that the connection works.

## Setup and evidence

See [GOV.UK Design System MCP in Codex](../docs/design-system-mcp.md) for prerequisites, the pinned launch command, and the result of the verified lookup.
