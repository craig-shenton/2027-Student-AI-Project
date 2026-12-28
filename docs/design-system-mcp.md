# GOV.UK Design System MCP in Codex

Ticket 007 connects Codex to the existing [GOV.UK Design System MCP server](https://github.com/rbeatt/govuk-design-system-mcp). Use it to look up the guidance for a component, pattern or style while working on a ticket.

## Start a session

1. Install [uv](https://docs.astral.sh/uv/getting-started/installation/) and verify that `uvx --version` runs in the same environment as Codex. The server needs network access to install its package and read public documentation from the GOV.UK Design System repository.
2. Open a fresh Codex session in the project root and trust the project so Codex reads `.codex/config.toml`.
3. Run `codex mcp get govuk-design-system` from the project root to confirm the registration. This checks configuration. The lookup below also checks that the server runs and can reach its source.

The repository pins `govuk-design-system-mcp==0.1.1`. That release imports `data_fetcher` as a top-level module even though it is installed inside the package. The project launch command uses `uvx` and adds the installed package directory to Python's import path before calling the upstream server's entry point.

## Demonstrate the lookup

In Codex, ask:

> Use the govuk-design-system MCP tool get_component_guidance with name error-summary. Show what happens after validation fails and where the summary links point. Give the source.

Approve the read-only guidance call if prompted. For a non-interactive CLI demo, approve just this tool for the session:

```sh
codex exec --ephemeral --sandbox read-only \
  -c 'mcp_servers.govuk-design-system.tools.get_component_guidance.approval_mode="approve"' \
  'Call govuk-design-system get_component_guidance with name error-summary. Summarize the returned guidance and give its source.'
```

A successful run logs `govuk-design-system/get_component_guidance (completed)`. The verified lookup returned guidance to move keyboard focus to the error summary and link each error to the relevant field or first applicable control in a group. The upstream source is [Error summary guidance](https://github.com/alphagov/govuk-design-system/blob/main/src/components/error-summary/index.md), published as [Error summary](https://design-system.service.gov.uk/components/error-summary/).

## Use it during a feature task

Start a fresh project session and assign a form task in ordinary language. For example, ask “Plan a separate telephone number question after email. Show the GOV.UK guidance and installed macro you would use. Keep this a plan.”

The project instructions trigger [the component workflow](../.agents/skills/govuk-component-workflow/SKILL.md). It asks the agent to retrieve the phone numbers pattern and text input guidance through MCP, then inspect the installed macro options and fixtures. In an implementation task, the agent uses those findings before editing and reports them with the results. Approve the read-only MCP calls if prompted.
