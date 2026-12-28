import { api, staticAsset, escapeHtml, safeHref } from "../api.js";
import { spinnerHtml, sectionHeadingHtml, initReveals } from "../ui.js";

const SKILL_GROUPS = [
  { key: "Primary skills", icon: "★", accent: "blue" },
  { key: "Database & Backend", icon: "▣", accent: "violet" },
  { key: "Front End Development", icon: "◈", accent: "emerald" },
  { key: "Cloud & DevOps", icon: "☁", accent: "cyan" },
  { key: "Development Tools", icon: "⌘", accent: "violet" },
  { key: "Soft Skills", icon: "❖", accent: "emerald" },
];

const SKILL_ACCENT_STYLES = {
  blue: "bg-accentSoft text-accentHover",
  violet: "bg-violetSoft text-violetAccent",
  emerald: "bg-emeraldSoft text-emeraldAccent",
  cyan: "bg-cyanSoft text-cyanAccent",
};

const EXPERIENCE_MARKERS = ["bg-accent", "bg-violetAccent", "bg-cyanAccent", "bg-emeraldAccent"];
const EXPERIENCE_DURATION_STYLES = [
  "bg-accentSoft text-accentHover",
  "bg-violetSoft text-violetAccent",
  "bg-cyanSoft text-cyanAccent",
  "bg-emeraldSoft text-emeraldAccent",
];

const CARD_ACCENTS = [
  { badge: "bg-accentSoft text-accentHover", hoverTitle: "group-hover:text-accentHover" },
  { badge: "bg-violetSoft text-violetAccent", hoverTitle: "group-hover:text-violetAccent" },
  { badge: "bg-cyanSoft text-cyanAccent", hoverTitle: "group-hover:text-cyanAccent" },
];

function heroAtmosphereHtml() {
  return `
    <div
      data-hero-atmosphere
      aria-hidden="true"
      class="absolute inset-0 overflow-hidden pointer-events-none select-none z-0"
      style="--px: 0px; --py: 0px"
    >
      <div
        class="absolute -top-28 -left-24 w-[38rem] h-[38rem] rounded-full blur-3xl opacity-85 animate-aurora-drift"
        style="background: radial-gradient(circle, rgba(59, 130, 246, 0.28) 0%, rgba(34, 211, 238, 0.1) 45%, transparent 72%)"
      ></div>
      <div
        class="absolute top-6 -right-24 w-[40rem] h-[40rem] rounded-full blur-3xl opacity-80 animate-aurora-drift"
        style="animation-delay: -5s; background: radial-gradient(circle, rgba(139, 92, 246, 0.26) 0%, rgba(99, 102, 241, 0.12) 48%, transparent 72%)"
      ></div>
      <div
        class="absolute -bottom-24 left-1/3 w-[32rem] h-[32rem] rounded-full blur-3xl opacity-70 animate-aurora-drift"
        style="animation-delay: -9s; background: radial-gradient(circle, rgba(16, 185, 129, 0.16) 0%, rgba(34, 211, 238, 0.12) 45%, transparent 72%)"
      ></div>

      <svg viewBox="0 0 1440 820" fill="none" preserveAspectRatio="xMidYMid slice" class="absolute inset-0 w-full h-full">
        <defs>
          <linearGradient id="auroraStroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.45" />
            <stop offset="48%" stop-color="#22d3ee" stop-opacity="0.4" />
            <stop offset="100%" stop-color="#8b5cf6" stop-opacity="0.45" />
          </linearGradient>
          <linearGradient id="waveFillA" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.14" />
            <stop offset="100%" stop-color="#0f1629" stop-opacity="0" />
          </linearGradient>
          <linearGradient id="waveFillB" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#8b5cf6" stop-opacity="0.12" />
            <stop offset="100%" stop-color="#0f1629" stop-opacity="0" />
          </linearGradient>
          <filter id="softGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g class="hidden lg:block" style="transform: translate3d(calc(var(--px) * 0.5), calc(var(--py) * 0.5), 0); transition: transform 0.55s ease-out">
          <ellipse cx="1105" cy="315" rx="330" ry="145" transform="rotate(-16 1105 315)" stroke="url(#auroraStroke)" stroke-width="1.4" stroke-dasharray="8 12" class="animate-dash-flow" />
          <ellipse cx="1105" cy="315" rx="245" ry="108" transform="rotate(20 1105 315)" stroke="url(#auroraStroke)" stroke-width="1" stroke-opacity="0.65" stroke-dasharray="4 10" class="animate-dash-flow" />
          <circle cx="1325" cy="210" r="5" fill="#22d3ee" filter="url(#softGlow)" class="animate-float-gentle" />
          <circle cx="1275" cy="455" r="5.5" fill="#8b5cf6" filter="url(#softGlow)" class="animate-float-reverse" />
          <circle cx="915" cy="148" r="4" fill="#34d399" filter="url(#softGlow)" class="animate-float-gentle" />
          <rect x="1340" y="365" width="9" height="9" rx="2" transform="rotate(45 1344 369)" stroke="#60a5fa" stroke-width="1.5" class="animate-float-reverse" />
          <rect x="895" y="470" width="8" height="8" rx="2" transform="rotate(45 899 474)" stroke="#a78bfa" stroke-width="1.5" class="animate-float-gentle" />
        </g>

        <path d="M0 645 Q 260 540 540 615 T 1040 570 T 1440 620 L 1440 820 L 0 820 Z" fill="url(#waveFillB)" />
        <path d="M0 695 Q 340 610 680 670 T 1200 625 T 1440 680 L 1440 820 L 0 820 Z" fill="url(#waveFillA)" />
        <path d="M0 695 Q 340 610 680 670 T 1200 625 T 1440 680" stroke="url(#auroraStroke)" stroke-width="1.35" stroke-dasharray="10 14" class="animate-dash-flow" fill="none" />
      </svg>
    </div>
  `;
}

function renderProjectsGrid(projects, showAll) {
  const displayed = showAll ? projects : projects.slice(0, 6);
  return `
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      ${displayed
        .map((project, i) => {
          const accent = CARD_ACCENTS[i % CARD_ACCENTS.length];
          const delay = Math.min((i % 3) * 75, 220);
          return `
            <div class="reveal-item" data-visible="true" style="transition-delay: ${delay}ms">
              <div
                role="button"
                tabindex="0"
                aria-haspopup="dialog"
                aria-label="View details for ${escapeHtml(project.title)}"
                data-project-index="${i}"
                class="spotlight-card surface-card surface-card-interactive h-full p-6 sm:p-7 rounded-3xl flex flex-col justify-between group cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <div>
                  <div class="flex items-start justify-between gap-3 mb-5">
                    <div class="flex items-center gap-3">
                      <div class="w-11 h-11 rounded-2xl flex items-center justify-center font-display text-xl font-bold transition-transform duration-300 group-hover:scale-110 ${accent.badge}">
                        ${escapeHtml((project.title || "?").charAt(0))}
                      </div>
                      <span class="code-font text-[11px] text-inkMuted">
                        ${String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <span class="text-[11px] text-inkMuted code-font text-right leading-snug max-w-[55%]">
                      ${escapeHtml(project.role || "")}
                    </span>
                  </div>

                  <h3 class="font-display text-xl sm:text-2xl font-bold text-ink mb-3 transition-colors flex items-start justify-between gap-2 leading-snug ${accent.hoverTitle}">
                    <span>${escapeHtml(project.title)}</span>
                    <span class="text-xs text-inkMuted group-hover:text-cyanAccent transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 code-font shrink-0 mt-1.5">↗</span>
                  </h3>

                  <p class="text-sm text-inkSecondary mb-6 leading-relaxed line-clamp-4">
                    ${escapeHtml(project.description)}
                  </p>
                </div>

                <div class="pt-4 border-t border-hairline flex flex-wrap gap-1.5">
                  ${(project.technologies || [])
                    .map(
                      (t) =>
                        `<span class="px-2.5 py-1 rounded-lg bg-subtle text-[11px] text-inkSecondary code-font">${escapeHtml(
                          t
                        )}</span>`
                    )
                    .join("")}
                </div>
              </div>
            </div>
          `;
        })
        .join("")}
    </div>
    ${
      projects.length > 6
        ? `<div class="mt-12 text-center">
            <button
              type="button"
              data-toggle-projects
              class="px-7 py-3 rounded-full btn-secondary text-sm font-medium inline-flex items-center gap-2.5 cursor-pointer"
            >
              <span>${showAll ? "Show Less" : `Show All Projects (${projects.length})`}</span>
              <span class="text-xs code-font text-cyanAccent">${showAll ? "↑" : "↓"}</span>
            </button>
          </div>`
        : ""
    }
  `;
}

function projectModalHtml(project) {
  const linkUrl = project.link || project.url;
  return `
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      data-project-modal
      class="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 backdrop-blur-md"
      style="background-color: var(--bg-modal-backdrop)"
    >
      <div
        data-project-modal-card
        class="modal-content relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-[2rem] surface-panel p-6 sm:p-9 text-left my-auto"
      >
        <button
          type="button"
          data-close-project-modal
          aria-label="Close project details"
          class="absolute top-6 right-6 w-10 h-10 rounded-full bg-subtle hover:bg-surfaceHover border border-hairline flex items-center justify-center text-inkSecondary hover:text-ink transition-colors focus:outline-none cursor-pointer"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div class="flex items-start gap-4 mb-6 pr-12">
          <div class="w-14 h-14 rounded-2xl bg-accentSoft border border-hairlineStrong text-accentHover flex items-center justify-center font-display text-2xl font-bold shrink-0">
            ${escapeHtml((project.title || "?").charAt(0))}
          </div>
          <div>
            <h3 id="project-modal-title" class="font-display text-2xl sm:text-3xl font-bold text-ink tracking-tight">
              ${escapeHtml(project.title)}
            </h3>
            ${
              project.role
                ? `<div class="mt-2 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accentSoft text-accentHover text-xs code-font">
                    <span>Role:</span>
                    <span class="font-semibold">${escapeHtml(project.role)}</span>
                  </div>`
                : ""
            }
          </div>
        </div>

        <div class="space-y-6 text-inkSecondary text-base leading-relaxed border-t border-hairline pt-6">
          <div>
            <h4 class="text-[11px] uppercase tracking-[0.18em] text-inkMuted code-font mb-2.5">Project Overview</h4>
            <p class="whitespace-pre-line text-inkSecondary leading-[1.8] text-sm sm:text-base">
              ${escapeHtml(project.description)}
            </p>
          </div>

          ${
            project.technologies?.length
              ? `<div>
                  <h4 class="text-[11px] uppercase tracking-[0.18em] text-inkMuted code-font mb-3">
                    Technologies &amp; Tools (${project.technologies.length})
                  </h4>
                  <div class="flex flex-wrap gap-2">
                    ${project.technologies
                      .map(
                        (t) =>
                          `<span class="px-3 py-1.5 rounded-xl bg-subtle border border-hairline text-xs text-ink code-font inline-flex items-center gap-2">
                            <span class="w-1.5 h-1.5 rounded-full bg-cyanAccent"></span>
                            <span class="capitalize">${escapeHtml(t)}</span>
                          </span>`
                      )
                      .join("")}
                  </div>
                </div>`
              : ""
          }

          ${
            linkUrl || project.github
              ? `<div class="pt-2 flex flex-wrap gap-3">
                  ${
                    linkUrl
                      ? `<a href="${escapeHtml(safeHref(linkUrl))}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-2.5 rounded-full btn-primary font-medium text-sm">
                          <span>Visit Project</span>
                          <span>↗</span>
                        </a>`
                      : ""
                  }
                  ${
                    project.github
                      ? `<a href="${escapeHtml(safeHref(project.github))}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-2.5 rounded-full btn-secondary font-medium text-sm">
                          <span>GitHub</span>
                          <span>↗</span>
                        </a>`
                      : ""
                  }
                </div>`
              : ""
          }
        </div>
      </div>
    </div>
  `;
}

export async function renderHomePage(main, hash) {
  let active = true;
  let revealCleanup = () => {};
  let parallaxCleanup = () => {};
  let modalKeyCleanup = () => {};
  let showAllProjects = false;

  main.innerHTML = `
    <div class="relative overflow-x-clip">
      <div class="min-h-screen pt-28 flex items-center justify-center">
        ${spinnerHtml("Loading portfolio")}
      </div>
    </div>
  `;

  let resume = null;
  try {
    const resumeRes = await api.get("/resume");
    resume = resumeRes?.data || null;
  } catch {
    resume = null;
  }

  if (!active) return () => {};

  const info = resume?.personal_info || {};
  const name = info.name || "Vishnu Sayanth";
  const yoe = info.yoe ?? "";
  const skills = resume?.skills || {};
  const experience = resume?.experience || [];
  const projects = resume?.projects || [];

  const stats = [
    {
      index: "01",
      value: `${yoe}+`,
      label: "Years in Software Development",
      accent: "text-ink",
      bar: "from-blue-400 to-cyan-400",
    },
    {
      index: "02",
      value: `${projects.length + 7}+`,
      label: "Products Shipped",
      accent: "text-accentHover",
      bar: "from-blue-500 to-indigo-500",
    },
    {
      index: "03",
      value: "99.9%",
      label: "Uptime Architected",
      accent: "text-violetAccent",
      bar: "from-indigo-400 to-violet-500",
    },
    {
      index: "04",
      value: "Zero",
      label: "Critical Incidents",
      accent: "text-emeraldAccent",
      bar: "from-cyan-400 to-emerald-400",
    },
  ];

  main.innerHTML = `
    <div class="relative overflow-x-clip">
      <!-- Hero -->
      <section id="hero" class="min-h-screen relative flex items-center pt-28 pb-16 sm:pt-32 sm:pb-20 px-5 sm:px-6 lg:px-10 overflow-hidden">
        ${heroAtmosphereHtml()}

        <div class="max-w-6xl mx-auto relative z-10 w-full">
          <div class="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div class="lg:col-span-7 text-center lg:text-left order-2 lg:order-1">
              <div class="hero-enter inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-accentSoft border border-hairlineStrong text-xs code-font text-accentHover mb-7">
                <span class="relative flex h-2 w-2 shrink-0">
                  <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyanAccent opacity-75"></span>
                  <span class="relative inline-flex rounded-full h-2 w-2 bg-cyanAccent"></span>
                </span>
                <span class="tracking-wide">Available for high-impact engineering roles &amp; advisory</span>
              </div>

              <h1 class="hero-enter-delay-1 font-display text-4xl sm:text-6xl xl:text-[4.4rem] font-bold tracking-[-0.03em] text-ink leading-[1.05] mb-7">
                <span class="gradient-text-animated">Architecting</span> Robust Systems &amp; Apps.
              </h1>

              <p class="hero-enter-delay-2 text-base sm:text-lg text-inkSecondary max-w-2xl mx-auto lg:mx-0 mb-10 leading-[1.75]">
                Hey there! Let’s skip the usual clichés. I build software — from the first scribble on a whiteboard to watching pods behave (or misbehave) in a Kubernetes cluster. Whether it's planning, designing, coding, deploying, or leading any phase in between, I get things done. I care about writing clean, maintainable code and building systems that actually scale. If something's broken, I’m usually already fixing it.
              </p>

              <div class="hero-enter-delay-3 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <a href="/#projects" data-spa-link class="w-full sm:w-auto px-8 py-3.5 rounded-full btn-primary font-medium text-sm inline-flex items-center justify-center gap-2.5">
                  <span>Explore Projects</span>
                  <span aria-hidden="true" class="text-base leading-none">↓</span>
                </a>
                <a href="/#contact" data-spa-link class="w-full sm:w-auto px-7 py-3.5 rounded-full btn-secondary font-medium text-sm inline-flex items-center justify-center gap-2">
                  <span>Start a Conversation</span>
                  <span aria-hidden="true" class="text-xs text-cyanAccent">↗</span>
                </a>
              </div>
            </div>

            <div class="lg:col-span-5 flex flex-col items-center lg:items-end order-1 lg:order-2 hero-enter-delay-1">
              <div class="relative group">
                <div
                  aria-hidden="true"
                  class="absolute -inset-6 rounded-[2.6rem] opacity-70 blur-2xl pointer-events-none transition-opacity duration-500 group-hover:opacity-95"
                  style="background: radial-gradient(circle at 30% 30%, rgba(59, 130, 246, 0.35), rgba(139, 92, 246, 0.28) 55%, transparent 80%)"
                ></div>
                <div class="portrait-halo w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-[22rem]">
                  <div class="portrait-halo-inner w-full h-full">
                    <img
                      src="${escapeHtml(staticAsset("/static/img/me/dp.png"))}"
                      alt="${escapeHtml(name)}"
                      class="w-full h-full rounded-[1.5rem] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                    />
                  </div>
                </div>

                <div class="absolute -bottom-4 -left-4 sm:-left-6 px-4 py-2 rounded-2xl surface-panel flex items-center gap-2.5 animate-float-gentle z-10">
                  <span class="relative flex h-2 w-2">
                    <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emeraldAccent opacity-75"></span>
                    <span class="relative inline-flex rounded-full h-2 w-2 bg-emeraldAccent"></span>
                  </span>
                  <span class="code-font text-xs font-medium text-ink">
                    ${escapeHtml(info.location || "Remote / Global")}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div class="mt-16 sm:mt-20 flex flex-col lg:flex-row lg:items-end gap-6">
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4 flex-1">
              ${stats
                .map(
                  (stat, idx) => `
                <div
                  class="spotlight-card surface-card surface-card-interactive p-5 rounded-2xl"
                  style="animation: heroEnter 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${0.26 + idx * 0.08}s both"
                >
                  <div class="flex items-center justify-between mb-3">
                    <span class="w-8 h-[3px] rounded-full bg-gradient-to-r ${stat.bar}" aria-hidden="true"></span>
                    <span class="code-font text-[10px] text-inkMuted">${stat.index}</span>
                  </div>
                  <div class="font-display text-3xl sm:text-4xl font-bold tracking-tight ${stat.accent} mb-1">
                    ${escapeHtml(stat.value)}
                  </div>
                  <div class="text-xs text-inkSecondary leading-snug">${escapeHtml(stat.label)}</div>
                </div>
              `
                )
                .join("")}
            </div>

            <div class="hidden lg:flex shrink-0 pl-2">
              <button
                type="button"
                data-scroll-target="about"
                aria-label="Scroll down to explore"
                class="group relative w-24 h-24 rounded-full flex items-center justify-center text-inkMuted hover:text-cyanAccent transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <svg viewBox="0 0 120 120" class="w-full h-full animate-spin-slow" aria-hidden="true">
                  <defs>
                    <path id="scrollStampPath" d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0" />
                  </defs>
                  <text fill="currentColor" font-size="10.2" font-weight="600" letter-spacing="3.4" class="code-font uppercase">
                    <textPath href="#scrollStampPath" startOffset="0%">SCROLL DOWN · EXPLORE · </textPath>
                  </text>
                </svg>
                <span class="absolute inset-0 flex items-center justify-center">
                  <span class="w-9 h-9 rounded-full bg-surface border border-hairline flex items-center justify-center text-ink group-hover:bg-accent group-hover:text-white group-hover:border-accent transition-all duration-300 group-hover:translate-y-0.5 shadow-md shadow-blue-500/20">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  </span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- About -->
      <section id="about" class="py-24 sm:py-28 px-5 sm:px-6 lg:px-10 relative">
        <div class="max-w-6xl mx-auto">
          <div class="reveal-item">${sectionHeadingHtml({ number: "01", title: "About Me", eyebrow: "Profile" })}</div>

          <div class="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div class="reveal-item lg:col-span-7 space-y-6" style="transition-delay: 60ms">
              <p class="text-lg sm:text-xl text-ink leading-relaxed font-medium">
                ${escapeHtml(
                  resume?.summary ||
                    "I bridge the gap between high-performance cloud backends and pristine user experiences. Over my career, I've designed and scaled systems handling millions of requests with strict performance requirements."
                )}
              </p>
              <p class="text-base sm:text-lg text-inkSecondary leading-[1.8]">
                My core philosophy centers on clean architecture, relentless automation via CI/CD pipelines, and crafting intuitive, responsive interfaces that feel instantaneous.
              </p>
              <div class="flex flex-wrap gap-2.5 pt-2">
                ${["#python", "#react", "#kubernetes", "#system-design", "#architecture"]
                  .map(
                    (tag) =>
                      `<span class="px-3.5 py-1.5 rounded-full bg-surface border border-hairline text-xs text-inkSecondary code-font hover:text-cyanAccent hover:border-hairlineStrong hover:-translate-y-0.5 transition-all">${tag}</span>`
                  )
                  .join("")}
              </div>
            </div>

            <div class="reveal-item lg:col-span-5" style="transition-delay: 140ms">
              <div class="spotlight-card surface-card surface-card-interactive p-7 rounded-3xl">
                <div aria-hidden="true" class="absolute -top-10 -right-10 w-36 h-36 rounded-full blur-2xl pointer-events-none" style="background: var(--accent-primary-soft)"></div>
                <div class="flex items-center justify-between mb-6">
                  <h3 class="font-display text-xl font-bold text-ink flex items-center gap-2.5">
                    <span class="text-cyanAccent code-font text-base">&gt;_</span>
                    <span>Quick Profile</span>
                  </h3>
                  <span class="code-font text-[10px] uppercase tracking-widest text-inkMuted">INFO</span>
                </div>

                <ul class="space-y-4 text-sm">
                  <li class="flex justify-between items-center border-b border-hairline pb-3.5">
                    <span class="text-inkMuted code-font text-xs uppercase tracking-wider">Location</span>
                    <span class="text-ink font-medium">${escapeHtml(info.location || "Remote / Global")}</span>
                  </li>
                  <li class="flex justify-between items-center border-b border-hairline pb-3.5">
                    <span class="text-inkMuted code-font text-xs uppercase tracking-wider">Focus</span>
                    <span class="text-ink font-medium">Full Stack &amp; Cloud</span>
                  </li>
                  <li class="flex justify-between items-center pb-1">
                    <span class="text-inkMuted code-font text-xs uppercase tracking-wider">Status</span>
                    <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emeraldSoft text-emeraldAccent text-xs font-semibold code-font">
                      <span class="w-1.5 h-1.5 rounded-full bg-emeraldAccent animate-pulse"></span>
                      <span>Active</span>
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Experience -->
      <section id="experience" class="py-24 sm:py-28 px-5 sm:px-6 lg:px-10 relative border-y border-hairline bg-elevated/45">
        <div class="max-w-6xl mx-auto">
          <div class="reveal-item">${sectionHeadingHtml({ number: "02", title: "Professional Experience", eyebrow: "Career Trajectory" })}</div>

          <div class="relative space-y-6 before:content-[''] before:absolute before:left-[15px] sm:before:left-[19px] before:top-3 before:bottom-3 before:w-[1.5px] before:bg-gradient-to-b before:from-blue-500/70 before:via-violet-500/60 before:to-cyan-400/50 pl-10 sm:pl-14">
            ${experience
              .map((job, i) => {
                const markerColor = EXPERIENCE_MARKERS[i % EXPERIENCE_MARKERS.length];
                const durationStyle = EXPERIENCE_DURATION_STYLES[i % EXPERIENCE_DURATION_STYLES.length];
                return `
                  <div class="reveal-item" style="transition-delay: ${Math.min(i * 65, 260)}ms">
                    <div class="relative group">
                      <div aria-hidden="true" class="absolute -left-[33px] sm:-left-[45px] top-7 w-4 h-4 rounded-full ring-4 ring-canvas transition-transform duration-300 group-hover:scale-125 shadow-md ${markerColor}"></div>
                      <div class="spotlight-card surface-card surface-card-interactive p-6 sm:p-7 rounded-3xl">
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div class="flex items-center gap-4">
                            ${
                              job.logo
                                ? `<div class="w-13 h-13 rounded-2xl bg-white p-2 border border-black/5 shadow-sm shrink-0 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                                    <img src="${escapeHtml(job.logo)}" alt="${escapeHtml(job.company)}" class="w-full h-full object-contain" />
                                  </div>`
                                : ""
                            }
                            <div>
                              <h3 class="font-display text-xl sm:text-2xl font-bold text-ink tracking-tight group-hover:text-accentHover transition-colors">
                                ${escapeHtml(job.role)}
                              </h3>
                              <p class="text-sm text-inkSecondary mt-0.5">
                                <span class="font-medium text-ink">${escapeHtml(job.company)}</span>
                                <span class="text-inkMuted"> · </span>
                                ${escapeHtml(job.location)}
                              </p>
                            </div>
                          </div>
                          <span class="px-3.5 py-1.5 rounded-full text-xs font-semibold code-font w-fit shrink-0 ${durationStyle}">
                            ${escapeHtml(job.duration)}
                          </span>
                        </div>

                        ${
                          job.clients?.length
                            ? `<div class="flex flex-wrap items-center gap-2.5 mt-5 pt-4 border-t border-hairline">
                                <span class="text-[11px] uppercase tracking-wider text-inkMuted code-font mr-1">Clients</span>
                                ${job.clients
                                  .map(
                                    (c) => `
                                  <span class="inline-flex items-center gap-2 text-xs font-medium text-ink bg-subtle border border-hairline px-3 py-1.5 rounded-xl">
                                    ${
                                      c.logo
                                        ? `<span class="w-5 h-5 rounded-md bg-white p-0.5 flex items-center justify-center shrink-0">
                                            <img src="${escapeHtml(c.logo)}" alt="${escapeHtml(c.name)}" class="w-full h-full object-contain" />
                                          </span>`
                                        : ""
                                    }
                                    <span>${escapeHtml(c.name)}</span>
                                  </span>
                                `
                                  )
                                  .join("")}
                              </div>`
                            : ""
                        }
                      </div>
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      </section>

      <!-- Skills -->
      <section id="skills" class="py-24 sm:py-28 px-5 sm:px-6 lg:px-10 relative">
        <div class="max-w-6xl mx-auto">
          <div class="reveal-item">${sectionHeadingHtml({ number: "03", title: "Technical Arsenal", eyebrow: "Capabilities" })}</div>

          <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            ${SKILL_GROUPS.map(({ key, icon, accent }, idx) => {
              const items = skills[key];
              if (!items?.length) return "";
              const badgeStyle = SKILL_ACCENT_STYLES[accent];
              return `
                <div class="reveal-item" style="transition-delay: ${Math.min(idx * 65, 260)}ms">
                  <div class="spotlight-card surface-card surface-card-interactive h-full p-6 rounded-3xl flex flex-col">
                    <div class="flex items-center justify-between gap-3 mb-5 pb-4 border-b border-hairline">
                      <div class="flex items-center gap-3 min-w-0">
                        <span class="w-10 h-10 rounded-xl flex items-center justify-center text-base shrink-0 ${badgeStyle}" aria-hidden="true">${icon}</span>
                        <h3 class="font-display text-lg font-bold text-ink truncate">${escapeHtml(key)}</h3>
                      </div>
                      <span class="code-font text-[11px] text-inkMuted shrink-0">${String(items.length).padStart(2, "0")}</span>
                    </div>

                    <div class="flex flex-wrap gap-2">
                      ${items
                        .map(
                          (s) => `
                        <span class="px-3 py-1.5 rounded-xl bg-subtle border border-hairline text-xs text-ink font-medium code-font inline-flex items-center gap-2 hover:bg-surfaceHover hover:border-hairlineStrong hover:-translate-y-0.5 transition-all">
                          ${
                            s.logo
                              ? `<span class="w-5 h-5 rounded-md bg-white p-0.5 flex items-center justify-center shrink-0">
                                  <img src="${escapeHtml(s.logo)}" alt="" class="w-full h-full object-contain" />
                                </span>`
                              : ""
                          }
                          <span>${escapeHtml(s.name)}</span>
                        </span>
                      `
                        )
                        .join("")}
                    </div>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      </section>

      <!-- Projects -->
      <section id="projects" class="py-24 sm:py-28 px-5 sm:px-6 lg:px-10 relative border-y border-hairline bg-elevated/45">
        <div class="max-w-6xl mx-auto">
          <div class="reveal-item">${sectionHeadingHtml({ number: "04", title: "Featured Projects", eyebrow: "Selected Work" })}</div>
          <div data-projects-container>${renderProjectsGrid(projects, showAllProjects)}</div>
        </div>
        <div data-project-modal-root></div>
      </section>

      <!-- Contact -->
      <section id="contact" class="py-24 sm:py-28 px-5 sm:px-6 lg:px-10 relative overflow-hidden">
        <div
          aria-hidden="true"
          class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[44rem] h-[28rem] rounded-full blur-3xl pointer-events-none opacity-80 animate-aurora-drift"
          style="background: radial-gradient(ellipse, rgba(59, 130, 246, 0.22) 0%, rgba(139, 92, 246, 0.18) 45%, transparent 72%)"
        ></div>

        <div class="max-w-5xl mx-auto relative z-10">
          <div class="reveal-item text-center mb-14">
            <div class="w-14 h-14 rounded-2xl bg-accentSoft border border-hairlineStrong text-accentHover flex items-center justify-center text-2xl mx-auto mb-6 shadow-lg shadow-blue-500/20 animate-float-gentle">
              <svg class="w-6 h-6 fill-current" viewBox="0 0 512 512" aria-hidden="true">
                <path d="M156.6 384.9L125.7 354c-8.5-8.5-11.5-20.8-7.7-32.2c3-8.9 7-20.5 11.8-33.8L24 288c-8.6 0-16.6-4.6-20.9-12.1s-4.2-16.7 .2-24.1l52.5-88.5c13-21.9 36.5-35.3 61.9-35.3l82.3 0c2.4-4 4.8-7.7 7.2-11.3C289.1-4.1 411.1-8.1 483.9 5.3c11.6 2.1 20.6 11.2 22.8 22.8c13.4 72.9 9.3 194.8-111.4 276.7c-3.5 2.4-7.3 4.8-11.3 7.2v82.3c0 25.4-13.4 49-35.3 61.9l-88.5 52.5c-7.4 4.4-16.6 4.5-24.1 .2s-12.1-12.2-12.1-20.9V380.8c-14.1 4.9-26.4 8.9-35.7 11.9c-11.2 3.6-23.4 .5-31.8-7.8zM384 168a40 40 0 1 0 0-80 40 40 0 1 0 0 80z" />
              </svg>
            </div>
            <p class="code-font text-xs uppercase tracking-[0.2em] text-cyanAccent mb-3">05 · Get in Touch</p>
            <h2 class="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink leading-[1.06] mb-5">
              Let's build something <span class="gradient-text-animated">exceptional.</span>
            </h2>
            <p class="text-inkSecondary max-w-xl mx-auto text-base sm:text-lg leading-relaxed">
              Whether you have a groundbreaking project in mind or want to discuss engineering leadership — send a message or reach out on any of the platforms.
            </p>
          </div>

          <div class="reveal-item" style="transition-delay: 80ms">
            <div class="spotlight-card surface-card surface-card-interactive p-6 sm:p-10 rounded-[2rem]">
              <div class="grid md:grid-cols-[240px_1fr] gap-8 md:gap-12 items-start">
                <div class="flex flex-col items-stretch gap-3">
                  <p class="code-font text-[11px] uppercase tracking-[0.18em] text-inkMuted mb-1 text-left">Elsewhere</p>
                  ${
                    info.github
                      ? `<a href="${escapeHtml(safeHref(info.github))}" target="_blank" rel="noopener noreferrer" class="group flex items-center justify-between px-4 py-3.5 rounded-2xl bg-subtle border border-hairline text-ink hover:border-hairlineStrong hover:bg-surfaceHover hover:-translate-y-0.5 transition-all">
                          <span class="flex items-center gap-3">
                            <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.75 2.69 1.25 3.35.95.1-.74.4-1.25.72-1.53-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.05.77 2.12 0 1.53-.01 2.76-.01 3.14 0 .3.2.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" /></svg>
                            <span class="text-sm font-medium">GitHub</span>
                          </span>
                          <span class="text-inkMuted group-hover:text-cyanAccent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-xs">↗</span>
                        </a>`
                      : ""
                  }
                  ${
                    info.linkedin
                      ? `<a href="${escapeHtml(safeHref(info.linkedin))}" target="_blank" rel="noopener noreferrer" class="group flex items-center justify-between px-4 py-3.5 rounded-2xl bg-subtle border border-hairline text-ink hover:border-hairlineStrong hover:bg-surfaceHover hover:-translate-y-0.5 transition-all">
                          <span class="flex items-center gap-3">
                            <svg class="w-5 h-5 fill-[#0a66c2]" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.55V9h3.57v11.45z" /></svg>
                            <span class="text-sm font-medium">LinkedIn</span>
                          </span>
                          <span class="text-inkMuted group-hover:text-accentHover group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-xs">↗</span>
                        </a>`
                      : ""
                  }
                  ${
                    info.instagram
                      ? `<a href="${escapeHtml(safeHref(info.instagram))}" target="_blank" rel="noopener noreferrer" class="group flex items-center justify-between px-4 py-3.5 rounded-2xl bg-subtle border border-hairline text-ink hover:border-hairlineStrong hover:bg-surfaceHover hover:-translate-y-0.5 transition-all">
                          <span class="flex items-center gap-3">
                            <svg class="w-5 h-5 fill-[#e1306c]" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.72 3.72 0 0 1-1.38-.9 3.72 3.72 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.72-2.13 1.38A5.88 5.88 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.72 1.46 1.38 2.13.66.67 1.34 1.08 2.13 1.38.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.88 5.88 0 0 0 2.13-1.38 5.88 5.88 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.88 5.88 0 0 0-1.38-2.13A5.88 5.88 0 0 0 19.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1 0 12 18.16 6.16 6.16 0 0 0 12 5.84zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm7.85-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0z" /></svg>
                            <span class="text-sm font-medium">Instagram</span>
                          </span>
                          <span class="text-inkMuted group-hover:text-violetAccent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-xs">↗</span>
                        </a>`
                      : ""
                  }
                </div>

                <form data-contact-form class="w-full space-y-4 text-left">
                  <div class="grid sm:grid-cols-2 gap-4">
                    <input type="text" name="name" placeholder="Name (optional)" maxlength="100" class="w-full px-4 py-3.5 rounded-2xl editorial-input text-sm" />
                    <input type="email" name="email" placeholder="Email (optional)" maxlength="254" class="w-full px-4 py-3.5 rounded-2xl editorial-input text-sm" />
                  </div>
                  <textarea name="message" required rows="5" maxlength="2000" placeholder="Your message" class="w-full px-4 py-3.5 rounded-2xl editorial-input text-sm resize-y"></textarea>
                  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <p role="status" data-contact-status class="text-sm font-medium text-emeraldAccent"></p>
                    <button type="submit" data-contact-submit disabled class="px-7 py-3 rounded-full btn-primary text-sm font-medium disabled:opacity-45 cursor-pointer inline-flex items-center justify-center gap-2 shrink-0">
                      <span>Send message</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          <footer class="mt-20 pt-8 border-t border-hairline flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-inkMuted code-font">
            <p>© ${new Date().getFullYear()} ${escapeHtml(name)}. All rights reserved.</p>
            <p class="tracking-wide">Crafted with precision &amp; curiosity.</p>
          </footer>
        </div>
      </section>
    </div>
  `;

  revealCleanup = initReveals(main);

  // Hero parallax
  const atmosphereEl = main.querySelector("[data-hero-atmosphere]");
  if (atmosphereEl && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const onPointerMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 32;
      const y = (e.clientY / window.innerHeight - 0.5) * 22;
      atmosphereEl.style.setProperty("--px", `${x.toFixed(1)}px`);
      atmosphereEl.style.setProperty("--py", `${y.toFixed(1)}px`);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    parallaxCleanup = () => window.removeEventListener("pointermove", onPointerMove);
  }

  // Scroll stamp
  main.querySelector("[data-scroll-target]")?.addEventListener("click", (e) => {
    const id = e.currentTarget.dataset.scrollTarget;
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  });

  // Projects interactions & modal
  const projectsContainer = main.querySelector("[data-projects-container]");
  const modalRoot = main.querySelector("[data-project-modal-root]");

  function closeModal() {
    modalRoot.innerHTML = "";
    document.body.style.overflow = "";
    modalKeyCleanup();
    modalKeyCleanup = () => {};
  }

  function openModal(project) {
    if (!project) return;
    modalRoot.innerHTML = projectModalHtml(project);
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", onKeyDown);
    modalKeyCleanup = () => document.removeEventListener("keydown", onKeyDown);
  }

  projectsContainer?.addEventListener("click", (e) => {
    const toggleBtn = e.target.closest("[data-toggle-projects]");
    if (toggleBtn) {
      showAllProjects = !showAllProjects;
      projectsContainer.innerHTML = renderProjectsGrid(projects, showAllProjects);
      return;
    }
    const card = e.target.closest("[data-project-index]");
    if (card) {
      openModal(projects[Number(card.dataset.projectIndex)]);
    }
  });

  projectsContainer?.addEventListener("keydown", (e) => {
    const card = e.target.closest("[data-project-index]");
    if (card && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      openModal(projects[Number(card.dataset.projectIndex)]);
    }
  });

  modalRoot?.addEventListener("click", (e) => {
    if (
      e.target.closest("[data-close-project-modal]") ||
      e.target.matches("[data-project-modal]")
    ) {
      closeModal();
    }
  });

  // Contact form
  const contactForm = main.querySelector("[data-contact-form]");
  const contactStatus = main.querySelector("[data-contact-status]");
  const contactSubmit = main.querySelector("[data-contact-submit]");
  const messageInput = contactForm?.querySelector('textarea[name="message"]');

  messageInput?.addEventListener("input", () => {
    if (contactSubmit) contactSubmit.disabled = !messageInput.value.trim();
  });

  contactForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      message: String(formData.get("message") || ""),
    };
    if (!payload.message.trim()) return;

    contactSubmit.disabled = true;
    contactSubmit.innerHTML = "<span>Sending…</span>";
    contactStatus.textContent = "";
    try {
      await api.post("/contact", payload);
      contactForm.reset();
      contactStatus.className = "text-sm font-medium text-emeraldAccent";
      contactStatus.textContent = "Thanks! Your message has been sent.";
    } catch (err) {
      contactStatus.className = "text-sm font-medium text-danger";
      contactStatus.textContent = err.message || "Could not send your message.";
    } finally {
      contactSubmit.innerHTML = '<span>Send message</span><span aria-hidden="true">→</span>';
      contactSubmit.disabled = !messageInput.value.trim();
    }
  });

  // Scroll to hash section if provided
  if (hash) {
    const target = document.getElementById(hash.replace(/^#/, ""));
    if (target) {
      requestAnimationFrame(() => target.scrollIntoView({ behavior: "smooth" }));
    }
  }

  return () => {
    active = false;
    revealCleanup();
    parallaxCleanup();
    closeModal();
  };
}
