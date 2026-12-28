import { api, escapeHtml } from "../api.js";
import { pageHeaderHtml, spinnerHtml, errorHtml, emptyHtml } from "../ui.js";

export function renderMoviesPage(main) {
  let active = true;
  let query = "";
  let type = "movie";
  let results = null;
  let loading = false;
  let error = null;
  let selected = null;
  let detailLoading = false;

  function closeModal() {
    selected = null;
    detailLoading = false;
    document.body.style.overflow = "";
    renderModal();
  }

  function renderModal() {
    const root = main.querySelector("[data-movie-modal-root]");
    if (!root) return;
    if (!selected && !detailLoading) {
      root.innerHTML = "";
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    const metaChips = selected
      ? [selected.Year, selected.Rated, selected.Runtime, selected.Genre].filter(Boolean)
      : [];
    const details = selected
      ? [
          ["Director", selected.Director],
          ["Actors", selected.Actors],
          ["Language", selected.Language],
          ["Awards", selected.Awards],
        ].filter(([, v]) => v && v !== "N/A")
      : [];

    root.innerHTML = `
      <div
        role="dialog"
        aria-modal="true"
        data-movie-modal-backdrop
        class="modal-backdrop fixed inset-0 z-[60] backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        style="background-color: var(--bg-modal-backdrop)"
      >
        <div class="modal-content max-w-3xl w-full max-h-[85vh] overflow-y-auto rounded-[2rem] surface-panel">
          ${
            detailLoading
              ? spinnerHtml("Fetching details")
              : selected
                ? `<div class="grid md:grid-cols-[240px_1fr] gap-6 sm:gap-8 p-6 sm:p-8">
                    ${
                      selected.Poster && selected.Poster !== "N/A"
                        ? `<img src="${escapeHtml(selected.Poster)}" alt="${escapeHtml(selected.Title)}" class="w-full rounded-2xl border border-hairline shadow-md object-cover" />`
                        : ""
                    }
                    <div>
                      <div class="flex items-start justify-between gap-4">
                        <h2 class="font-display text-2xl sm:text-3xl font-semibold text-ink leading-tight">
                          ${escapeHtml(selected.Title)}
                        </h2>
                        <button
                          type="button"
                          data-close-movie-modal
                          class="w-9 h-9 rounded-full bg-subtle hover:bg-surfaceHover border border-hairline text-inkSecondary hover:text-ink text-lg leading-none flex items-center justify-center shrink-0 cursor-pointer"
                          aria-label="Close"
                        >×</button>
                      </div>
                      <div class="flex flex-wrap gap-2 my-4">
                        ${metaChips
                          .map(
                            (chip) =>
                              `<span class="px-3 py-1 rounded-full bg-subtle border border-hairline text-xs text-inkSecondary code-font">${escapeHtml(
                                chip
                              )}</span>`
                          )
                          .join("")}
                        ${
                          selected.imdbRating && selected.imdbRating !== "N/A"
                            ? `<span class="px-3 py-1 rounded-full bg-amberSoft text-xs text-amberAccent font-semibold code-font">★ ${escapeHtml(
                                selected.imdbRating
                              )}</span>`
                            : ""
                        }
                      </div>
                      <p class="text-sm text-inkSecondary leading-relaxed mb-5">
                        ${escapeHtml(selected.Plot || "")}
                      </p>
                      <dl class="space-y-2.5 text-xs code-font border-t border-hairline pt-4">
                        ${details
                          .map(
                            ([k, v]) => `
                          <div class="flex gap-3">
                            <dt class="text-inkMuted w-20 shrink-0">${escapeHtml(k)}</dt>
                            <dd class="text-ink">${escapeHtml(v)}</dd>
                          </div>
                        `
                          )
                          .join("")}
                      </dl>
                    </div>
                  </div>`
                : ""
          }
        </div>
      </div>
    `;
  }

  function renderResults() {
    const body = main.querySelector("[data-movies-results]");
    if (!body) return;
    if (loading) {
      body.innerHTML = spinnerHtml("Searching OMDB");
    } else if (error) {
      body.innerHTML = errorHtml(error, "data-retry-movies");
    } else if (results === null) {
      body.innerHTML = emptyHtml("Search for a movie or series to get started.");
    } else if (results.length === 0) {
      body.innerHTML = emptyHtml("No results found.");
    } else {
      body.innerHTML = `
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-5">
          ${results
            .map(
              (m) => `
            <button
              type="button"
              data-imdb-id="${escapeHtml(m.imdbID)}"
              class="rounded-2xl overflow-hidden surface-card surface-card-interactive text-left group cursor-pointer flex flex-col"
            >
              <div class="relative overflow-hidden bg-subtle w-full aspect-[2/3]">
                ${
                  m.Poster && m.Poster !== "N/A"
                    ? `<img src="${escapeHtml(m.Poster)}" alt="${escapeHtml(m.Title)}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out" />`
                    : '<div class="w-full h-full flex items-center justify-center text-4xl text-inkMuted">🎞</div>'
                }
                <span class="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-black/65 backdrop-blur-sm text-[10px] text-white code-font">
                  ${escapeHtml(m.Year || "")}
                </span>
              </div>
              <div class="p-3.5">
                <p class="text-sm font-semibold text-ink line-clamp-1 group-hover:text-accentHover transition-colors">
                  ${escapeHtml(m.Title)}
                </p>
                <p class="text-[11px] text-inkMuted code-font mt-1 capitalize">
                  ${escapeHtml(m.Type || "")}
                </p>
              </div>
            </button>
          `
            )
            .join("")}
        </div>
      `;
    }
  }

  function updateTypeButtons() {
    main.querySelectorAll("[data-movie-type]").forEach((btn) => {
      const isSelected = btn.dataset.movieType === type;
      btn.className = `px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
        isSelected
          ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm"
          : "text-inkSecondary hover:text-ink"
      }`;
    });
  }

  async function runSearch() {
    if (!query.trim()) return;
    loading = true;
    error = null;
    const submitBtn = main.querySelector("[data-movies-submit]");
    if (submitBtn) submitBtn.disabled = true;
    renderResults();
    try {
      const data = await api.post("/imdb/search", {
        search_txt: query.trim(),
        type,
      });
      if (!active) return;
      results = Array.isArray(data) ? data : [];
    } catch (err) {
      if (!active) return;
      error = err.message;
      results = null;
    } finally {
      if (!active) return;
      loading = false;
      if (submitBtn) submitBtn.disabled = false;
      renderResults();
    }
  }

  async function openDetail(imdbId) {
    detailLoading = true;
    selected = null;
    renderModal();
    try {
      const data = await api.post("/imdb/get", { imdb_id: imdbId });
      if (!active) return;
      selected = data;
    } catch (err) {
      if (!active) return;
      error = err.message;
      selected = null;
      renderResults();
    } finally {
      if (!active) return;
      detailLoading = false;
      renderModal();
    }
  }

  const onKeyDown = (e) => {
    if (e.key === "Escape" && (selected || detailLoading)) {
      closeModal();
    }
  };
  document.addEventListener("keydown", onKeyDown);

  main.innerHTML = `
    <div class="min-h-screen pt-28 sm:pt-32 pb-24 px-5 sm:px-6 lg:px-10 relative">
      <div class="page-atmosphere" aria-hidden="true"></div>
      <div class="max-w-7xl mx-auto relative z-10">
        ${pageHeaderHtml({
          icon: "🎬",
          eyebrow: "Cinema Index",
          title: "Movie Database",
          subtitle: "Search movies and series powered by the OMDB API.",
        })}

        <form data-movies-form class="max-w-2xl mx-auto mb-12 hero-enter-delay-1">
          <div class="p-2 rounded-3xl sm:rounded-full surface-card flex flex-col sm:flex-row gap-2 items-stretch sm:items-center">
            <input
              data-movies-input
              placeholder="Search titles… e.g. Interstellar"
              class="flex-1 px-4 py-2.5 bg-transparent text-sm text-ink placeholder:text-inkMuted focus:outline-none"
            />
            <div class="flex items-center gap-2 justify-between sm:justify-end">
              <div class="flex p-1 rounded-full bg-subtle border border-hairline">
                <button type="button" data-movie-type="movie">Movies</button>
                <button type="button" data-movie-type="series">Series</button>
              </div>
              <button
                type="submit"
                data-movies-submit
                class="px-6 py-2.5 rounded-full btn-primary text-sm font-medium disabled:opacity-45 cursor-pointer"
              >
                Search
              </button>
            </div>
          </div>
        </form>

        <div data-movies-results></div>
      </div>
      <div data-movie-modal-root></div>
    </div>
  `;

  updateTypeButtons();
  renderResults();

  main.querySelector("[data-movies-input]")?.addEventListener("input", (e) => {
    query = e.target.value;
  });

  main.querySelector("[data-movies-form]")?.addEventListener("submit", (e) => {
    e.preventDefault();
    runSearch();
  });

  main.addEventListener("click", (e) => {
    const typeBtn = e.target.closest("[data-movie-type]");
    if (typeBtn) {
      type = typeBtn.dataset.movieType;
      updateTypeButtons();
      return;
    }
    const card = e.target.closest("[data-imdb-id]");
    if (card) {
      openDetail(card.dataset.imdbId);
      return;
    }
    if (
      e.target.closest("[data-close-movie-modal]") ||
      e.target.matches("[data-movie-modal-backdrop]")
    ) {
      closeModal();
      return;
    }
    if (e.target.closest("[data-retry-movies]")) {
      runSearch();
    }
  });

  return () => {
    active = false;
    document.removeEventListener("keydown", onKeyDown);
    document.body.style.overflow = "";
  };
}
