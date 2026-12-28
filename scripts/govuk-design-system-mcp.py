# /// script
# requires-python = ">=3.10"
# dependencies = ["govuk-design-system-mcp==0.1.1"]
# ///
"""Launch the upstream GOV.UK Design System MCP server over stdio."""

import sys
from pathlib import Path

import govuk_design_system_mcp


def main():
    # Upstream 0.1.1 imports its sibling data_fetcher as a top-level module.
    sys.path.insert(0, str(Path(govuk_design_system_mcp.__file__).resolve().parent))

    from govuk_design_system_mcp.server import main as run_server

    run_server()


if __name__ == "__main__":
    main()
