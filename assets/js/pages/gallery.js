import { api, escapeHtml } from "../api.js";
import { pageHeaderHtml, spinnerHtml, errorHtml, emptyHtml } from "../ui.js";

export async function renderGalleryPage(main) {
  let active = true;
  let sketches = [];
  let activeIndex = null;

  function closeLightbox() {
    activeIndex = null;
    const lb = main.querySelector("[data-lightbox-root]");
    if (lb) lb.innerHTML = "";
    document.body.style.overflow = "";
  }

  function renderLightbox() {
    const lb = main.querySelector("[data-lightbox-root]");
    if (!lb) return;
    if (activeIndex === null || !sketches[activeIndex]) {
      closeLightbox();
      return;
    }
    const item = sketches[activeIndex];
    document.body.style.overflow = "hidden";
    lb.innerHTML = `
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Sketch full view"
        data-lightbox-backdrop
        class="modal-backdrop fixed inset-0 z-[60] backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        style="background-color: var(--bg-modal-backdrop)"
      >
        <button
          type="button"
          data-lightbox-close
          aria-label="Close lightbox"
          class="absolute top-6 right-6 w-11 h-11 rounded-full surface-panel text-ink hover:text-accentHover flex items-center justify-center text-xl cursor-pointer z-10"
        >
          ×
        </button>

        ${
          sketches.length > 1
            ? `<button
                type="button"
                data-lightbox-prev
                aria-label="Previous sketch"
                class="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full surface-panel text-ink hover:text-accentHover flex items-center justify-center text-lg cursor-pointer z-10"
              >←</button>
              <button
                type="button"
                data-lightbox-next
                aria-label="Next sketch"
                class="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full surface-panel text-ink hover:text-accentHover flex items-center justify-center text-lg cursor-pointer z-10"
              >→</button>`
            : ""
        }

        <div class="modal-content flex flex-col items-center gap-3 max-w-full" data-lightbox-content>
          <img
            src="${escapeHtml(item.img)}"
            alt="Sketch ${activeIndex + 1} full view"
            class="max-w-full max-h-[82vh] rounded-3xl surface-panel object-contain p-2"
          />
          <span class="px-4 py-1.5 rounded-full surface-panel text-xs text-inkSecondary code-font">
            ${activeIndex + 1} / ${sketches.length}
          </span>
        </div>
      </div>
    `;
  }

  const onKeyDown = (e) => {
    if (activeIndex === null) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") {
      activeIndex = (activeIndex + 1) % sketches.length;
      renderLightbox();
    }
    if (e.key === "ArrowLeft") {
      activeIndex = (activeIndex - 1 + sketches.length) % sketches.length;
      renderLightbox();
    }
  };
  document.addEventListener("keydown", onKeyDown);

  async function load() {
    const body = main.querySelector("[data-gallery-body]");
    body.innerHTML = spinnerHtml("Opening sketchbook");
    try {
      const res = await api.get("/sketch");
      if (!active) return;
      sketches = res?.data || [];
      if (!sketches.length) {
        body.innerHTML = emptyHtml("No sketches uploaded yet.");
        return;
      }
      body.innerHTML = `
        <div class="columns-2 sm:columns-3 lg:columns-4 xl:columns-5 gap-5 space-y-5 hero-enter-delay-1">
          ${sketches
            .map(
              (s, i) => `
            <button
              type="button"
              data-sketch-index="${i}"
              class="w-full rounded-2xl overflow-hidden surface-card surface-card-interactive break-inside-avoid block group cursor-pointer text-left p-2"
            >
              <div class="overflow-hidden rounded-xl bg-subtle">
                <img
                  src="${escapeHtml(s.thumb || s.img)}"
                  alt="Sketch ${i + 1}"
                  loading="lazy"
                  class="w-full group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>
              <div class="flex items-center justify-between px-2 pt-2 pb-0.5 text-[10px] text-inkMuted code-font">
                <span>PLATE ${String(i + 1).padStart(2, "0")}</span>
                <span class="opacity-0 group-hover:opacity-100 text-cyanAccent transition-opacity">View ↗</span>
              </div>
            </button>
          `
            )
            .join("")}
        </div>
      `;
    } catch (err) {
      if (!active) return;
      body.innerHTML = errorHtml(err.message, "data-retry-gallery");
    }
  }

  main.innerHTML = `
    <div class="min-h-screen pt-28 sm:pt-32 pb-24 px-5 sm:px-6 lg:px-10 relative">
      <div class="page-atmosphere" aria-hidden="true"></div>
      <div class="max-w-7xl mx-auto relative z-10">
        ${pageHeaderHtml({
          icon: "🎨",
          eyebrow: "Atelier",
          title: "Sketch Gallery",
          subtitle: "A collection of hand-drawn sketches, straight from the sketchbook.",
        })}
        <div data-gallery-body></div>
      </div>
      <div data-lightbox-root></div>
    </div>
  `;

  main.addEventListener("click", (e) => {
    const sketchBtn = e.target.closest("[data-sketch-index]");
    if (sketchBtn) {
      activeIndex = Number(sketchBtn.dataset.sketchIndex);
      renderLightbox();
      return;
    }
    if (e.target.closest("[data-lightbox-prev]")) {
      activeIndex = (activeIndex - 1 + sketches.length) % sketches.length;
      renderLightbox();
      return;
    }
    if (e.target.closest("[data-lightbox-next]")) {
      activeIndex = (activeIndex + 1) % sketches.length;
      renderLightbox();
      return;
    }
    if (
      e.target.closest("[data-lightbox-close]") ||
      e.target.matches("[data-lightbox-backdrop]")
    ) {
      closeLightbox();
      return;
    }
    if (e.target.closest("[data-retry-gallery]")) {
      load();
    }
  });

  load();

  return () => {
    active = false;
    document.removeEventListener("keydown", onKeyDown);
    document.body.style.overflow = "";
  };
}
