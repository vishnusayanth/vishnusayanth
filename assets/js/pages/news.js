import { api, escapeHtml, safeHref } from "../api.js";
import { pageHeaderHtml, spinnerHtml, errorHtml, emptyHtml } from "../ui.js";

export async function renderNewsPage(main) {
  let active = true;

  async function load() {
    const body = main.querySelector("[data-news-body]");
    body.innerHTML = spinnerHtml("Fetching headlines");
    try {
      const data = await api.get("/news");
      if (!active) return;
      const articles = data?.articles || [];
      if (!articles.length) {
        body.innerHTML = emptyHtml("No articles right now.");
        return;
      }
      const [leadArticle, ...restArticles] = articles;
      body.innerHTML = `
        <div class="space-y-8 hero-enter-delay-1">
          ${
            leadArticle
              ? `<a
                  href="${escapeHtml(safeHref(leadArticle.url))}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="grid lg:grid-cols-12 rounded-3xl overflow-hidden surface-card surface-card-interactive group"
                >
                  <div class="lg:col-span-7 overflow-hidden bg-subtle">
                    ${
                      leadArticle.image
                        ? `<img src="${escapeHtml(leadArticle.image)}" alt="${escapeHtml(leadArticle.title)}" class="w-full h-full min-h-[240px] max-h-[420px] object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />`
                        : '<div class="w-full h-full min-h-[240px] flex items-center justify-center text-5xl text-inkMuted">📰</div>'
                    }
                  </div>
                  <div class="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      <div class="flex items-center gap-2.5 mb-4">
                        <span class="px-3 py-1 rounded-full bg-accentSoft text-accentHover text-[11px] font-semibold code-font uppercase tracking-wider">Lead Story</span>
                        ${
                          leadArticle.publishedAt
                            ? `<span class="text-xs text-inkMuted code-font">${escapeHtml(new Date(leadArticle.publishedAt).toLocaleDateString())}</span>`
                            : ""
                        }
                      </div>
                      <h2 class="font-display text-2xl sm:text-3xl font-bold text-ink leading-snug mb-3 group-hover:text-accentHover transition-colors">
                        ${escapeHtml(leadArticle.title)}
                      </h2>
                      <p class="text-sm sm:text-base text-inkSecondary leading-relaxed line-clamp-4">
                        ${escapeHtml(leadArticle.description || "")}
                      </p>
                    </div>
                    <div class="flex items-center justify-between mt-6 pt-4 border-t border-hairline text-xs code-font">
                      <span class="text-ink font-medium truncate">${escapeHtml(leadArticle.source?.name || "Unknown")}</span>
                      <span class="text-cyanAccent group-hover:translate-x-0.5 transition-transform">Read article ↗</span>
                    </div>
                  </div>
                </a>`
              : ""
          }

          ${
            restArticles.length
              ? `<div class="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  ${restArticles
                    .map(
                      (a) => `
                    <a
                      href="${escapeHtml(safeHref(a.url))}"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="rounded-2xl overflow-hidden surface-card surface-card-interactive flex flex-col group"
                    >
                      <div class="overflow-hidden bg-subtle">
                        ${
                          a.image
                            ? `<img src="${escapeHtml(a.image)}" alt="${escapeHtml(a.title)}" loading="lazy" class="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-500 ease-out" />`
                            : '<div class="w-full aspect-video flex items-center justify-center text-4xl text-inkMuted">📰</div>'
                        }
                      </div>
                      <div class="p-5 flex flex-col flex-1">
                        <h3 class="font-display font-bold text-ink text-base leading-snug mb-2.5 line-clamp-3 group-hover:text-accentHover transition-colors">
                          ${escapeHtml(a.title)}
                        </h3>
                        <p class="text-xs text-inkSecondary leading-relaxed line-clamp-3 flex-1">
                          ${escapeHtml(a.description || "")}
                        </p>
                        <div class="flex items-center justify-between mt-4 pt-3 border-t border-hairline text-[11px] text-inkMuted code-font">
                          <span class="truncate">${escapeHtml(a.source?.name || "Unknown")}</span>
                          ${
                            a.publishedAt
                              ? `<span class="whitespace-nowrap ml-2">${escapeHtml(new Date(a.publishedAt).toLocaleDateString())}</span>`
                              : ""
                          }
                        </div>
                      </div>
                    </a>
                  `
                    )
                    .join("")}
                </div>`
              : ""
          }
        </div>
      `;
    } catch (err) {
      if (!active) return;
      body.innerHTML = errorHtml(err.message, "data-retry-news");
    }
  }

  main.innerHTML = `
    <div class="min-h-screen pt-28 sm:pt-32 pb-24 px-5 sm:px-6 lg:px-10 relative">
      <div class="page-atmosphere" aria-hidden="true"></div>
      <div class="max-w-7xl mx-auto relative z-10">
        ${pageHeaderHtml({
          icon: "📰",
          eyebrow: "Global Dispatch",
          title: "Top Headlines",
          subtitle: "Latest news from around the world via the GNews API.",
        })}
        <div data-news-body></div>
      </div>
    </div>
  `;

  main.addEventListener("click", (e) => {
    if (e.target.closest("[data-retry-news]")) load();
  });

  load();

  return () => {
    active = false;
  };
}
