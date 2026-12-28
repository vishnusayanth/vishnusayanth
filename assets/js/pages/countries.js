import { api, escapeHtml, safeHref } from "../api.js";
import { pageHeaderHtml, spinnerHtml, errorHtml, emptyHtml } from "../ui.js";

export async function renderCountriesPage(main) {
  let active = true;
  let countries = [];
  let loading = true;
  let error = null;
  let search = "";
  let continent = "All";

  function render() {
    if (!active) return;

    const continents = [
      "All",
      ...new Set(countries.map((c) => c.continent).filter(Boolean)),
    ].sort((a, b) => (a === "All" ? -1 : b === "All" ? 1 : a.localeCompare(b)));

    const filtered = countries.filter(
      (c) =>
        (continent === "All" || c.continent === continent) &&
        (c.name || "").toLowerCase().includes(search.toLowerCase())
    );

    const resultsEl = main.querySelector("[data-countries-results]");
    const filtersEl = main.querySelector("[data-continent-pills]");
    const selectEl = main.querySelector("[data-continent-select]");

    if (selectEl) {
      selectEl.innerHTML = continents
        .map(
          (c) =>
            `<option value="${escapeHtml(c)}" ${c === continent ? "selected" : ""}>${escapeHtml(c)}</option>`
        )
        .join("");
    }

    if (filtersEl) {
      filtersEl.innerHTML =
        continents.length > 1
          ? continents
              .map(
                (c) => `
              <button
                type="button"
                data-continent="${escapeHtml(c)}"
                class="px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  continent === c
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm"
                    : "bg-surface border border-hairline text-inkSecondary hover:text-ink hover:border-hairlineStrong"
                }"
              >
                ${escapeHtml(c)}
              </button>
            `
              )
              .join("")
          : "";
    }

    if (!resultsEl) return;

    if (loading) {
      resultsEl.innerHTML = spinnerHtml("Loading countries");
    } else if (error) {
      resultsEl.innerHTML = errorHtml(error, 'data-retry-countries');
    } else if (filtered.length === 0) {
      resultsEl.innerHTML = emptyHtml("No countries match your search.");
    } else {
      resultsEl.innerHTML = `
        <p class="text-xs text-inkMuted code-font mb-6 text-center uppercase tracking-widest">
          ${filtered.length} countries
        </p>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          ${filtered
            .map(
              (c) => `
            <a
              href="/countries/${encodeURIComponent(c.id)}"
              data-spa-link
              class="p-5 rounded-2xl surface-card surface-card-interactive flex items-center gap-4 group"
            >
              <img
                src="${escapeHtml(c.flag?.flat || "")}"
                alt="${escapeHtml(c.name)} flag"
                loading="lazy"
                class="w-12 h-12 rounded-xl object-cover bg-subtle border border-hairline shrink-0 transition-transform duration-300 group-hover:scale-105"
              />
              <div class="min-w-0 flex-1">
                <div class="flex items-center justify-between gap-2">
                  <h3 class="font-display font-bold text-base text-ink truncate group-hover:text-accentHover transition-colors">
                    ${escapeHtml(c.name)}
                  </h3>
                  <span class="text-xs text-inkMuted group-hover:text-cyanAccent transition-transform group-hover:translate-x-0.5 shrink-0">→</span>
                </div>
                <p class="text-xs text-inkMuted code-font truncate mt-0.5">
                  ${escapeHtml(c.capital || "")} · ${escapeHtml(c.continent || "")}
                </p>
                <p class="text-xs text-inkSecondary code-font truncate mt-0.5">
                  ${escapeHtml(c.currency_code || "")} — ${escapeHtml(c.currency_name || "")}
                </p>
              </div>
            </a>
          `
            )
            .join("")}
        </div>
      `;
    }
  }

  async function load() {
    loading = true;
    error = null;
    render();
    try {
      const res = await api.get("/country");
      countries = res?.data || [];
    } catch (err) {
      error = err.message;
    } finally {
      loading = false;
      render();
    }
  }

  main.innerHTML = `
    <div class="min-h-screen pt-28 sm:pt-32 pb-24 px-5 sm:px-6 lg:px-10 relative">
      <div class="page-atmosphere" aria-hidden="true"></div>
      <div class="max-w-7xl mx-auto relative z-10">
        ${pageHeaderHtml({
          icon: "🌍",
          eyebrow: "World Atlas",
          title: "Country Explorer",
          subtitle: "Browse every country — flags, capitals, currencies, languages and timezones.",
        })}

        <div class="max-w-3xl mx-auto mb-10 space-y-4 hero-enter-delay-1">
          <div class="flex flex-col sm:flex-row gap-3 justify-center">
            <input
              data-country-search
              placeholder="Search countries…"
              class="sm:w-96 px-5 py-3 rounded-full editorial-input text-sm"
            />
            <select
              aria-label="Filter by continent"
              data-continent-select
              class="sm:hidden px-5 py-3 rounded-full editorial-input text-sm"
            ></select>
          </div>
          <div data-continent-pills class="hidden sm:flex flex-wrap justify-center gap-2"></div>
        </div>

        <div data-countries-results></div>
      </div>
    </div>
  `;

  main.querySelector("[data-country-search]")?.addEventListener("input", (e) => {
    search = e.target.value;
    render();
  });

  main.querySelector("[data-continent-select]")?.addEventListener("change", (e) => {
    continent = e.target.value;
    render();
  });

  main.addEventListener("click", (e) => {
    const pill = e.target.closest("[data-continent]");
    if (pill) {
      continent = pill.dataset.continent;
      render();
      return;
    }
    if (e.target.closest("[data-retry-countries]")) {
      load();
    }
  });

  load();

  return () => {
    active = false;
  };
}

export async function renderCountryDetailPage(main, id) {
  let active = true;

  async function load() {
    main.innerHTML = `
      <div class="min-h-screen pt-28 sm:pt-32 pb-24 px-5 sm:px-6 lg:px-10 relative">
        <div class="page-atmosphere" aria-hidden="true"></div>
        <div class="max-w-6xl mx-auto relative z-10">
          <a href="/countries" data-spa-link class="inline-flex items-center gap-2 px-4 py-2 rounded-full btn-secondary text-xs font-medium mb-8">
            <span>←</span>
            <span>Back to countries</span>
          </a>
          <div data-detail-body>${spinnerHtml("Loading country")}</div>
        </div>
      </div>
    `;

    const body = main.querySelector("[data-detail-body]");
    try {
      const res = await api.get(`/country/${encodeURIComponent(id)}`);
      if (!active) return;
      const data = res?.data || null;
      if (!data) {
        body.innerHTML = errorHtml("Country not found.", "data-retry-country");
        return;
      }

      const facts = [
        ["capital", data.country.capital],
        ["nationality", data.country.nationality],
        ["currency", `${data.country.currency_code} — ${data.country.currency_name}`],
        ["dial code", data.country.country_code ? `+${data.country.country_code}` : null],
      ].filter(([, v]) => v);

      body.innerHTML = `
        <div class="hero-enter">
          <div class="flex flex-col sm:flex-row sm:items-center gap-5 mb-8">
            <img
              src="${escapeHtml(data.country.flag?.shiny || data.country.flag?.flat || "")}"
              alt="${escapeHtml(data.country.name)} flag"
              class="w-20 h-20 rounded-2xl object-cover bg-subtle border border-hairline shadow-md"
            />
            <div>
              <p class="text-xs text-cyanAccent code-font uppercase tracking-[0.18em] mb-1">
                ${escapeHtml(data.country.iso_code || "")} · ${escapeHtml(data.country.continent || "")}
              </p>
              <h1 class="font-display text-4xl sm:text-5xl font-bold tracking-tight text-ink">
                ${escapeHtml(data.country.name)}
              </h1>
            </div>
          </div>

          ${
            data.country.map_url
              ? `<div class="rounded-3xl overflow-hidden surface-card mb-8">
                  <iframe
                    src="${escapeHtml(safeHref(data.country.map_url))}"
                    title="Map of ${escapeHtml(data.country.name)}"
                    loading="lazy"
                    allowfullscreen
                    referrerpolicy="no-referrer-when-downgrade"
                    class="w-full h-72 sm:h-96 border-0"
                  ></iframe>
                </div>`
              : ""
          }

          <div class="grid sm:grid-cols-2 gap-6 mb-8">
            <div class="p-6 sm:p-7 rounded-3xl surface-card">
              <h3 class="font-display text-xl font-bold text-ink mb-5">Facts</h3>
              <ul class="space-y-3 text-sm code-font">
                ${facts
                  .map(
                    ([k, v]) => `
                  <li class="flex justify-between gap-4 pb-3 border-b border-hairline last:border-b-0 last:pb-0">
                    <span class="text-inkMuted uppercase text-xs">${escapeHtml(k)}</span>
                    <span class="text-ink text-right">${escapeHtml(v)}</span>
                  </li>
                `
                  )
                  .join("")}
              </ul>
            </div>

            <div class="p-6 sm:p-7 rounded-3xl surface-card">
              <h3 class="font-display text-xl font-bold text-ink mb-4">Languages</h3>
              <div class="flex flex-wrap gap-2">
                ${
                  data.languages?.length
                    ? data.languages
                        .map(
                          (lang) =>
                            `<span class="px-3 py-1.5 rounded-full bg-violetSoft text-xs text-violetAccent font-medium code-font">${escapeHtml(
                              lang
                            )}</span>`
                        )
                        .join("")
                    : '<span class="text-sm text-inkMuted">—</span>'
                }
              </div>

              <h3 class="font-display text-xl font-bold text-ink mt-7 mb-4">Timezones</h3>
              <div class="flex flex-wrap gap-2">
                ${
                  data.timezones?.length
                    ? data.timezones
                        .map(
                          (tz) =>
                            `<span class="px-3 py-1.5 rounded-full bg-subtle border border-hairline text-xs text-inkSecondary code-font">${escapeHtml(
                              tz.zoneName || tz
                            )}</span>`
                        )
                        .join("")
                    : '<span class="text-sm text-inkMuted">—</span>'
                }
              </div>
            </div>
          </div>

          ${
            data.states?.length
              ? `<div class="p-6 sm:p-7 rounded-3xl surface-card">
                  <div class="flex items-center justify-between mb-5">
                    <h3 class="font-display text-xl font-bold text-ink">States / Provinces</h3>
                    <span class="px-3 py-1 rounded-full bg-subtle text-xs text-inkMuted code-font">${data.states.length}</span>
                  </div>
                  <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
                    ${data.states
                      .map(
                        (s) => `
                      <div class="px-3 py-2 rounded-xl text-xs code-font ${
                        s.capital_state
                          ? "bg-accentSoft text-accentHover font-semibold"
                          : "bg-subtle border border-hairline text-inkSecondary"
                      }">
                        ${escapeHtml(s.name)}${s.capital_state ? " ★" : ""}
                      </div>
                    `
                      )
                      .join("")}
                  </div>
                </div>`
              : ""
          }
        </div>
      `;
    } catch (err) {
      if (!active) return;
      body.innerHTML = errorHtml(err.message, "data-retry-country");
    }
  }

  main.addEventListener("click", (e) => {
    if (e.target.closest("[data-retry-country]")) load();
  });

  load();

  return () => {
    active = false;
  };
}
