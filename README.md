# Dockflow MCP server

Book, track and follow up ocean containers with every carrier, from your AI assistant.

Dockflow is a LogOps platform for maritime supply chains. Its MCP server lets ChatGPT, Claude, Microsoft Copilot, Gemini, Cursor, VS Code and any other MCP client look up containers and shipments in your Dockflow account and make ocean bookings. This repository holds the install instructions, the tool list, examples and `@dockflow/mcp`, a small bridge for clients that only speak stdio. The server itself is hosted by Dockflow.

| Endpoint | Sign-in | What you get |
| --- | --- | --- |
| `https://mcp.dockflow.com/mcp` | OAuth with your Dockflow account | All [tools](docs/tools.md): container and shipment search, product updates, ocean bookings (for accounts with booking enabled) |
| `https://mcp.dockflow.com/public/mcp` | none | `track_container` for any container number, within a daily limit |

The assistant only sees what your Dockflow account sees, it never edits tradeflows, and a booking only reaches the carrier when you submit it.

## Install

### ChatGPT, Claude, Microsoft Copilot, Gemini

Add Dockflow from the app's connector directory and sign in with your Dockflow account. Step-by-step guides: [docs.dockflow.com/mcp](https://docs.dockflow.com/mcp/).

### Claude Code

```bash
claude mcp add --transport http dockflow https://mcp.dockflow.com/mcp
```

### Cursor, VS Code and other clients with remote MCP

```json
{
  "mcpServers": {
    "dockflow": { "url": "https://mcp.dockflow.com/mcp" }
  }
}
```

### Clients that only support stdio

```json
{
  "mcpServers": {
    "dockflow": { "command": "npx", "args": ["-y", "@dockflow/mcp"] }
  }
}
```

`@dockflow/mcp` opens your browser once for the Dockflow sign-in and keeps the session on your machine. Add `--public` to use the no-account endpoint instead.

## What you can ask

- "Where is container MSCU1234567?"
- "Which of my shipments arrive this week?"
- "Which containers are waiting for pickup at Antwerp?"
- "Create a booking for 2x40HC from Antwerp to Shanghai."

More in [examples](examples/). All tools: [docs/tools.md](docs/tools.md). Changes: [CHANGELOG.md](CHANGELOG.md).

## Links

- Registry entry: `com.dockflow/mcp` in the [official MCP Registry](https://registry.modelcontextprotocol.io/)
- REST API and SDKs: [docs.dockflow.com/api](https://docs.dockflow.com/api/sdk/), [Dockflow/dockflow-sdks](https://github.com/Dockflow/dockflow-sdks)
- Security: [SECURITY.md](SECURITY.md), [dockflow.com/trust](https://dockflow.com/trust/)
- Dockflow: [dockflow.com](https://dockflow.com/)

## Support

Questions about your account or data: your Dockflow contact person or [docs.dockflow.com](https://docs.dockflow.com/). Security reports: see [SECURITY.md](SECURITY.md).

## License

MIT for the contents of this repository. Use of the Dockflow service is governed by the [Terms of Service](https://docs.dockflow.com/mcp/terms-of-service/).
