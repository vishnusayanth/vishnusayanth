"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useApiGet } from "@/lib/useApiGet";
import PageHeader from "@/components/PageHeader";
import { Spinner, ErrorMessage, EmptyState } from "@/components/Feedback";

export default function CountriesPage() {
  const { data: res, loading, error, reload } = useApiGet("/country");
  const countries = useMemo(() => res?.data || [], [res]);
  const [search, setSearch] = useState("");
  const [continent, setContinent] = useState("All");

  const continents = useMemo(
    () =>
      ["All", ...new Set((countries || []).map((c) => c.continent))].sort(
        (a, b) => (a === "All" ? -1 : b === "All" ? 1 : a.localeCompare(b))
      ),
    [countries]
  );

  const filtered = useMemo(
    () =>
      (countries || []).filter(
        (c) =>
          (continent === "All" || c.continent === continent) &&
          c.name.toLowerCase().includes(search.toLowerCase())
      ),
    [countries, search, continent]
  );

  return (
    <main className="min-h-screen pt-28 sm:pt-32 pb-24 px-5 sm:px-6 lg:px-10 relative">
      <div className="page-atmosphere" aria-hidden="true" />
      <div className="max-w-7xl mx-auto relative z-10">
        <PageHeader
          icon="🌍"
          eyebrow="World Atlas"
          title="Country Explorer"
          subtitle="Browse every country — flags, capitals, currencies, languages and timezones."
        />

        <div className="max-w-3xl mx-auto mb-10 space-y-4 hero-enter-delay-1">
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search countries…"
              className="sm:w-96 px-5 py-3 rounded-full editorial-input text-sm"
            />
            <select
              aria-label="Filter by continent"
              value={continent}
              onChange={(e) => setContinent(e.target.value)}
              className="sm:hidden px-5 py-3 rounded-full editorial-input text-sm"
            >
              {continents.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {continents.length > 1 && (
            <div className="hidden sm:flex flex-wrap justify-center gap-2">
              {continents.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setContinent(c)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    continent === c
                      ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm"
                      : "bg-surface border border-hairline text-inkSecondary hover:text-ink hover:border-hairlineStrong"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          )}
        </div>

        {loading ? (
          <Spinner label="Loading countries" />
        ) : error ? (
          <ErrorMessage message={error} onRetry={() => reload()} />
        ) : filtered.length === 0 ? (
          <EmptyState message="No countries match your search." />
        ) : (
          <>
            <p className="text-xs text-inkMuted code-font mb-6 text-center uppercase tracking-widest">
              {filtered.length} countries
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map((c) => (
                <Link
                  key={c.id}
                  href={`/countries/${c.id}`}
                  className="p-5 rounded-2xl surface-card surface-card-interactive flex items-center gap-4 group"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={c.flag?.flat}
                    alt={`${c.name} flag`}
                    loading="lazy"
                    className="w-12 h-12 rounded-xl object-cover bg-subtle border border-hairline shrink-0 transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display font-bold text-base text-ink truncate group-hover:text-accentHover transition-colors">
                        {c.name}
                      </h3>
                      <span className="text-xs text-inkMuted group-hover:text-cyanAccent transition-transform group-hover:translate-x-0.5 shrink-0">
                        →
                      </span>
                    </div>
                    <p className="text-xs text-inkMuted code-font truncate mt-0.5">
                      {c.capital} · {c.continent}
                    </p>
                    <p className="text-xs text-inkSecondary code-font truncate mt-0.5">
                      {c.currency_code} — {c.currency_name}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
