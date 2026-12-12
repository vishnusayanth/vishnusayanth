"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import PageHeader from "@/components/PageHeader";
import { Spinner, ErrorMessage, EmptyState } from "@/components/Feedback";

export default function MoviesPage() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("movie");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  useEffect(() => {
    if (!selected && !detailLoading) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [selected, detailLoading]);

  async function search(e) {
    e?.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const data = await api.post("/imdb/search", {
        search_txt: query.trim(),
        type,
      });
      setResults(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
      setResults(null);
    } finally {
      setLoading(false);
    }
  }

  async function openDetail(imdbId) {
    setDetailLoading(true);
    try {
      const data = await api.post("/imdb/get", { imdb_id: imdbId });
      setSelected(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setDetailLoading(false);
    }
  }

  return (
    <main className="min-h-screen pt-28 sm:pt-32 pb-24 px-5 sm:px-6 lg:px-10 relative">
      <div className="page-atmosphere" aria-hidden="true" />
      <div className="max-w-7xl mx-auto relative z-10">
        <PageHeader
          icon="🎬"
          eyebrow="Cinema Index"
          title="Movie Database"
          subtitle="Search movies and series powered by the OMDB API."
        />

        <form onSubmit={search} className="max-w-2xl mx-auto mb-12 hero-enter-delay-1">
          <div className="p-2 rounded-3xl sm:rounded-full surface-card flex flex-col sm:flex-row gap-2 items-stretch sm:items-center">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search titles… e.g. Interstellar"
              className="flex-1 px-4 py-2.5 bg-transparent text-sm text-ink placeholder:text-inkMuted focus:outline-none"
            />
            <div className="flex items-center gap-2 justify-between sm:justify-end">
              <div className="flex p-1 rounded-full bg-subtle border border-hairline">
                {["movie", "series"].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setType(t)}
                    className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                      type === t
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm"
                        : "text-inkSecondary hover:text-ink"
                    }`}
                  >
                    {t === "movie" ? "Movies" : "Series"}
                  </button>
                ))}
              </div>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2.5 rounded-full btn-primary text-sm font-medium disabled:opacity-45 cursor-pointer"
              >
                Search
              </button>
            </div>
          </div>
        </form>

        {loading ? (
          <Spinner label="Searching OMDB" />
        ) : error ? (
          <ErrorMessage message={error} onRetry={search} />
        ) : results === null ? (
          <EmptyState message="Search for a movie or series to get started." />
        ) : results.length === 0 ? (
          <EmptyState message="No results found." />
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-5">
            {results.map((m) => (
              <button
                type="button"
                key={m.imdbID}
                onClick={() => openDetail(m.imdbID)}
                className="rounded-2xl overflow-hidden surface-card surface-card-interactive text-left group cursor-pointer flex flex-col"
              >
                <div className="relative overflow-hidden bg-subtle w-full aspect-[2/3]">
                  {m.Poster && m.Poster !== "N/A" ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={m.Poster}
                      alt={m.Title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-4xl text-inkMuted">
                      🎞
                    </div>
                  )}
                  <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-black/65 backdrop-blur-sm text-[10px] text-white code-font">
                    {m.Year}
                  </span>
                </div>
                <div className="p-3.5">
                  <p className="text-sm font-semibold text-ink line-clamp-1 group-hover:text-accentHover transition-colors">
                    {m.Title}
                  </p>
                  <p className="text-[11px] text-inkMuted code-font mt-1 capitalize">
                    {m.Type}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Detail modal */}
      {(selected || detailLoading) && (
        <div
          role="dialog"
          aria-modal="true"
          className="modal-backdrop fixed inset-0 z-[60] backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          style={{ backgroundColor: "var(--bg-modal-backdrop)" }}
          onClick={() => setSelected(null)}
        >
          <div
            className="modal-content max-w-3xl w-full max-h-[85vh] overflow-y-auto rounded-[2rem] surface-panel"
            onClick={(e) => e.stopPropagation()}
          >
            {detailLoading ? (
              <Spinner label="Fetching details" />
            ) : selected ? (
              <div className="grid md:grid-cols-[240px_1fr] gap-6 sm:gap-8 p-6 sm:p-8">
                {selected.Poster && selected.Poster !== "N/A" && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={selected.Poster}
                    alt={selected.Title}
                    className="w-full rounded-2xl border border-hairline shadow-md object-cover"
                  />
                )}
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink leading-tight">
                      {selected.Title}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setSelected(null)}
                      className="w-9 h-9 rounded-full bg-subtle hover:bg-surfaceHover border border-hairline text-inkSecondary hover:text-ink text-lg leading-none flex items-center justify-center shrink-0 cursor-pointer"
                      aria-label="Close"
                    >
                      ×
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2 my-4">
                    {[selected.Year, selected.Rated, selected.Runtime, selected.Genre]
                      .filter(Boolean)
                      .map((chip) => (
                        <span
                          key={chip}
                          className="px-3 py-1 rounded-full bg-subtle border border-hairline text-xs text-inkSecondary code-font"
                        >
                          {chip}
                        </span>
                      ))}
                    {selected.imdbRating && selected.imdbRating !== "N/A" && (
                      <span className="px-3 py-1 rounded-full bg-amberSoft text-xs text-amberAccent font-semibold code-font">
                        ★ {selected.imdbRating}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-inkSecondary leading-relaxed mb-5">
                    {selected.Plot}
                  </p>
                  <dl className="space-y-2.5 text-xs code-font border-t border-hairline pt-4">
                    {[
                      ["Director", selected.Director],
                      ["Actors", selected.Actors],
                      ["Language", selected.Language],
                      ["Awards", selected.Awards],
                    ]
                      .filter(([, v]) => v && v !== "N/A")
                      .map(([k, v]) => (
                        <div key={k} className="flex gap-3">
                          <dt className="text-inkMuted w-20 shrink-0">{k}</dt>
                          <dd className="text-ink">{v}</dd>
                        </div>
                      ))}
                  </dl>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      )}
    </main>
  );
}
