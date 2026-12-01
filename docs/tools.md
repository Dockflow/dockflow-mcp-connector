# Tools

Every answer is limited to the tradeflows your Dockflow account can already see. Booking tools appear only for accounts with booking enabled, and nothing reaches a carrier until `booking_submit`.

## Tracking

| Tool | What it does |
| --- | --- |
| `search_containers` | Search for containers by container number. |
| `track_container` | Where is a shipping container now? Looks the container up with its carrier and returns the latest journey: carrier, ports of loading and discharge, departure and arrival dates (actual or estimated), transshipment ports, vessels per leg, and each container's latest confirmed event. Dates are in the local time of the port. Works for any container number, no account needed. |
| `search_shipments` | Find active shipments by situation instead of by container number, for example arriving this week or waiting for pickup. |
| `whats_new_for_me` | Recent Dockflow product updates relevant to your company, newest first, with a link to the documentation where there is one. |

## Booking

| Tool | What it does |
| --- | --- |
| `booking_carriers` | Carriers that can be booked with, and what each route can carry. |
| `booking_create` | Create a booking draft at a carrier. Nothing goes to the carrier. |
| `booking_get` | One booking with its documents (submissions) and its event history. |
| `booking_list` | Bookings of your company. |
| `booking_add_document` | Add a draft document (booking, SI or VGM) to a booking. Nothing goes to the carrier. |
| `booking_update_document` | Replace all fields of a booking document. This returns the document to draft and clears any earlier approval. |
| `booking_approve` | Record a person's approval of a booking document, after the user confirmed the values. |
| `booking_submit` | Submit an approved, complete booking document to the carrier on the booking's route. |

## Without an account

`https://mcp.dockflow.com/public/mcp` offers `track_container` for any container number, without signing in, within a daily limit.
