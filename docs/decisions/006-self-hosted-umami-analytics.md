# 006: Self-Hosted Umami Analytics Integration

- **Status:** Active (`PT-42` resolved: Umami script gated to `NODE_ENV === "production"`)
- **Context:** Visitor metrics are collected via the team's self-hosted Umami instance rather than third-party SaaS trackers (`src/app/layout.js`).
- **Decision:**
  - Embed `<script defer src="https://umami.elvesonthecloud.com/script.js" data-website-id="...">` in `<head>` in `RootLayout` only when `process.env.NODE_ENV === "production"` (covers both normal and maintenance UI rendered by `MaintenanceGate`).
- **Trade-offs & Invariants:**
  - Requires `umami.elvesonthecloud.com` Ingress (`attic`) to serve `/script.js` and `/api/send` while blocking the dashboard UI (`umami-api-only`).
  - Rendering only when `process.env.NODE_ENV === "production"` prevents local `npm run dev` visits from polluting production Umami counts.
