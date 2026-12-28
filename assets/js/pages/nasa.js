import { api, escapeHtml, safeHref } from "../api.js";
import { pageHeaderHtml, spinnerHtml, errorHtml, emptyHtml } from "../ui.js";

const TABS = ["APOD", "Asteroids", "EPIC", "Image Search"];

export function renderNasaPage(main) {
  let active = true;
  let currentTab = "APOD";
  let tabRenderToken = 0;

  function renderTabs() {
    const tabsEl = main.querySelector("[data-nasa-tabs]");
    if (!tabsEl) return;
    tabsEl.innerHTML = TABS.map(
      (t) => `
      <button
        type="button"
        data-nasa-tab="${escapeHtml(t)}"
        class="px-5 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
          currentTab === t
            ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/25"
            : "text-inkSecondary hover:text-ink hover:bg-subtle"
        }"
      >
        ${escapeHtml(t)}
      </button>
    `
    ).join("");
  }

  async function renderApod(panel, dateVal = "") {
    const token = ++tabRenderToken;
    const today = new Date().toISOString().split("T")[0];
    panel.innerHTML = `
      <div>
        <div class="flex justify-center mb-9">
          <label class="inline-flex items-center gap-3 px-4 py-2 rounded-full surface-card">
            <span class="code-font text-[11px] uppercase tracking-wider text-inkMuted">Date</span>
            <input
              type="date"
              data-apod-date
              value="${escapeHtml(dateVal)}"
              max="${today}"
              class="bg-transparent text-sm text-ink code-font focus:outline-none themed-date"
            />
          </label>
        </div>
        <div data-apod-content>${spinnerHtml("Contacting NASA")}</div>
      </div>
    `;

    panel.querySelector("[data-apod-date]")?.addEventListener("change", (e) => {
      renderApod(panel, e.target.value);
    });

    const contentEl = panel.querySelector("[data-apod-content]");
    try {
      const params = dateVal ? { date: dateVal, hd: "true" } : { hd: "true" };
      const data = await api.get("/nasa/apod", params);
      if (!active || token !== tabRenderToken) return;
      contentEl.innerHTML = `
        <div class="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div class="lg:col-span-7 rounded-3xl overflow-hidden surface-card p-2">
            <div class="rounded-2xl overflow-hidden bg-subtle">
              ${
                data.media_type === "video"
                  ? `<iframe src="${escapeHtml(safeHref(data.url))}" title="${escapeHtml(data.title)}" class="w-full aspect-video" allowfullscreen></iframe>`
                  : `<img src="${escapeHtml(data.hdurl || data.url)}" alt="${escapeHtml(data.title)}" class="w-full object-cover" />`
              }
            </div>
          </div>
          <div class="lg:col-span-5 p-6 sm:p-8 rounded-3xl surface-card">
            <p class="text-xs text-cyanAccent code-font uppercase tracking-widest mb-2.5">${escapeHtml(data.date || "")}</p>
            <h2 class="font-display text-2xl sm:text-3xl font-bold text-ink leading-tight mb-4">${escapeHtml(data.title || "")}</h2>
            <p class="text-inkSecondary leading-[1.8] text-sm sm:text-base">${escapeHtml(data.explanation || "")}</p>
            ${
              data.copyright
                ? `<p class="text-xs text-inkMuted mt-6 pt-4 border-t border-hairline code-font">© ${escapeHtml(data.copyright)}</p>`
                : ""
            }
          </div>
        </div>
      `;
    } catch (err) {
      if (!active || token !== tabRenderToken) return;
      contentEl.innerHTML = errorHtml(err.message, 'data-retry-nasa="APOD"');
    }
  }

  async function renderAsteroids(panel) {
    const token = ++tabRenderToken;
    panel.innerHTML = spinnerHtml("Tracking asteroids");
    try {
      const data = await api.get("/nasa/asteroids");
      if (!active || token !== tabRenderToken) return;
      if (!data?.length) {
        panel.innerHTML = emptyHtml("No asteroids nearby today.");
        return;
      }
      panel.innerHTML = `
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          ${data
            .map(
              (a) => `
            <a
              href="${escapeHtml(safeHref(a.url))}"
              target="_blank"
              rel="noopener noreferrer"
              class="p-5 sm:p-6 rounded-3xl surface-card surface-card-interactive block group"
            >
              <div class="flex items-start justify-between gap-2 mb-4">
                <h3 class="font-display font-bold text-ink text-base leading-snug group-hover:text-accentHover transition-colors">
                  ${escapeHtml(a.name)}
                </h3>
                ${
                  a.is_potentially_hazardous
                    ? '<span class="px-2.5 py-0.5 rounded-full bg-dangerSoft text-danger text-[10px] font-semibold code-font whitespace-nowrap shrink-0">HAZARDOUS</span>'
                    : '<span class="px-2.5 py-0.5 rounded-full bg-emeraldSoft text-emeraldAccent text-[10px] font-semibold code-font whitespace-nowrap shrink-0">SAFE</span>'
                }
              </div>
              <ul class="space-y-2 text-xs code-font border-t border-hairline pt-4">
                <li class="flex justify-between gap-2">
                  <span class="text-inkMuted">diameter</span>
                  <span class="text-ink">${Math.round(a.diameter_meters)} m</span>
                </li>
                <li class="flex justify-between gap-2">
                  <span class="text-inkMuted">velocity</span>
                  <span class="text-ink">${Number(a.relative_velocity_kmh).toLocaleString()} km/h</span>
                </li>
                <li class="flex justify-between gap-2">
                  <span class="text-inkMuted">miss distance</span>
                  <span class="text-ink">${Number(a.miss_distance_km).toLocaleString()} km</span>
                </li>
                <li class="flex justify-between gap-2">
                  <span class="text-inkMuted">approach</span>
                  <span class="text-cyanAccent">${escapeHtml(a.close_approach_date || "")}</span>
                </li>
              </ul>
            </a>
          `
            )
            .join("")}
        </div>
      `;
    } catch (err) {
      if (!active || token !== tabRenderToken) return;
      panel.innerHTML = errorHtml(err.message, 'data-retry-nasa="Asteroids"');
    }
  }

  async function renderEpic(panel) {
    const token = ++tabRenderToken;
    panel.innerHTML = spinnerHtml("Loading EPIC imagery");
    try {
      const data = await api.get("/nasa/epic");
      if (!active || token !== tabRenderToken) return;
      if (!data?.length) {
        panel.innerHTML = emptyHtml("No EPIC images available.");
        return;
      }
      panel.innerHTML = `
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
          ${data
            .map(
              (url, i) => `
            <a
              href="${escapeHtml(safeHref(url))}"
              target="_blank"
              rel="noopener noreferrer"
              class="rounded-3xl overflow-hidden surface-card surface-card-interactive aspect-square p-2 group block"
            >
              <div class="w-full h-full rounded-2xl overflow-hidden bg-black">
                <img src="${escapeHtml(url)}" alt="EPIC Earth ${i + 1}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out" />
              </div>
            </a>
          `
            )
            .join("")}
        </div>
      `;
    } catch (err) {
      if (!active || token !== tabRenderToken) return;
      panel.innerHTML = errorHtml(err.message, 'data-retry-nasa="EPIC"');
    }
  }

  function renderImageSearch(panel) {
    ++tabRenderToken;
    panel.innerHTML = `
      <div>
        <form data-nasa-search-form class="max-w-2xl mx-auto mb-10">
          <div class="p-2 rounded-full surface-card flex gap-2 items-center">
            <input
              data-nasa-search-input
              placeholder="Search NASA media… e.g. apollo, nebula, mars"
              class="flex-1 px-4 py-2 bg-transparent text-sm text-ink placeholder:text-inkMuted focus:outline-none"
            />
            <button
              type="submit"
              data-nasa-search-btn
              class="px-6 py-2.5 rounded-full btn-primary text-sm font-medium disabled:opacity-45 cursor-pointer"
            >
              Search
            </button>
          </div>
        </form>
        <div data-nasa-search-results>${emptyHtml("Search NASA's image & video library.")}</div>
      </div>
    `;

    const form = panel.querySelector("[data-nasa-search-form]");
    const input = panel.querySelector("[data-nasa-search-input]");
    const btn = panel.querySelector("[data-nasa-search-btn]");
    const resultsEl = panel.querySelector("[data-nasa-search-results]");

    async function doSearch() {
      const q = input.value.trim();
      if (!q) return;
      const token = ++tabRenderToken;
      btn.disabled = true;
      resultsEl.innerHTML = spinnerHtml("Searching the cosmos");
      try {
        const data = await api.get("/nasa/image-search", { q, page: "1" });
        if (!active || token !== tabRenderToken) return;
        const items = data?.items || [];
        if (!items.length) {
          resultsEl.innerHTML = emptyHtml("No results found.");
          return;
        }
        resultsEl.innerHTML = `
          <p class="text-xs text-inkMuted code-font mb-6 text-center uppercase tracking-widest">
            ${Number(data.total_hits || 0).toLocaleString()} total hits · showing first ${items.length}
          </p>
          <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            ${items
              .map((item) => {
                const meta = item.data?.[0] || {};
                const thumb = item.links?.[0]?.href;
                return `
                  <div class="rounded-2xl overflow-hidden surface-card surface-card-interactive group">
                    <div class="overflow-hidden bg-subtle aspect-square">
                      ${
                        thumb
                          ? `<img src="${escapeHtml(thumb)}" alt="${escapeHtml(meta.title || "NASA media")}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out" />`
                          : '<div class="w-full h-full flex items-center justify-center text-inkMuted text-2xl">🛰</div>'
                      }
                    </div>
                    <div class="p-3.5">
                      <p class="text-xs text-ink font-medium line-clamp-2 leading-snug">${escapeHtml(meta.title || "Untitled")}</p>
                      ${
                        meta.date_created
                          ? `<p class="text-[10px] text-inkMuted code-font mt-1.5">${escapeHtml(meta.date_created.split("T")[0])}</p>`
                          : ""
                      }
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>
        `;
      } catch (err) {
        if (!active || token !== tabRenderToken) return;
        resultsEl.innerHTML = errorHtml(err.message, 'data-retry-nasa="Image Search"');
      } finally {
        if (active && token === tabRenderToken) btn.disabled = false;
      }
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      doSearch();
    });
    resultsEl.addEventListener("click", (e) => {
      if (e.target.closest('[data-retry-nasa="Image Search"]')) doSearch();
    });
  }

  function loadTab(tab) {
    currentTab = tab;
    renderTabs();
    const panel = main.querySelector("[data-nasa-panel]");
    if (!panel) return;
    if (tab === "APOD") renderApod(panel);
    else if (tab === "Asteroids") renderAsteroids(panel);
    else if (tab === "EPIC") renderEpic(panel);
    else if (tab === "Image Search") renderImageSearch(panel);
  }

  main.innerHTML = `
    <div class="min-h-screen pt-28 sm:pt-32 pb-24 px-5 sm:px-6 lg:px-10 relative">
      <div class="page-atmosphere" aria-hidden="true"></div>
      <div class="max-w-7xl mx-auto relative z-10">
        ${pageHeaderHtml({
          icon: "🚀",
          eyebrow: "Observatory",
          title: "NASA Explorer",
          subtitle: "Live data from NASA's open APIs — astronomy pictures, near-earth asteroids, EPIC earth imagery and the media library.",
        })}

        <div class="flex justify-center mb-12 hero-enter-delay-1">
          <div data-nasa-tabs class="inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-3xl sm:rounded-full surface-card"></div>
        </div>

        <div data-nasa-panel></div>
      </div>
    </div>
  `;

  main.addEventListener("click", (e) => {
    const tabBtn = e.target.closest("[data-nasa-tab]");
    if (tabBtn) {
      loadTab(tabBtn.dataset.nasaTab);
      return;
    }
    const retryBtn = e.target.closest("[data-retry-nasa]");
    if (retryBtn && retryBtn.dataset.retryNasa !== "Image Search") {
      loadTab(retryBtn.dataset.retryNasa);
    }
  });

  loadTab("APOD");

  return () => {
    active = false;
  };
}
