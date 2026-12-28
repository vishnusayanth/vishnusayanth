# 003: Edge/Request Guard via Next.js 16 `src/proxy.js`

- **Status:** Superseded by 007 (Next.js removed; Nginx `limit_except` guards `/api/*`)
- **Context:** Internet vulnerability scanners and bots periodically send bogus `next-action` headers or `POST` requests to non-API App Router pages, generating noisy Next.js Server Action errors in logs (`src/proxy.js`).
- **Decision:**
  - Use Next.js 16's `src/proxy.js` convention (replacing deprecated `middleware.js`), matching routes except static assets (`_next/static`, `_next/image`, `favicon.ico`, `icon.png`).
  - Immediately reject requests carrying a `next-action` header with `400` and non-`/api/` `POST` requests with `405`, since the app uses zero Next.js Server Actions.
- **Trade-offs & Invariants:**
  - If Server Actions are ever introduced in the future, `src/proxy.js` MUST be updated or removed.
  - Keep `src/proxy.js` aligned with Next.js 16 docs (`node_modules/next/dist/docs/`).
