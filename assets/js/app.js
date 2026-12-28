import { api } from "./api.js";
import {
  applyTheme,
  applySnowMode,
  mountParticleCanvas,
  mountSnowCanvas,
  initSpotlights,
} from "./ui.js";
import { mountNavbar } from "./navbar.js";
import { mountChatWidget, mountFloatingWidgets } from "./widgets.js";
import { renderHomePage } from "./pages/home.js";
import { renderCountriesPage, renderCountryDetailPage } from "./pages/countries.js";
import { renderGalleryPage } from "./pages/gallery.js";
import { renderMoviesPage } from "./pages/movies.js";
import { renderNasaPage } from "./pages/nasa.js";
import { renderNewsPage } from "./pages/news.js";

function renderMaintenanceMode(root) {
  root.removeAttribute("aria-busy");
  root.innerHTML = `
    <div class="min-h-screen flex items-center justify-center p-6 bg-[#0f1629] text-[#f1f5ff]">
      <div class="text-center px-8 py-10 max-w-[420px] w-full rounded-[20px] border border-[rgba(148,180,255,0.18)] bg-[#17213b] shadow-[0_24px_60px_-16px_rgba(5,10,26,0.7)]">
        <h1 class="m-0 mb-3 text-[1.75rem] font-bold tracking-[-0.02em]">
          Maintenance Mode
        </h1>
        <p class="m-0 text-[#b7c4e0] leading-[1.6]">
          This site is currently disabled. Please check back later.
        </p>
      </div>
    </div>
  `;
}

async function checkDisabled() {
  try {
    const res = await api.get("/is_disabled");
    return res?.data === true;
  } catch {
    // Fail open if backend is unreachable (matches previous SSR behavior)
    return false;
  }
}

async function boot() {
  applyTheme();
  applySnowMode();

  const root = document.getElementById("app-root");
  if (!root) return;

  const disabled = await checkDisabled();
  if (disabled) {
    renderMaintenanceMode(root);
    return;
  }

  root.removeAttribute("aria-busy");
  root.className = "";
  root.innerHTML = `
    <div id="particle-canvas-root"></div>
    <div class="relative z-10">
      <div id="navbar-root"></div>
      <main id="page-root"></main>
    </div>
    <div id="chat-widget-root"></div>
    <div id="floating-widgets-root"></div>
    <div id="snow-canvas-root"></div>
  `;

  mountParticleCanvas(document.getElementById("particle-canvas-root"));
  mountSnowCanvas(document.getElementById("snow-canvas-root"));
  initSpotlights(document);

  const navbar = mountNavbar(document.getElementById("navbar-root"));
  mountChatWidget(document.getElementById("chat-widget-root"));
  mountFloatingWidgets(document.getElementById("floating-widgets-root"));

  let pageRoot = document.getElementById("page-root");
  let currentCleanup = null;

  async function renderRoute() {
    if (typeof currentCleanup === "function") {
      currentCleanup();
      currentCleanup = null;
    }

    const pathname = window.location.pathname.replace(/\/+$/, "") || "/";
    const hash = window.location.hash;

    // Replace pageRoot with a fresh clone to clear any page-scoped event listeners cleanly
    const freshMain = pageRoot.cloneNode(false);
    pageRoot.parentNode.replaceChild(freshMain, pageRoot);
    pageRoot = freshMain;
    const activeMain = pageRoot;

    navbar.refresh();

    if (pathname === "/" || pathname === "/index.html") {
      document.title = "Vishnu Sayanth";
      currentCleanup = await renderHomePage(activeMain, hash);
    } else if (pathname === "/countries") {
      document.title = "Country Explorer · Vishnu Sayanth";
      currentCleanup = await renderCountriesPage(activeMain);
    } else if (pathname.startsWith("/countries/")) {
      const id = decodeURIComponent(pathname.slice("/countries/".length));
      document.title = "Country Details · Vishnu Sayanth";
      currentCleanup = await renderCountryDetailPage(activeMain, id);
    } else if (pathname === "/gallery") {
      document.title = "Sketch Gallery · Vishnu Sayanth";
      currentCleanup = await renderGalleryPage(activeMain);
    } else if (pathname === "/movies") {
      document.title = "Movie Database · Vishnu Sayanth";
      currentCleanup = renderMoviesPage(activeMain);
    } else if (pathname === "/nasa") {
      document.title = "NASA Explorer · Vishnu Sayanth";
      currentCleanup = renderNasaPage(activeMain);
    } else if (pathname === "/news") {
      document.title = "Top Headlines · Vishnu Sayanth";
      currentCleanup = await renderNewsPage(activeMain);
    } else {
      document.title = "Vishnu Sayanth";
      currentCleanup = await renderHomePage(activeMain, hash);
    }
  }

  function navigate(href) {
    const url = new URL(href, window.location.origin);
    const samePath =
      (url.pathname.replace(/\/+$/, "") || "/") ===
      (window.location.pathname.replace(/\/+$/, "") || "/");

    if (samePath && url.hash) {
      history.pushState(null, "", url.pathname + url.hash);
      const target = document.getElementById(url.hash.replace(/^#/, ""));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }

    history.pushState(null, "", url.pathname + url.search + url.hash);
    if (!url.hash) window.scrollTo({ top: 0, behavior: "instant" });
    renderRoute();
  }

  // Intercept internal SPA links
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[data-spa-link]");
    if (!link) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const href = link.getAttribute("href");
    if (!href || href.startsWith("http://") || href.startsWith("https://")) return;
    e.preventDefault();
    navigate(href);
  });

  window.addEventListener("popstate", () => {
    renderRoute();
  });

  await renderRoute();
}

boot();
