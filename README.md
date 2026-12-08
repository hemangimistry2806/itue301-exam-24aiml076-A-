# itue301-exam-24aiml076-A-
External Practical Examination Subject name Advance Web Developement Framework I got Set A Open Book Examination 

## Task 2: API integration and performance

### JavaScript bundle comparison

Both measurements use the same Task 2 source and production build configuration. The static-import comparison changes only the AgentPanel import from `React.lazy()` to a static import. Sizes are raw JavaScript bytes.

| AgentPanel loading mode | Main JavaScript bundle | Size |
|---|---|---:|
| Static import (before lazy loading) | `index-B1XYXUAk.js` | 265,548 bytes |
| `React.lazy()` (after lazy loading) | `index-DTjQTunJ.js` | 267,132 bytes |

The lazy build also emits `AgentPanel-BqKENLyn.js` (288 bytes) as a separate chunk. In this small demo, the lazy main bundle is 1,584 bytes larger, so it does not reduce main-bundle size. Lazy loading defers fetching the agent chunk until the `/agent` route opens, keeping that code out of the initial route request. Bundle filenames may change on later builds.

### API endpoints

- `GET /api/v1/parcels/my` — fetch the signed-in user's parcels.
- `PATCH /api/v1/parcels/:id/cancel` — cancel a parcel and update its local record from the response.
- `POST /api/v1/parcels` — submit a parcel booking and display the returned tracking ID.

### Required screenshots

1. Capture the production build output showing the separate `AgentPanel-*.js` chunk.
2. In browser DevTools **Network**, select **Slow 3G**, clear the request list, then open `/agent`. Capture the Network panel showing the AgentPanel chunk request when that route opens.

## Task 3: Express REST API

The SwiftParcel API is at Richardson Maturity Model Level 2 because it exposes resource-based URLs and uses HTTP methods and status codes to represent operations and outcomes.
It does not reach Level 3 because it does not provide hypermedia links that guide clients through available actions.

## Task 4: Database schemas and parcel rules

| Model | Fields and validation |
|---|---|
| Customer | `name`, unique required normalized `email`, hidden required password hash, `role` enum (`customer`, `agent`), timestamps. The model uses the existing `users` collection for Task 3 compatibility. |
| Hub | Unique required `name`, required `city`, `isOperational` boolean, timestamps. Startup seeds Delhi and Mumbai as operational and Bengaluru as non-operational. |
| Parcel | Unique `trackingId` beginning `SP-`; required `customerId` and `originHubId` references; required destination, positive numeric weight, `standard`/`express` service enum, parcel status enum, server-calculated charge, timestamps. Compound index: `{ customerId: 1, createdAt: -1 }`. |

Parcel requests validate destination, positive numeric weight and service type before database operations. Origin must match an operational hub. Charges ignore client input and use `round((50 + 20 × weightKg) × (express ? 1.5 : 1))`. Cancellation is allowed only from `booked`; agent status changes must follow `booked → in-transit → out-for-delivery → delivered`. Validation and invalid ObjectId errors return 400, duplicate keys return 409, and invalid state transitions return 409.

| Validation/error case | Result |
|---|---|
| Missing destination, non-positive/non-numeric weight, or unsupported service | 400 before parcel database operations |
| Invalid schema data or MongoDB ObjectId | 400 |
| Duplicate unique value, such as email, hub name, or tracking ID | 409 |
| Parcel cancellation by a non-owner | 403 |
| Cancellation when parcel status is not `booked` | 409 |
| Attempt to skip a parcel status transition | 409 |

## Task 5: Hub cache timing

The public hubs endpoint caches results under `hubs:all` for 60 seconds, reports `X-Cache: MISS` or `HIT`, and hub updates invalidate the cached entry.

| Request | Cache result | Response time |
|---|---|---|
| First `GET /api/v1/hubs` after expiry/update | MISS | Not measured — backend `.env` and a reachable MongoDB are unavailable. |
| Repeated `GET /api/v1/hubs` within 60 seconds | HIT | Not measured — backend `.env` and a reachable MongoDB are unavailable. |

The cache and EventEmitter live only inside one Node.js process, so separate API instances do not share cached hubs or events. Redis can provide a shared cache with coordinated invalidation across instances. A durable message broker or queue such as RabbitMQ, Kafka, or a managed queue can distribute notifications and retain work when an instance restarts. Consumers can then process notifications independently and retry failures. No latency values are reported until these requests are measured against a real running MongoDB-backed API.
