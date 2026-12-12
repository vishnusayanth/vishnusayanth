"use client";

import { useApiGet } from "@/lib/useApiGet";
import PageHeader from "@/components/PageHeader";
import { Spinner, ErrorMessage, EmptyState } from "@/components/Feedback";

export default function NewsPage() {
  const { data, loading, error, reload } = useApiGet("/news");

  const articles = data?.articles || [];
  const [leadArticle, ...restArticles] = articles;

  return (
    <main className="min-h-screen pt-28 sm:pt-32 pb-24 px-5 sm:px-6 lg:px-10 relative">
      <div className="page-atmosphere" aria-hidden="true" />
      <div className="max-w-7xl mx-auto relative z-10">
        <PageHeader
          icon="📰"
          eyebrow="Global Dispatch"
          title="Top Headlines"
          subtitle="Latest news from around the world via the GNews API."
        />

        {loading ? (
          <Spinner label="Fetching headlines" />
        ) : error ? (
          <ErrorMessage message={error} onRetry={() => reload()} />
        ) : !articles.length ? (
          <EmptyState message="No articles right now." />
        ) : (
          <div className="space-y-8 hero-enter-delay-1">
            {/* Lead Editorial Story */}
            {leadArticle && (
              <a
                href={leadArticle.url}
                target="_blank"
                rel="noopener noreferrer"
                className="grid lg:grid-cols-12 rounded-3xl overflow-hidden surface-card surface-card-interactive group"
              >
                <div className="lg:col-span-7 overflow-hidden bg-subtle">
                  {leadArticle.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={leadArticle.image}
                      alt={leadArticle.title}
                      className="w-full h-full min-h-[240px] max-h-[420px] object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  ) : (
                    <div className="w-full h-full min-h-[240px] flex items-center justify-center text-5xl text-inkMuted">
                      📰
                    </div>
                  )}
                </div>
                <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2.5 mb-4">
                      <span className="px-3 py-1 rounded-full bg-accentSoft text-accentHover text-[11px] font-semibold code-font uppercase tracking-wider">
                        Lead Story
                      </span>
                      {leadArticle.publishedAt && (
                        <span className="text-xs text-inkMuted code-font">
                          {new Date(leadArticle.publishedAt).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink leading-snug mb-3 group-hover:text-accentHover transition-colors">
                      {leadArticle.title}
                    </h2>
                    <p className="text-sm sm:text-base text-inkSecondary leading-relaxed line-clamp-4">
                      {leadArticle.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-hairline text-xs code-font">
                    <span className="text-ink font-medium truncate">
                      {leadArticle.source?.name || "Unknown"}
                    </span>
                    <span className="text-cyanAccent group-hover:translate-x-0.5 transition-transform">
                      Read article ↗
                    </span>
                  </div>
                </div>
              </a>
            )}

            {/* Magazine Grid */}
            {restArticles.length > 0 && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {restArticles.map((a, i) => (
                  <a
                    key={a.url || i}
                    href={a.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-2xl overflow-hidden surface-card surface-card-interactive flex flex-col group"
                  >
                    <div className="overflow-hidden bg-subtle">
                      {a.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={a.image}
                          alt={a.title}
                          loading="lazy"
                          className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                        />
                      ) : (
                        <div className="w-full aspect-video flex items-center justify-center text-4xl text-inkMuted">
                          📰
                        </div>
                      )}
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="font-display font-bold text-ink text-base leading-snug mb-2.5 line-clamp-3 group-hover:text-accentHover transition-colors">
                        {a.title}
                      </h3>
                      <p className="text-xs text-inkSecondary leading-relaxed line-clamp-3 flex-1">
                        {a.description}
                      </p>
                      <div className="flex items-center justify-between mt-4 pt-3 border-t border-hairline text-[11px] text-inkMuted code-font">
                        <span className="truncate">{a.source?.name || "Unknown"}</span>
                        {a.publishedAt && (
                          <span className="whitespace-nowrap ml-2">
                            {new Date(a.publishedAt).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
