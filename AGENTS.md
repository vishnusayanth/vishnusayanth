# Vishnu UI (`vishnu-ui`)

Personal portfolio and hobby web app built with static HTML, compiled CSS, vanilla ES-module JavaScript, and served by `nginx:alpine`.

## Token-Efficiency Rules

- Read `docs/decisions/INDEX.md` FIRST before exploring unfamiliar subsystems; open only the ADR matching the subsystem you are touching.
- Never grep the whole repo when target files are clear from the Structure map or an ADR.
- Check `<workspace-root>/PENDING_TASKS.md` (when present) before refactoring known tech debt or legacy paths.

## Stack & Commands

- **Stack**: Static HTML5, compiled CSS (`assets/css/styles.css`), vanilla ES modules (`assets/js/`), Nginx reverse proxy (`nginx:alpine`). Zero Node.js runtime dependencies.
- **Deployment (prod-only)**: Production is served by the consolidated `websites` Nginx pod in `attic` (`attic/kubernetes/websites/`). Pushes to `main` verify JS syntax and dispatch `websites-deploy` in `vishnusayanth/attic`.
- **Local run (Docker)**: `docker build -t vishnusayanth . && docker run --rm -p 3000:3000 -e API_BASE_URL=http://host.docker.internal:8000/hobby vishnusayanth`
- **Syntax verify**: `for f in $(find assets/js -name '*.js'); do node --check "$f"; done`

## Structure

- **`index.html`**: SPA shell with Google Fonts, pre-paint theme/snow bootstrap, production-host Umami analytics gate, and `<script type="module" src="/assets/js/app.js">`.
- **`assets/css/styles.css`**: Precompiled stylesheet (dark-first `:root` + `html.light` semantic CSS variables, `html.snow-mode` winter drifts, animations, utility classes).
- **`assets/js/`**:
  - `app.js`: Entry point — checks `GET /api/backend/is_disabled` (fail-open), mounts global chrome, and runs History API SPA routing (`/`, `/countries`, `/countries/:id`, `/gallery`, `/movies`, `/nasa`, `/news`).
  - `api.js`: All API calls strictly same-origin via `/api/backend/*` and `/api/external/*`, plus `staticAsset()` -> GCS static bucket and `escapeHtml()`/`safeHref()`.
  - `markdown.js`: Zero-dependency, XSS-safe Markdown renderer for `ChatWidget`.
  - `ui.js`: Theme/snow state, `ParticleCanvas`, `SnowCanvas`, spotlight delegation, scroll reveals, shared feedback/header templates.
  - `navbar.js` & `widgets.js`: Sticky navbar with scroll progress bar, AI `ChatWidget`, and coordinated `JokeWidget`/`DogWidget`.
  - `pages/`: `home.js`, `countries.js`, `gallery.js`, `movies.js`, `nasa.js`, `news.js`.
- **`nginx.conf.template` & `docker-entrypoint.sh`**: Renders Nginx config at startup via `envsubst` (`PORT` default `3000`, `API_BASE_URL` default `http://localhost:8000/hobby`, `.svc.cluster.local` `https://` -> `http://` normalization). Proxies `/api/backend/*` (`GET`/`POST` only) and `/api/external/{dog,joke,dark-joke}` (`GET` only), serves `/health`, and falls back to `/index.html` for SPA routes.
- **`snow/` & `icon.png`**: Static winter snow drift SVGs and site icon.

## Hard Invariants

- **No direct browser API calls**: Every backend and third-party API call MUST go through Nginx (`/api/backend/*` or `/api/external/*`). Never `fetch()` upstream or third-party API URLs directly from browser JS.
- **Runtime `API_BASE_URL` & `PORT=3000` default**: Keep `envsubst` in `docker-entrypoint.sh` and default `PORT=3000` so K3s (`targetPort: 3000`), `docker-compose`, and Cloud Run (`PORT` override) all work from the same image.
- **Live `/is_disabled` check**: `app.js` MUST check `/api/backend/is_disabled` uncached (`cache: "no-store"`, fail-open) before rendering the app shell.
- **Theming**: Light/dark themes use semantic CSS custom properties (`:root` dark default + `html.light` override); do not rely on OS `prefers-color-scheme`.

## Anti-Patterns (Do NOT)

- Do NOT bypass Nginx by calling `mothership`, `dog.ceo`, `jokeapi.dev`, or `official-joke-api` directly from client JS.
- Do NOT remove `proxy_ssl_server_name on` or `proxy_set_header Host $proxy_host` in `nginx.conf.template` (required for HTTPS Cloud Run and third-party upstreams).
- Do NOT push `:latest` Docker images on `pull_request` events (`.github/workflows/deploy.yml` gates deploys on branch pushes / `workflow_dispatch` after `verify`).

## Mandatory Maintenance Protocol

Whenever you implement a new architectural decision, non-obvious business rule, trade-off, or resolve an item from `<workspace-root>/PENDING_TASKS.md`, you MUST in the **same task**:
1. Create or update the relevant ADR in `docs/decisions/00X-<slug>.md` (mark replaced ADRs `Status: Superseded by XXX`; never delete history).
2. Update `docs/decisions/INDEX.md` using its exact single-line format.
3. Update `AGENTS.md` if stack, commands, structure, invariants, or anti-patterns changed (keep strictly `< 150` lines).
4. Mark the resolved item done or remove it in `<workspace-root>/PENDING_TASKS.md` (when present). Never leave docs stale.
