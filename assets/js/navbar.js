import {
  getTheme,
  toggleTheme,
  onThemeChange,
  isSnowEnabled,
  toggleSnow,
  onSnowChange,
} from "./ui.js";

const NAV_LINKS = [
  { href: "/#about", label: "About", match: "/" },
  { href: "/movies", label: "Movies", match: "/movies" },
  { href: "/countries", label: "Countries", match: "/countries" },
  { href: "/news", label: "News", match: "/news" },
  { href: "/gallery", label: "Art", match: "/gallery" },
  { href: "/nasa", label: "NASA", match: "/nasa" },
];

function isActive(link, pathname) {
  if (link.match === "/") return false;
  return pathname === link.match || pathname.startsWith(`${link.match}/`);
}

function snowToggleHtml(enabled) {
  const label = enabled ? "Disable winter snow mode" : "Enable winter snow mode";
  return `
    <button
      type="button"
      data-action="toggle-snow"
      aria-pressed="${enabled ? "true" : "false"}"
      aria-label="${label}"
      title="${label}"
      class="w-10 h-10 rounded-full bg-surface border flex items-center justify-center transition-all cursor-pointer group ${
        enabled
          ? "border-hairlineStrong text-cyanAccent"
          : "border-hairline text-inkSecondary hover:text-ink hover:border-hairlineStrong"
      }"
    >
      <svg class="w-[18px] h-[18px] transition-transform duration-300 group-hover:rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" d="M12 2v20M4.93 7l14.14 10M19.07 7L4.93 17M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5M4.5 9.8L7.8 9.2l-.7-3.2M19.5 14.2l-3.3.6.7 3.2M19.5 9.8l-3.3-.6.7-3.2M4.5 14.2l3.3.6-.7 3.2" />
      </svg>
    </button>
  `;
}

function themeToggleHtml(theme) {
  const label = `Switch to ${theme === "dark" ? "light" : "dark"} mode`;
  return `
    <button
      type="button"
      data-action="toggle-theme"
      aria-label="${label}"
      title="${label}"
      class="w-10 h-10 rounded-full bg-surface border border-hairline flex items-center justify-center text-inkSecondary hover:text-ink hover:border-hairlineStrong transition-all cursor-pointer group"
    >
      ${
        theme === "dark"
          ? `<svg class="w-[18px] h-[18px] transition-transform duration-300 group-hover:rotate-45 text-amberAccent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.36 6.36l-1.41-1.41M7.05 7.05L5.64 5.64m12.72 0l-1.41 1.41M7.05 16.95l-1.41 1.41M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>`
          : `<svg class="w-[18px] h-[18px] transition-transform duration-300 group-hover:-rotate-12 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.35 15.35A8.5 8.5 0 018.65 3.65a8.5 8.5 0 1011.7 11.7z" />
            </svg>`
      }
    </button>
  `;
}

export function mountNavbar(container) {
  let open = false;
  let scrolled = false;
  let progress = 0;

  function render() {
    const pathname = window.location.pathname;
    const theme = getTheme();
    const snow = isSnowEnabled();

    container.innerHTML = `
      <header class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass-nav border-b border-hairline shadow-lg shadow-blue-950/20"
          : "bg-transparent border-b border-transparent"
      }">
        <div
          data-scroll-progress
          aria-hidden="true"
          class="absolute top-0 left-0 h-[2.5px] transition-[width] duration-150 ease-out"
          style="width: ${progress}%; background: linear-gradient(90deg, var(--accent-primary), var(--accent-cyan), var(--accent-violet))"
        ></div>

        <div data-nav-inner class="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 flex items-center justify-between transition-[height] duration-300 ${
          scrolled ? "h-16" : "h-20"
        }">
          <a href="/" data-spa-link class="flex items-center space-x-3 group">
            <div class="w-10 h-10 rounded-full p-0.5 bg-surface border border-hairline shadow-md shadow-blue-500/20 flex items-center justify-center transition-transform duration-500 group-hover:rotate-180 group-hover:scale-105">
              <svg class="w-full h-full" viewBox="0 0 512 512" aria-hidden="true">
                <circle style="fill:#F8FAFC" cx="256" cy="256" r="256" />
                <path style="fill:#1E293B" d="M255.437,512c-70.693,0-128-57.307-128-128s57.307-128,128-128s128-57.307,128-128 s-57.307-128-128-128H256c141.385,0,256,114.615,256,256S397.385,512,256,512H255.437z" />
                <circle style="fill:#F8FAFC" cx="256" cy="384" r="28.473" />
                <circle style="fill:#1E293B" cx="256" cy="139.4" r="28.473" />
              </svg>
            </div>
            <div>
              <span class="font-display font-bold text-lg tracking-tight text-ink block leading-tight">
                Vishnu Sayanth
              </span>
              <span class="text-[11px] text-accentHover code-font block tracking-tight">
                Be real, Be kind &amp; Be grateful.
              </span>
            </div>
          </a>

          <nav aria-label="Primary" class="hidden md:flex items-center gap-1 lg:gap-2">
            <div class="flex items-center gap-1 px-2 py-1.5 rounded-full bg-surface backdrop-blur-md border border-hairline mr-2">
              ${NAV_LINKS.map((link) => {
                const active = isActive(link, pathname);
                return `
                  <a href="${link.href}" data-spa-link class="relative px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                    active
                      ? "text-ink bg-accentSoft"
                      : "text-inkSecondary hover:text-ink hover:bg-subtle"
                  }">
                    ${link.label}
                    ${
                      active
                        ? '<span aria-hidden="true" class="absolute left-1/2 -translate-x-1/2 -bottom-[3px] w-5 h-[2px] rounded-full bg-gradient-to-r from-blue-400 via-cyan-400 to-violet-400"></span>'
                        : ""
                    }
                  </a>
                `;
              }).join("")}
            </div>
            ${snowToggleHtml(snow)}
            ${themeToggleHtml(theme)}
            <a href="/#contact" data-spa-link class="ml-1.5 px-4 py-2 rounded-full btn-primary text-sm font-medium inline-flex items-center gap-1.5">
              <span>Get in Touch</span>
              <span aria-hidden="true" class="text-xs">↗</span>
            </a>
          </nav>

          <div class="flex items-center gap-2 md:hidden">
            ${snowToggleHtml(snow)}
            ${themeToggleHtml(theme)}
            <button
              type="button"
              data-action="toggle-menu"
              class="w-10 h-10 rounded-full bg-surface border border-hairline text-inkSecondary hover:text-ink focus:outline-none flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Toggle menu"
              aria-expanded="${open ? "true" : "false"}"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                ${
                  open
                    ? '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />'
                    : '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7h16M4 12h16M4 17h16" />'
                }
              </svg>
            </button>
          </div>
        </div>

        ${
          open
            ? `<div class="md:hidden glass-nav border-b border-hairline px-6 py-5 space-y-1.5 chat-panel">
                ${NAV_LINKS.map((link) => {
                  const active = isActive(link, pathname);
                  return `
                    <a href="${link.href}" data-spa-link data-close-drawer class="flex items-center justify-between py-2.5 px-3.5 rounded-xl text-sm font-medium transition-colors ${
                      active
                        ? "bg-accentSoft text-accentHover"
                        : "text-inkSecondary hover:text-ink hover:bg-subtle"
                    }">
                      <span>${link.label}</span>
                      ${active ? '<span class="w-1.5 h-1.5 rounded-full bg-cyanAccent"></span>' : ""}
                    </a>
                  `;
                }).join("")}
                <div class="pt-2">
                  <a href="/#contact" data-spa-link data-close-drawer class="w-full py-2.5 px-4 rounded-xl btn-primary text-sm font-medium flex items-center justify-center gap-2">
                    <span>Get in Touch</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>`
            : ""
        }
      </header>
    `;
  }

  function updateScroll() {
    const scrollY = window.scrollY;
    const nextScrolled = scrollY > 18;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    progress = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;

    const bar = container.querySelector("[data-scroll-progress]");
    if (bar) bar.style.width = `${progress}%`;

    if (nextScrolled !== scrolled) {
      scrolled = nextScrolled;
      const header = container.querySelector("header");
      const inner = container.querySelector("[data-nav-inner]");
      if (header) {
        header.classList.toggle("glass-nav", scrolled);
        header.classList.toggle("border-hairline", scrolled);
        header.classList.toggle("shadow-lg", scrolled);
        header.classList.toggle("shadow-blue-950/20", scrolled);
        header.classList.toggle("bg-transparent", !scrolled);
        header.classList.toggle("border-transparent", !scrolled);
      }
      if (inner) {
        inner.classList.toggle("h-16", scrolled);
        inner.classList.toggle("h-20", !scrolled);
      }
    }
  }

  container.addEventListener("click", (e) => {
    const actionBtn = e.target.closest("[data-action]");
    if (actionBtn) {
      const action = actionBtn.dataset.action;
      if (action === "toggle-theme") {
        toggleTheme();
        return;
      }
      if (action === "toggle-snow") {
        toggleSnow();
        return;
      }
      if (action === "toggle-menu") {
        open = !open;
        render();
        return;
      }
    }
    if (e.target.closest("[data-close-drawer]") || (open && e.target.closest("[data-spa-link]"))) {
      open = false;
      render();
    }
  });

  render();
  updateScroll();

  window.addEventListener("scroll", updateScroll, { passive: true });
  const offTheme = onThemeChange(render);
  const offSnow = onSnowChange(render);

  return {
    refresh: () => {
      open = false;
      render();
      updateScroll();
    },
    destroy: () => {
      window.removeEventListener("scroll", updateScroll);
      offTheme();
      offSnow();
    },
  };
}
