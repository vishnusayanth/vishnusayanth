"use client";

import { Suspense } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useApiGet } from "@/lib/useApiGet";
import { Spinner, ErrorMessage } from "@/components/Feedback";

function CountryDetail() {
  const { id } = useParams();
  const { data: res, loading, error, reload } = useApiGet(`/country/${id}`);
  const data = res?.data || null;

  return (
    <main className="min-h-screen pt-28 sm:pt-32 pb-24 px-5 sm:px-6 lg:px-10 relative">
      <div className="page-atmosphere" aria-hidden="true" />
      <div className="max-w-6xl mx-auto relative z-10">
        <Link
          href="/countries"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full btn-secondary text-xs font-medium mb-8"
        >
          <span>←</span>
          <span>Back to countries</span>
        </Link>

        {loading ? (
          <Spinner label="Loading country" />
        ) : error ? (
          <ErrorMessage message={error} onRetry={() => reload()} />
        ) : data ? (
          <div className="hero-enter">
            <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={data.country.flag?.shiny || data.country.flag?.flat}
                alt={`${data.country.name} flag`}
                className="w-20 h-20 rounded-2xl object-cover bg-subtle border border-hairline shadow-md"
              />
              <div>
                <p className="text-xs text-cyanAccent code-font uppercase tracking-[0.18em] mb-1">
                  {data.country.iso_code} · {data.country.continent}
                </p>
                <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-ink">
                  {data.country.name}
                </h1>
              </div>
            </div>

            {data.country.map_url && (
              <div className="rounded-3xl overflow-hidden surface-card mb-8">
                <iframe
                  src={data.country.map_url}
                  title={`Map of ${data.country.name}`}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-72 sm:h-96 border-0"
                />
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              <div className="p-6 sm:p-7 rounded-3xl surface-card">
                <h3 className="font-display text-xl font-bold text-ink mb-5">
                  Facts
                </h3>
                <ul className="space-y-3 text-sm code-font">
                  {[
                    ["capital", data.country.capital],
                    ["nationality", data.country.nationality],
                    [
                      "currency",
                      `${data.country.currency_code} — ${data.country.currency_name}`,
                    ],
                    [
                      "dial code",
                      data.country.country_code
                        ? `+${data.country.country_code}`
                        : null,
                    ],
                  ]
                    .filter(([, v]) => v)
                    .map(([k, v]) => (
                      <li
                        key={k}
                        className="flex justify-between gap-4 pb-3 border-b border-hairline last:border-b-0 last:pb-0"
                      >
                        <span className="text-inkMuted uppercase text-xs">{k}</span>
                        <span className="text-ink text-right">{v}</span>
                      </li>
                    ))}
                </ul>
              </div>

              <div className="p-6 sm:p-7 rounded-3xl surface-card">
                <h3 className="font-display text-xl font-bold text-ink mb-4">
                  Languages
                </h3>
                <div className="flex flex-wrap gap-2">
                  {data.languages?.length ? (
                    data.languages.map((lang) => (
                      <span
                        key={lang}
                        className="px-3 py-1.5 rounded-full bg-violetSoft text-xs text-violetAccent font-medium code-font"
                      >
                        {lang}
                      </span>
                    ))
                  ) : (
                    <span className="text-sm text-inkMuted">—</span>
                  )}
                </div>

                <h3 className="font-display text-xl font-bold text-ink mt-7 mb-4">
                  Timezones
                </h3>
                <div className="flex flex-wrap gap-2">
                  {data.timezones?.length ? (
                    data.timezones.map((tz, i) => (
                      <span
                        key={i}
                        className="px-3 py-1.5 rounded-full bg-subtle border border-hairline text-xs text-inkSecondary code-font"
                      >
                        {tz.zoneName || tz}
                      </span>
                    ))
                  ) : (
                    <span className="text-sm text-inkMuted">—</span>
                  )}
                </div>
              </div>
            </div>

            {data.states?.length > 0 && (
              <div className="p-6 sm:p-7 rounded-3xl surface-card">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-display text-xl font-bold text-ink">
                    States / Provinces
                  </h3>
                  <span className="px-3 py-1 rounded-full bg-subtle text-xs text-inkMuted code-font">
                    {data.states.length}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
                  {data.states.map((s) => (
                    <div
                      key={s.id}
                      className={`px-3 py-2 rounded-xl text-xs code-font ${
                        s.capital_state
                          ? "bg-accentSoft text-accentHover font-semibold"
                          : "bg-subtle border border-hairline text-inkSecondary"
                      }`}
                    >
                      {s.name}
                      {s.capital_state && " ★"}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : null}
      </div>
    </main>
  );
}

export default function CountryDetailPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen pt-28 pb-24 px-6">
          <Spinner label="Loading country" />
        </main>
      }
    >
      <CountryDetail />
    </Suspense>
  );
}
