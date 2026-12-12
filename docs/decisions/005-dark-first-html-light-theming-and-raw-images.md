# 005: Dark-First `html.light` CSS Overrides & Raw `<img>` Media Policy

- **Status:** Active (`PT-42` resolved: `html.light` semantic tokens, mutually exclusive `FloatingWidgets`, and `!error && url` `DogWidget` image guard)
- **Context:** The portfolio defaults to a balanced dark aesthetic (midnight cobalt slate with electric blue/indigo/violet/cyan/emerald accents) with a client `ThemeProvider` toggle (`localStorage.theme`) flipping to luminous sky-alabaster light mode, and hobby pages display images from unpredictable external domains (`src/app/globals.css`, `src/components/ThemeProvider.jsx`, `src/lib/api.js`).
- **Decision:**
  - Toggle `html.dark` / `html.light` in `ThemeProvider` and define semantic CSS custom properties in `:root` (dark default) and `html.light` (light override) mapped to Tailwind v4 `@theme` tokens in `src/app/globals.css` rather than duplicating utility variants or brittle per-class overrides.
  - Render raw `<img>` elements (suppressing `@next/next/no-img-element`) and serve personal static assets via `staticAsset()` from GCS (`elvesonthecloud-static-bucket`) instead of maintaining an exhaustive `next.config.mjs` `images.remotePatterns` list for NASA/OMDB/GNews/flag CDNs/dog.ceo.
- **Trade-offs & Invariants:**
  - Do NOT use Tailwind v4 `dark:` utilities unless `@custom-variant dark` is defined in `globals.css` — default `dark:` tracks OS `prefers-color-scheme` rather than `html.dark`.
  - `FloatingWidgets.jsx` coordinates `JokeWidget` and `DogWidget` as mutually exclusive panels at `bottom-24 left-6`, and `DogWidget` renders `<img>` only when `!error && url` (reporting `onError` cleanly).
