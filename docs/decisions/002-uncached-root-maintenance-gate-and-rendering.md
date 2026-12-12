# 002: Uncached Root Maintenance Gate & Next.js 16 Rendering Split

- **Status:** Active (`PT-40` resolved: `<MaintenanceGate>` `<Suspense>` boundary enables partial prerendering while keeping `/is_disabled` uncached)
- **Context:** Operators need an immediate remote kill-switch (`disable_vishnusayanth_ui` in `mothership`) that takes effect without waiting for cache TTLs (`src/app/layout.js`, `src/app/page.js`, `next.config.mjs`).
- **Decision:**
  - `RootLayout` (`src/app/layout.js`) renders the static `<html>`/`<body>` shell and wraps an async `<MaintenanceGate>` inside `<Suspense>` so `GET /is_disabled` runs uncached (`cache: "no-store"`, fail-open `false`) on every SSR render without requiring `export const instant = false`.
  - Home (`/`) renders SSR + streamed `<Suspense>` (keeping `/resume` uncached so builds never bake a null response when offline), while interactive sub-routes (`/countries`, `/gallery`, `/movies`, `/nasa`, `/news`) run as Client Components (`"use client"`) producing `◐` Partial Prerender shells.
- **Trade-offs & Invariants:**
  - Every initial page request incurs one synchronous `vishnu-server -> mothership` `/is_disabled` check (intentional real-time guarantee).
  - `Copyright.jsx` (`"use client"`) and `<Suspense>` around `useParams()` in `countries/[id]/page.jsx` are required when `cacheComponents: true` is active.
