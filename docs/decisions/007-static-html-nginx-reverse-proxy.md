# 007: Static HTML+CSS+JS SPA Served by Nginx with Reverse Proxy

- **Status:** Active (supersedes `001`, `002`, `003`, `004`)
- **Context:** Running Next.js 16 + Node 20 in K3s consumed ~100–160 MiB idle RAM (`192Mi` request / `384Mi` limit) and produced ~350–500 MB Docker images even though 6 of 7 routes were already client-rendered and neither `next/image` nor Server Actions were used.
- **Decision:**
  - Replaced Next.js with a zero-runtime static HTML+CSS+JS SPA (`index.html`, `assets/css/styles.css`, ES modules under `assets/js/`) served by `nginx:alpine`.
  - Moved all API proxying into `nginx.conf.template` rendered via `envsubst` in `docker-entrypoint.sh`:
    - `location /api/backend/` proxies `GET`/`POST` requests to `${API_BASE_URL}/` with `proxy_ssl_server_name on`, `Host $proxy_host`, and `X-Forwarded-For` headers. `docker-entrypoint.sh` normalizes `https://*.svc.cluster.local(:443)` to `http://` and defaults `PORT=3000` to remain drop-in compatible with K3s and `docker-compose`.
    - `location = /api/external/{dog,joke,dark-joke}` proxies third-party widget APIs (`dog.ceo`, `official-joke-api`, `jokeapi.dev`) server-side so the browser makes zero direct third-party API calls.
  - Client-side `boot()` in `assets/js/app.js` checks `GET /api/backend/is_disabled` (uncached, fail-open) before mounting the UI and fetches `/api/backend/resume` on the home route.
  - Production is consolidated into `attic`'s unified `websites` Nginx pod (`attic/kubernetes/websites/`), with `vishnusayanth.com` / `www.vishnusayanth.com` routed to the `websites` K3s Service (`attic/kubernetes/manifests/ingress.yaml`). The standalone `vishnusayanth` K3s deployment and Cloud Run stage service are retired; pushes to `main` dispatch `websites-deploy` in `vishnusayanth/attic`.
  - Standalone `Dockerfile` + `nginx.conf.template` + `docker-entrypoint.sh` remain in this repo for local Docker runs (`docker-compose` / standalone preview).
- **Trade-offs & Invariants:**
  - Every API call from the browser MUST go through `/api/backend/*` or `/api/external/*` (never direct external `fetch()` calls).
  - Maintenance gate (`/is_disabled`) and `/resume` are fetched client-side rather than SSR.
