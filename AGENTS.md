<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Vishnu UI (`vishnu-ui`)

Personal portfolio and hobby web app built with Next.js 16.4 (App Router), React 19 (React Compiler), and Tailwind CSS v4.

## Token-Efficiency Rules

- Read `docs/decisions/INDEX.md` FIRST before exploring unfamiliar subsystems; open only the ADR matching the subsystem you are touching.
- Read `node_modules/next/dist/docs/` before modifying Next.js 16 framework/routing/caching code.
- Never grep the whole repo when target files are clear from the Structure map or an ADR.
- Check `<workspace-root>/PENDING_TASKS.md` (when present) before refactoring known tech debt or legacy paths.

## Stack & Commands

- **Stack**: Next.js 16.4 (`cacheComponents`, `partialPrefetching`, `reactCompiler` in `next.config.mjs`), React 19.3, Tailwind CSS v4, `react-icons`, `react-markdown`. No TypeScript; no test runner in `package.json`.
- **Dev / Build / Start / Lint**: `npm run dev` (port `3000`), `npm run build`, `npm run start`, `npm run lint` (`eslint`)

## Structure

- **`src/app/`**: `layout.js` (static shell + `<Suspense>` `<MaintenanceGate>` running uncached `GET /is_disabled`, `NODE_ENV === "production"` Umami gate, Space Grotesk/Plus Jakarta Sans/JetBrains Mono fonts, global theme/particles/widgets), `page.js` (SSR + `<Suspense>` home via `/resume` + hardcoded copy), `globals.css` (Tailwind v4 `@theme` + semantic CSS custom properties under `:root` / `html.light`), 6 CSR routes (`countries/`, `countries/[id]/`, `gallery/`, `movies/`, `nasa/`, `news/`), and `GET`/`POST`-scoped BFF proxy `api/backend/[...path]/route.js`.
- **`src/lib/api.js`**: Browser calls `/api/backend/*`; server fetches read `process.env["API_BASE_URL"]` then `NEXT_PUBLIC_API_BASE_URL` (default `http://localhost:8001`); `.svc.cluster.local` `https://` -> `http://` rewrite; `staticAsset()` -> GCS static bucket.
- **`src/proxy.js`**: Next.js 16 request guard (replaces `middleware.js`): `400` on `next-action` headers, `405` on non-`/api/` `POST`.
- **`src/components/`**: `Navbar`, `ParticleCanvas`, `SnowCanvas`, `HeroAtmosphere`, `SpotlightCard`, `ScrollStamp`, `Reveal`, `ProjectsSection` (includes client `/resume` fallback), `ContactForm`, `ChatWidget`, `Feedback`, `FloatingWidgets` (`DogWidget`, `JokeWidget`), `ThemeProvider`, `Copyright`, `PageHeader`, `SectionHeading`.

## Hard Invariants

- **Preserve `nextjs-agent-rules` block** at lines 1–9 (`next dev` regenerates it).
- **Live `/is_disabled` gate**: `RootLayout` (`src/app/layout.js`) MUST check `GET /is_disabled` uncached (`cache: "no-store"`, fail-open via `serverGet`) inside a `<Suspense>` `<MaintenanceGate>` boundary on every SSR render (`cacheComponents: true` + `partialPrefetching: true`).
- **Env split & `.svc.cluster.local` safety**: Keep bracket notation `process.env["API_BASE_URL"]` in `src/lib/api.js` (prevents webpack build-time inlining) and keep the intentional `Dockerfile` build-time `NEXT_PUBLIC_API_BASE_URL=https://server.vishnusayanth.com` fallback for standalone container runs.
- **Intentional content & widget boundaries**: Portfolio copy splits deliberately between `vishnu-server` `data/resume.py` and `src/app/page.js` (including `+7` project offset); `DogWidget` & `JokeWidget` call keyless third-party APIs directly from the browser while DB/secret/GCS routes proxy through `/api/backend/*`.
- **Theming & images**: Light/dark themes use semantic CSS custom properties (`:root` dark default + `html.light` override) mapped via `@theme` in `src/app/globals.css`; raw `<img>` + `staticAsset()` is intentional (no `next/image`).

## Anti-Patterns (Do NOT)

- Do NOT remove `src/proxy.js` `next-action` / `POST` guards, or `Copyright.jsx` / `countries/[id]` `<Suspense>` wrappers required by `cacheComponents`.
- Do NOT use Tailwind v4 `dark:` variants (follows OS `prefers-color-scheme`, ignoring `ThemeProvider` `html.light`).
- Do NOT push `:latest` Docker images on `pull_request` events (`.github/workflows/docker.yml` gates `build-and-push` on `push` to `main` after `verify`).

## Mandatory Maintenance Protocol

Whenever you implement a new architectural decision, non-obvious business rule, trade-off, or resolve an item from `<workspace-root>/PENDING_TASKS.md`, you MUST in the **same task**:
1. Create or update the relevant ADR in `docs/decisions/00X-<slug>.md` (mark replaced ADRs `Status: Superseded by XXX`; never delete history).
2. Update `docs/decisions/INDEX.md` using its exact single-line format.
3. Update `AGENTS.md` if stack, commands, structure, invariants, or anti-patterns changed (keep strictly `< 150` lines and preserve `nextjs-agent-rules`).
4. Mark the resolved item done or remove it in `<workspace-root>/PENDING_TASKS.md` (when present). Never leave docs stale.
