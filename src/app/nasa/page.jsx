"use client";

import { useState, useSyncExternalStore } from "react";
import { api } from "@/lib/api";
import { useApiGet } from "@/lib/useApiGet";
import PageHeader from "@/components/PageHeader";
import { Spinner, ErrorMessage, EmptyState } from "@/components/Feedback";

const TABS = ["APOD", "Asteroids", "EPIC", "Image Search"];

export default function NasaPage() {
  const [tab, setTab] = useState("APOD");

  return (
    <main className="min-h-screen pt-28 sm:pt-32 pb-24 px-5 sm:px-6 lg:px-10 relative">
      <div className="page-atmosphere" aria-hidden="true" />
      <div className="max-w-7xl mx-auto relative z-10">
        <PageHeader
          icon="🚀"
          eyebrow="Observatory"
          title="NASA Explorer"
          subtitle="Live data from NASA's open APIs — astronomy pictures, near-earth asteroids, EPIC earth imagery and the media library."
        />

        <div className="flex justify-center mb-12 hero-enter-delay-1">
          <div className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-3xl sm:rounded-full surface-card">
            {TABS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                  tab === t
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/25"
                    : "text-inkSecondary hover:text-ink hover:bg-subtle"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {tab === "APOD" && <Apod />}
        {tab === "Asteroids" && <Asteroids />}
        {tab === "EPIC" && <Epic />}
        {tab === "Image Search" && <ImageSearch />}
      </div>
    </main>
  );
}

const subscribeNoop = () => () => {};
const getTodayClient = () => new Date().toISOString().split("T")[0];
const getTodayServer = () => "";

/* ── Astronomy Picture of the Day ──────────────────────────── */
function Apod() {
  const [date, setDate] = useState("");
  const today = useSyncExternalStore(subscribeNoop, getTodayClient, getTodayServer);
  const { data, loading, error, reload } = useApiGet("/nasa/apod", { hd: "true" });

  const loadDate = (d) => reload(d ? { date: d, hd: "true" } : { hd: "true" });

  return (
    <div>
      <div className="flex justify-center mb-9">
        <label className="inline-flex items-center gap-3 px-4 py-2 rounded-full surface-card">
          <span className="code-font text-[11px] uppercase tracking-wider text-inkMuted">
            Date
          </span>
          <input
            type="date"
            value={date}
            max={today}
            onChange={(e) => {
              setDate(e.target.value);
              loadDate(e.target.value);
            }}
            className="bg-transparent text-sm text-ink code-font focus:outline-none themed-date"
          />
        </label>
      </div>
      {loading ? (
        <Spinner label="Contacting NASA" />
      ) : error ? (
        <ErrorMessage message={error} onRetry={() => loadDate(date)} />
      ) : data ? (
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7 rounded-3xl overflow-hidden surface-card p-2">
            <div className="rounded-2xl overflow-hidden bg-subtle">
              {data.media_type === "video" ? (
                <iframe
                  src={data.url}
                  title={data.title}
                  className="w-full aspect-video"
                  allowFullScreen
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={data.hdurl || data.url}
                  alt={data.title}
                  className="w-full object-cover"
                />
              )}
            </div>
          </div>
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl surface-card">
            <p className="text-xs text-cyanAccent code-font uppercase tracking-widest mb-2.5">
              {data.date}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink leading-tight mb-4">
              {data.title}
            </h2>
            <p className="text-inkSecondary leading-[1.8] text-sm sm:text-base">
              {data.explanation}
            </p>
            {data.copyright && (
              <p className="text-xs text-inkMuted mt-6 pt-4 border-t border-hairline code-font">
                © {data.copyright}
              </p>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}

/* ── Near Earth Objects ────────────────────────────────────── */
function Asteroids() {
  const { data, loading, error, reload } = useApiGet("/nasa/asteroids");

  if (loading) return <Spinner label="Tracking asteroids" />;
  if (error) return <ErrorMessage message={error} onRetry={() => reload()} />;
  if (!data?.length) return <EmptyState message="No asteroids nearby today." />;

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {data.map((a) => (
        <a
          key={a.id}
          href={a.url}
          target="_blank"
          rel="noopener noreferrer"
          className="p-5 sm:p-6 rounded-3xl surface-card surface-card-interactive block group"
        >
          <div className="flex items-start justify-between gap-2 mb-4">
            <h3 className="font-display font-bold text-ink text-base leading-snug group-hover:text-accentHover transition-colors">
              {a.name}
            </h3>
            {a.is_potentially_hazardous ? (
              <span className="px-2.5 py-0.5 rounded-full bg-dangerSoft text-danger text-[10px] font-semibold code-font whitespace-nowrap shrink-0">
                HAZARDOUS
              </span>
            ) : (
              <span className="px-2.5 py-0.5 rounded-full bg-emeraldSoft text-emeraldAccent text-[10px] font-semibold code-font whitespace-nowrap shrink-0">
                SAFE
              </span>
            )}
          </div>
          <ul className="space-y-2 text-xs code-font border-t border-hairline pt-4">
            <li className="flex justify-between gap-2">
              <span className="text-inkMuted">diameter</span>
              <span className="text-ink">{Math.round(a.diameter_meters)} m</span>
            </li>
            <li className="flex justify-between gap-2">
              <span className="text-inkMuted">velocity</span>
              <span className="text-ink">
                {Number(a.relative_velocity_kmh).toLocaleString()} km/h
              </span>
            </li>
            <li className="flex justify-between gap-2">
              <span className="text-inkMuted">miss distance</span>
              <span className="text-ink">
                {Number(a.miss_distance_km).toLocaleString()} km
              </span>
            </li>
            <li className="flex justify-between gap-2">
              <span className="text-inkMuted">approach</span>
              <span className="text-cyanAccent">{a.close_approach_date}</span>
            </li>
          </ul>
        </a>
      ))}
    </div>
  );
}

/* ── EPIC Earth imagery ────────────────────────────────────── */
function Epic() {
  const { data, loading, error, reload } = useApiGet("/nasa/epic");

  if (loading) return <Spinner label="Loading EPIC imagery" />;
  if (error) return <ErrorMessage message={error} onRetry={() => reload()} />;
  if (!data?.length) return <EmptyState message="No EPIC images available." />;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
      {data.map((url, i) => (
        <a
          key={i}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-3xl overflow-hidden surface-card surface-card-interactive aspect-square p-2 group block"
        >
          <div className="w-full h-full rounded-2xl overflow-hidden bg-black">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={url}
              alt={`EPIC Earth ${i + 1}`}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            />
          </div>
        </a>
      ))}
    </div>
  );
}

/* ── NASA media library search ─────────────────────────────── */
function ImageSearch() {
  const [q, setQ] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searched, setSearched] = useState(false);

  async function search(e) {
    e?.preventDefault();
    if (!q.trim()) return;
    setLoading(true);
    setError(null);
    setSearched(true);
    try {
      setData(await api.get("/nasa/image-search", { q: q.trim(), page: "1" }));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const items = data?.items || [];

  return (
    <div>
      <form onSubmit={search} className="max-w-2xl mx-auto mb-10">
        <div className="p-2 rounded-full surface-card flex gap-2 items-center">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search NASA media… e.g. apollo, nebula, mars"
            className="flex-1 px-4 py-2 bg-transparent text-sm text-ink placeholder:text-inkMuted focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2.5 rounded-full btn-primary text-sm font-medium disabled:opacity-45 cursor-pointer"
          >
            Search
          </button>
        </div>
      </form>

      {loading ? (
        <Spinner label="Searching the cosmos" />
      ) : error ? (
        <ErrorMessage message={error} onRetry={search} />
      ) : !searched ? (
        <EmptyState message="Search NASA's image & video library." />
      ) : !items.length ? (
        <EmptyState message="No results found." />
      ) : (
        <>
          <p className="text-xs text-inkMuted code-font mb-6 text-center uppercase tracking-widest">
            {data.total_hits?.toLocaleString()} total hits · showing first{" "}
            {items.length}
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {items.map((item, i) => {
              const meta = item.data?.[0] || {};
              const thumb = item.links?.[0]?.href;
              return (
                <div
                  key={meta.nasa_id || i}
                  className="rounded-2xl overflow-hidden surface-card surface-card-interactive group"
                >
                  <div className="overflow-hidden bg-subtle aspect-square">
                    {thumb ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={thumb}
                        alt={meta.title || "NASA media"}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-inkMuted text-2xl">
                        🛰
                      </div>
                    )}
                  </div>
                  <div className="p-3.5">
                    <p className="text-xs text-ink font-medium line-clamp-2 leading-snug">
                      {meta.title || "Untitled"}
                    </p>
                    {meta.date_created && (
                      <p className="text-[10px] text-inkMuted code-font mt-1.5">
                        {meta.date_created.split("T")[0]}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
