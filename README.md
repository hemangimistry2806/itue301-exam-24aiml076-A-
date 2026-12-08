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
