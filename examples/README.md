# Examples

Prompts that work with the Dockflow MCP server, and what the assistant does with them.

| You ask | Tool | You get |
| --- | --- | --- |
| "Where is container TCLU5110483?" | `track_container` | Carrier (ZIM), port of loading, transshipment and discharge ports, vessels per leg, actual or estimated dates in port-local time, and the latest confirmed event. Works on the no-account endpoint too. |
| "Which of my shipments arrive this week?" | `search_shipments` | Your active shipments with an arrival in the next seven days, with container numbers and ports. |
| "Which containers are waiting for pickup at Antwerp?" | `search_shipments` | Containers discharged at Antwerp and not yet picked up, so you can plan transport before free time runs out. |
| "What is new in Dockflow for my company?" | `whats_new_for_me` | Recent product updates that apply to your account, unseen ones marked. |
| "Create a booking for 2x40HC from Antwerp to Shanghai with Maersk, early January." | `booking_carriers`, `booking_create`, `booking_add_document` | A booking draft with its documents. The assistant shows the values, asks you to confirm, then records the approval with `booking_approve`. Only `booking_submit` sends it to the carrier. |

## Try it without an account

```bash
npx -y @dockflow/mcp --public
```

Then ask your client: "Where is container TCLU5110483?"
