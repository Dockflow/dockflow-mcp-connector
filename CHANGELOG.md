# Changelog

Releases of the hosted Dockflow MCP server (`com.dockflow/mcp`) and of the `@dockflow/mcp` bridge.

## Bridge 1.0.2 (2026-12-28)

- Updates `mcp-remote` to 0.19.0, which installs far fewer packages.
- Needs Node.js 20.18.1 or newer.

## Bridge 1.0.1 (2026-12-01)

- Published from GitHub Actions with npm trusted publishing and provenance. No functional change.

## Bridge 1.0.0 (2026-12-01)

- First release of `@dockflow/mcp`: connects stdio MCP clients to `https://mcp.dockflow.com/mcp`, or to the no-account endpoint with `--public`.

## Server 1.2.2 (2026-11-18)

- Ocean booking tools are listed only for accounts with booking enabled.

## Server 1.2.1 (2026-11-13)

- `search_shipments` returns plain-text citation labels, so Microsoft 365 Copilot shows them correctly.

## Server 1.2.0 (2026-11-10)

- New no-account endpoint `https://mcp.dockflow.com/public/mcp` with `track_container`, within a daily limit.

## Server 1.1.0 (2026-11-09)

- Listing texts and the tool list are generated from one capabilities file.
