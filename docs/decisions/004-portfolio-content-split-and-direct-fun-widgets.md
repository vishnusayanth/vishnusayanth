# 004: Intentional Portfolio Content Split & Direct Keyless Widgets

- **Status:** Superseded by 007 (widget APIs now proxied via Nginx `/api/external/*`)
- **Context:** Portfolio sections mix structured career history with personal narrative, while playful sidebar widgets consume free public APIs alongside authenticated/DB-backed hobby routes (`src/app/page.js`, `src/components/ProjectsSection.jsx`, `src/components/DogWidget.jsx`, `src/components/JokeWidget.jsx`).
- **Decision:**
  - Structured resume arrays (`experience`, `skills`, `projects`, dynamic `yoe`) come from `vishnu-server` `data/resume.py` (`GET /resume` + `ProjectsSection` client fallback), while narrative bio, availability, metrics, and the `+7` project count offset intentionally live in `src/app/page.js`.
  - APIs needing DB (`lab`), GCS listing, or secrets (`NASA`, `OMDB`, `GNews`, `OpenRouter`, `contact`) route through `/api/backend/*` -> `vishnu-server`, whereas keyless public widgets (`DogWidget` -> `dog.ceo`, `JokeWidget` -> `official-joke-api` / `jokeapi`) intentionally call third-party endpoints directly from the browser.
- **Trade-offs & Invariants:**
  - `SKILL_GROUPS` keys in `src/app/page.js` must match category keys in `vishnu-server` `data/resume.py` (unmatched keys are silently omitted).
  - Adding Content-Security-Policy headers in future must whitelist `dog.ceo` and joke API domains if direct widget fetches stay client-side.
