# Vishnu UI Architecture Decision Records

Read this index before exploring code. Open only the ADR matching the subsystem you are changing.

- [001] Backend BFF Proxy (Superseded by 007): Same-origin /api/backend proxy hides cluster DNS while runtime API_BASE_URL splits from baked Docker fallback -> docs/decisions/001-same-origin-backend-bff-proxy-and-env-split.md
- [002] Rendering & Maintenance Gate (Superseded by 007): RootLayout must verify /is_disabled uncached on every SSR render while hobby routes render client-side -> docs/decisions/002-uncached-root-maintenance-gate-and-rendering.md
- [003] Next 16 Request Guard (Superseded by 007): src/proxy.js rejects bogus Server Action headers and non-API POST probes -> docs/decisions/003-nextjs-16-proxy-request-hardening.md
- [004] Content & Widget Boundaries (Superseded by 007): Portfolio copy splits between resume.py and page.js while keyless widgets bypass vishnu-server -> docs/decisions/004-portfolio-content-split-and-direct-fun-widgets.md
- [005] Theme & Raw Images: Semantic CSS custom properties under :root / html.light and unoptimized <img> tags avoid Tailwind dark/remotePatterns coupling -> docs/decisions/005-dark-first-html-light-theming-and-raw-images.md
- [006] Analytics: Self-hosted Umami script tracks views across normal and maintenance layouts -> docs/decisions/006-self-hosted-umami-analytics.md
- [007] Static HTML + Nginx Reverse Proxy: Zero-runtime static SPA served by nginx:alpine with /api/backend/ and /api/external/ reverse proxies -> docs/decisions/007-static-html-nginx-reverse-proxy.md
