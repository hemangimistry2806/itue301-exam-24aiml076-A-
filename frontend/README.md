# SwiftParcel frontend

Task 2 adds API integration for parcel listing, cancellation, and booking. Configure `VITE_API_URL` in `.env` to the Task 3 backend origin; copy `.env.example` to `.env` as a starting point. The local value is `http://localhost:5000`. The existing demo login token is frontend-only; authenticated API calls require the backend and a valid token.

## Bundle size and lazy loading

Measured with the same Task 2 source and build configuration. The static comparison was built from a temporary source copy with only the AgentPanel import changed from `React.lazy()` to a static import. Sizes are raw JavaScript bytes from Vite's production build output.

| AgentPanel loading mode | Main JavaScript bundle | Size |
|---|---|---:|
| Static import (before lazy loading) | `index-B1XYXUAk.js` | 265,548 bytes |
| `React.lazy()` (after lazy loading) | `index-DTjQTunJ.js` | 267,132 bytes |

The lazy build also emits `AgentPanel-BqKENLyn.js` at 288 bytes. In this small demo the lazy main bundle is 1,584 bytes larger, so the comparison does not show a main-bundle size reduction. Lazy loading still defers fetching the separate AgentPanel chunk until the agent route is opened. Filenames are generated and can change on the next build.

## Required screenshots

- Production build output showing the separate `AgentPanel-*.js` chunk.
- Browser DevTools Network with Slow 3G selected, showing that the AgentPanel chunk loads only when `/agent` opens.

## API endpoints

- `GET /api/v1/parcels/my` — fetch current user's parcels.
- `PATCH /api/v1/parcels/:id/cancel` — cancel a parcel and update it from the response.
- `POST /api/v1/parcels` — submit a booking and show the returned tracking ID.

All requests use the Bearer token from `AuthContext`. Successful API behavior requires the Task 3 backend to be running and to provide a valid authentication token.
