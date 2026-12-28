import { escapeHtml } from "./api.js";

const THEME_CHANGE_EVENT = "theme-change";
const SNOW_CHANGE_EVENT = "snow-change";
const SNOW_STORAGE_KEY = "snow";

export function getTheme() {
  try {
    return localStorage.getItem("theme") === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

export function applyTheme(theme = getTheme()) {
  const root = document.documentElement;
  root.classList.remove("dark", "light");
  root.classList.add(theme);
}

export function toggleTheme() {
  const next = getTheme() === "dark" ? "light" : "dark";
  try {
    localStorage.setItem("theme", next);
  } catch {}
  applyTheme(next);
  window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  return next;
}

export function onThemeChange(callback) {
  const handler = () => callback(getTheme());
  window.addEventListener("storage", handler);
  window.addEventListener(THEME_CHANGE_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(THEME_CHANGE_EVENT, handler);
  };
}

export function isSnowEnabled() {
  try {
    return localStorage.getItem(SNOW_STORAGE_KEY) !== "off";
  } catch {
    return true;
  }
}

export function applySnowMode(enabled = isSnowEnabled()) {
  document.documentElement.classList.toggle("snow-mode", enabled);
}

export function toggleSnow() {
  const next = !isSnowEnabled();
  try {
    localStorage.setItem(SNOW_STORAGE_KEY, next ? "on" : "off");
  } catch {}
  applySnowMode(next);
  window.dispatchEvent(new Event(SNOW_CHANGE_EVENT));
  return next;
}

export function onSnowChange(callback) {
  const handler = () => callback(isSnowEnabled());
  window.addEventListener("storage", handler);
  window.addEventListener(SNOW_CHANGE_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(SNOW_CHANGE_EVENT, handler);
  };
}

/* ── Shared UI HTML Helpers ────────────────────────────────── */
export function spinnerHtml(label = "Loading") {
  return `
    <div class="flex flex-col items-center justify-center py-24 space-y-4">
      <div class="spinner" role="status" aria-label="${escapeHtml(label)}"></div>
      <p class="text-xs uppercase tracking-[0.18em] text-inkMuted code-font">
        ${escapeHtml(label)}…
      </p>
    </div>
  `;
}

export function errorHtml(message, retryAttr = "") {
  return `
    <div class="max-w-lg mx-auto my-12 p-7 rounded-3xl surface-card text-center">
      <div class="w-12 h-12 rounded-2xl bg-dangerSoft text-danger text-xl flex items-center justify-center mx-auto mb-4">
        ⚠
      </div>
      <p class="font-display text-xl font-semibold text-ink mb-2">
        Something went wrong
      </p>
      <p class="text-sm text-inkSecondary mb-6 leading-relaxed">
        ${escapeHtml(message || "Could not reach the API service.")}
      </p>
      ${
        retryAttr
          ? `<button type="button" ${retryAttr} class="px-5 py-2.5 rounded-full btn-primary text-sm font-medium cursor-pointer">Try again</button>`
          : ""
      }
    </div>
  `;
}

export function emptyHtml(message = "Nothing to show yet.") {
  return `
    <div class="text-center py-20 px-4">
      <div class="w-14 h-14 rounded-full surface-card flex items-center justify-center text-2xl text-inkMuted mx-auto mb-4">
        ◌
      </div>
      <p class="text-sm text-inkSecondary max-w-md mx-auto">${escapeHtml(message)}</p>
    </div>
  `;
}

export function pageHeaderHtml({ icon, eyebrow, title, subtitle }) {
  return `
    <div class="text-center mb-12 sm:mb-14 hero-enter">
      <div class="inline-flex items-center gap-3 mb-5">
        <div class="w-12 h-12 rounded-2xl surface-card flex items-center justify-center text-2xl animate-float-gentle">
          <span aria-hidden="true">${icon}</span>
        </div>
        ${
          eyebrow
            ? `<span class="code-font text-xs uppercase tracking-[0.18em] text-accentHover font-semibold">${escapeHtml(
                eyebrow
              )}</span>`
            : ""
        }
      </div>
      <h1 class="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink leading-[1.06] mb-4">
        ${escapeHtml(title)}
      </h1>
      ${
        subtitle
          ? `<p class="text-inkSecondary max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">${escapeHtml(
              subtitle
            )}</p>`
          : ""
      }
    </div>
  `;
}

export function sectionHeadingHtml({ number, title, eyebrow }) {
  return `
    <div class="mb-12 sm:mb-14">
      <div class="flex items-center gap-3.5 mb-3">
        <span class="px-2.5 py-1 rounded-lg bg-accentSoft text-accentHover code-font text-xs font-semibold tracking-wider">
          ${escapeHtml(number)}
        </span>
        <span
          class="h-[1.5px] flex-1 max-w-[76px] rounded-full"
          style="background: linear-gradient(90deg, var(--accent-primary), var(--accent-cyan), transparent)"
          aria-hidden="true"
        ></span>
        ${
          eyebrow
            ? `<span class="code-font text-[11px] uppercase tracking-[0.18em] text-inkMuted">${escapeHtml(
                eyebrow
              )}</span>`
            : ""
        }
      </div>
      <h2 class="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-ink leading-[1.1]">
        ${escapeHtml(title)}
      </h2>
    </div>
  `;
}

/* ── Spotlight & Scroll Reveal ─────────────────────────────── */
export function initSpotlights(root = document) {
  const onPointerMove = (e) => {
    const card = e.target.closest?.(".spotlight-card");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${(e.clientX - rect.left).toFixed(1)}px`);
    card.style.setProperty("--my", `${(e.clientY - rect.top).toFixed(1)}px`);
  };
  root.addEventListener("pointermove", onPointerMove, { passive: true });
  return () => root.removeEventListener("pointermove", onPointerMove);
}

export function initReveals(container) {
  const items = Array.from(container.querySelectorAll(".reveal-item"));
  if (!items.length) return () => {};

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    items.forEach((el) => el.setAttribute("data-visible", "true"));
    return () => {};
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.setAttribute("data-visible", "true");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.01, rootMargin: "0px 0px 40px 0px" }
  );

  items.forEach((el) => observer.observe(el));
  return () => observer.disconnect();
}

/* ── Interactive Particle Canvas ───────────────────────────── */
export function mountParticleCanvas(container) {
  let cleanup = null;

  function start() {
    stop();
    if (isSnowEnabled()) return;

    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.className = "fixed inset-0 pointer-events-none z-0 opacity-90";
    container.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isLight = getTheme() === "light";
    const palette = isLight
      ? ["37, 99, 235", "79, 70, 229", "124, 58, 237", "8, 145, 178", "5, 150, 105"]
      : ["96, 165, 250", "59, 130, 246", "129, 140, 248", "167, 139, 250", "34, 211, 238", "52, 211, 153"];

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let rafId = 0;
    let paused = false;
    const pointer = { x: -9999, y: -9999, active: false };

    function createParticles() {
      const area = width * height;
      const count = Math.max(32, Math.min(82, Math.floor(area / 20000)));
      particles = Array.from({ length: count }, (_, idx) => {
        const isBokeh = idx % 7 === 0;
        const speed = isBokeh ? 0.22 : 0.42;
        const angle = Math.random() * Math.PI * 2;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * (0.15 + Math.random() * speed),
          vy: Math.sin(angle) * (0.15 + Math.random() * speed),
          r: isBokeh ? 3.2 + Math.random() * 2.4 : 1.3 + Math.random() * 1.9,
          color: palette[idx % palette.length],
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.015 + Math.random() * 0.025,
          isBokeh,
        };
      });
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);
      const linkDist = width < 768 ? 105 : 145;
      const linkDistSq = linkDist * linkDist;
      const mouseDist = 185;
      const mouseDistSq = mouseDist * mouseDist;

      if (!reducedMotion) {
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.phase += p.twinkleSpeed;
          if (pointer.active) {
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const dSq = dx * dx + dy * dy;
            if (dSq < mouseDistSq && dSq > 400) {
              const force = (1 - Math.sqrt(dSq) / mouseDist) * 0.018;
              p.vx += (dx / Math.sqrt(dSq)) * force;
              p.vy += (dy / Math.sqrt(dSq)) * force;
            }
          }
          const maxSpeed = p.isBokeh ? 0.55 : 0.95;
          const speed = Math.hypot(p.vx, p.vy);
          if (speed > maxSpeed) {
            p.vx = (p.vx / speed) * maxSpeed;
            p.vy = (p.vy / speed) * maxSpeed;
          }
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;
          if (p.y < -20) p.y = height + 20;
          if (p.y > height + 20) p.y = -20;
        }
      }

      const baseLineAlpha = isLight ? 0.16 : 0.22;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < linkDistSq) {
            const ratio = 1 - Math.sqrt(dSq) / linkDist;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${a.color}, ${(ratio * baseLineAlpha).toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
        if (pointer.active) {
          const dx = a.x - pointer.x;
          const dy = a.y - pointer.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < mouseDistSq) {
            const ratio = 1 - Math.sqrt(dSq) / mouseDist;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(${a.color}, ${(ratio * (isLight ? 0.28 : 0.38)).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const pulse = 0.65 + 0.35 * Math.sin(p.phase);
        const alpha = (isLight ? 0.45 : 0.72) * pulse;
        if (p.isBokeh) {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.6);
          grad.addColorStop(0, `rgba(${p.color}, ${(alpha * 0.55).toFixed(3)})`);
          grad.addColorStop(1, `rgba(${p.color}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 3.6, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
    }

    function loop() {
      if (!paused) drawFrame();
      if (!reducedMotion) rafId = requestAnimationFrame(loop);
    }

    const onPointerMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };
    const onVisibility = () => {
      paused = document.hidden;
    };

    resize();
    if (reducedMotion) drawFrame();
    else rafId = requestAnimationFrame(loop);

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    cleanup = () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.remove();
    };
  }

  function stop() {
    if (cleanup) {
      cleanup();
      cleanup = null;
    }
  }

  start();
  const offTheme = onThemeChange(start);
  const offSnow = onSnowChange(start);

  return () => {
    stop();
    offTheme();
    offSnow();
  };
}

/* ── Winter Snowfall Canvas ────────────────────────────────── */
export function mountSnowCanvas(container) {
  let cleanup = null;

  function start() {
    stop();
    const enabled = isSnowEnabled();
    applySnowMode(enabled);
    if (!enabled) return;

    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.className = "fixed inset-0 pointer-events-none z-[9999]";
    container.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const isLight = getTheme() === "light";

    let width = 0;
    let height = 0;
    let dpr = 1;
    let flakes = [];
    let rafId = 0;
    let paused = document.hidden;
    let reducedMotion = motionQuery.matches;
    let lastTime = 0;

    function createFlakes() {
      const count = Math.max(40, Math.min(60, Math.round((width * height) / 26000)));
      flakes = Array.from({ length: count }, () => {
        const r = 1.0 + Math.random() * 2.0;
        const speedY = 0.35 + ((r - 1) / 2) * 0.85;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r,
          speedY,
          opacity: 0.3 + Math.random() * 0.5,
          swayAmp: 0.15 + Math.random() * 0.3,
          swayFreq: 0.008 + Math.random() * 0.012,
          phase: Math.random() * Math.PI * 2,
          glowTint: Math.random() < 0.5 ? "148, 197, 255" : "186, 230, 253",
        };
      });
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createFlakes();
      if (reducedMotion) ctx.clearRect(0, 0, width, height);
    }

    function drawFrame(now, dt) {
      ctx.clearRect(0, 0, width, height);
      const drift = Math.sin(now * 0.0003) * 0.12;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.phase += f.swayFreq * dt;
        const sway = Math.sin(f.phase) * f.swayAmp;
        f.x += (drift + sway) * dt;
        f.y += f.speedY * dt;

        if (f.y > height + f.r * 2) {
          f.y = -f.r * 2 - Math.random() * 8;
          f.x = Math.random() * width;
        }
        if (f.x < -f.r * 2) f.x = width + f.r * 2;
        if (f.x > width + f.r * 2) f.x = -f.r * 2;

        const radius = f.r * 1.45;
        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, radius);
        if (isLight) {
          grad.addColorStop(0, `rgba(255, 255, 255, ${f.opacity.toFixed(3)})`);
          grad.addColorStop(0.55, `rgba(${f.glowTint}, ${(f.opacity * 0.65).toFixed(3)})`);
          grad.addColorStop(1, `rgba(${f.glowTint}, 0)`);
        } else {
          grad.addColorStop(0, `rgba(255, 255, 255, ${f.opacity.toFixed(3)})`);
          grad.addColorStop(0.6, `rgba(255, 255, 255, ${(f.opacity * 0.45).toFixed(3)})`);
          grad.addColorStop(1, "rgba(255, 255, 255, 0)");
        }

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(f.x, f.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function loop(now) {
      if (reducedMotion) {
        rafId = 0;
        return;
      }
      if (!paused) {
        const dt = lastTime ? Math.min((now - lastTime) / 16.667, 2.5) : 1;
        lastTime = now;
        drawFrame(now, dt);
      }
      rafId = requestAnimationFrame(loop);
    }

    const onVisibility = () => {
      paused = document.hidden;
      if (!paused) lastTime = 0;
    };
    const onMotionChange = (e) => {
      reducedMotion = e.matches;
      if (reducedMotion) {
        cancelAnimationFrame(rafId);
        rafId = 0;
        ctx.clearRect(0, 0, width, height);
      } else if (!rafId) {
        lastTime = 0;
        rafId = requestAnimationFrame(loop);
      }
    };

    resize();
    if (!reducedMotion) rafId = requestAnimationFrame(loop);

    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    motionQuery.addEventListener("change", onMotionChange);

    cleanup = () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
      motionQuery.removeEventListener("change", onMotionChange);
      canvas.remove();
    };
  }

  function stop() {
    if (cleanup) {
      cleanup();
      cleanup = null;
    }
  }

  start();
  const offTheme = onThemeChange(start);
  const offSnow = onSnowChange(start);

  return () => {
    stop();
    offTheme();
    offSnow();
  };
}
