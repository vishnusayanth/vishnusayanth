# 001: Same-Origin `/api/backend/[...path]` BFF Proxy & Env Split

- **Status:** Active (`PT-40` resolved: BFF proxy scoped to `GET`/`POST`)
- **Context:** Browser clients must avoid CORS issues and never see internal K3s ClusterIP hostnames, while SSR pods inside K3s and standalone Docker containers need distinct upstream base URLs (`src/lib/api.js`, `src/app/api/backend/[...path]/route.js`, `Dockerfile`).
- **Decision:**
  - All browser calls to `vishnu-server` route through Next.js catch-all `src/app/api/backend/[...path]/route.js` (exposing only `GET` and `POST`, matching `vishnu-server`'s endpoints).
  - Server-side `getServerApiBaseUrl()` uses bracket lookup `process.env["API_BASE_URL"]` (preventing webpack build-time inlining) before falling back to `NEXT_PUBLIC_API_BASE_URL` or `http://localhost:8001`, and normalizes `https://*.svc.cluster.local(:443)` to `http://`.
  - `Dockerfile` intentionally bakes `NEXT_PUBLIC_API_BASE_URL=https://server.vishnusayanth.com` so standalone containers outside K3s still resolve without runtime `API_BASE_URL`.
- **Trade-offs & Invariants:**
  - Because `vishnu-website` pods call `vishnu-server` internally, `vishnu-server`'s SlowAPI sees UI pod IPs unless `--proxy-headers` is enabled (`PT-34`).
  - Never replace `process.env["API_BASE_URL"]` with dot-notation if Next.js build-time inlining could bake cluster-internal DNS into browser artifacts.
