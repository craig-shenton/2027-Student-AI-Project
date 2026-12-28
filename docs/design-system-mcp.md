# GOV.UK Design System MCP

The harness uses the existing [GOV.UK Design System MCP server](https://github.com/rbeatt/govuk-design-system-mcp) to retrieve component, pattern and style guidance. A shared launcher starts the server over MCP standard input and output (stdio). Each client registers the same command using its own configuration format.

## Register the server

1. Install [uv](https://docs.astral.sh/uv/getting-started/installation/) and confirm `uv --version` works in the client's environment. If the client cannot find it, use the absolute path to `uv` as the command.
2. Add a local stdio server called `govuk-design-system`. Set the command to `uv` and supply the arguments below. Replace the example path with the absolute path to the launcher in your checkout, so it works from any client working directory.
3. Restart the client and check that the server exposes `get_component_guidance` and `get_pattern`. The server needs network access to install its pinned package and retrieve public GOV.UK documentation.

For clients with an `mcpServers` JSON configuration:

```json
{
  "mcpServers": {
    "govuk-design-system": {
      "command": "uv",
      "args": ["run", "--script", "/absolute/path/to/project/scripts/govuk-design-system-mcp.py"]
    }
  }
}
```

The included `.codex/config.toml` is a project adapter for Codex. It runs the same launcher from the project root. Clients configured to use a remote HTTP MCP URL need a separately hosted server.

The [launcher](../scripts/govuk-design-system-mcp.py) pins `govuk-design-system-mcp==0.1.1` and fixes that release's import of its sibling `data_fetcher` module before starting the upstream server. Client configuration only needs the command and arguments.

## Demonstrate the lookup

In a fresh project session, ask:

> Use the govuk-design-system MCP tool get_component_guidance with name error-summary. Show what happens after validation fails and where the summary links point. Give the source.

Approve the read-only guidance call if prompted. Look for a completed tool call and a result that describes where keyboard focus moves and where each error link points. The guidance is published as [Error summary](https://design-system.service.gov.uk/components/error-summary/).

## Use it during a feature task

Start a fresh project session and ask “Plan a separate telephone number question after email. Show the GOV.UK guidance and installed macro you would use. Keep this a plan.”

In a client that loads the repository's instructions, the [component workflow](../.agents/skills/govuk-component-workflow/SKILL.md) asks the agent to retrieve the phone numbers pattern and text input guidance through MCP, then inspect the installed macro options and fixtures. If your client loads project instructions differently, add that workflow using the client's supported mechanism.
