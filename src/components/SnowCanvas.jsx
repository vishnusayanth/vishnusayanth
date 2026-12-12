"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { useTheme } from "@/components/ThemeProvider";

const SNOW_STORAGE_KEY = "snow";
const SNOW_CHANGE_EVENT = "snow-change";

function subscribeSnow(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener(SNOW_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(SNOW_CHANGE_EVENT, callback);
  };
}

function getSnowSnapshot() {
  return localStorage.getItem(SNOW_STORAGE_KEY) !== "off";
}

function getServerSnowSnapshot() {
  return true;
}

/**
 * Shared client-side snowfall preference backed by localStorage.
 * Defaults to enabled and stays SSR-safe via useSyncExternalStore.
 */
export function useSnow() {
  const enabled = useSyncExternalStore(
    subscribeSnow,
    getSnowSnapshot,
    getServerSnowSnapshot
  );

  const toggleSnow = () => {
    localStorage.setItem(SNOW_STORAGE_KEY, enabled ? "off" : "on");
    window.dispatchEvent(new Event(SNOW_CHANGE_EVENT));
  };

  return { enabled, toggleSnow };
}

/**
 * Lightweight, non-blocking winter snowfall canvas overlay.
 * Renders 40-60 soft snowflakes, pauses on hidden tabs, and respects prefers-reduced-motion.
 */
export default function SnowCanvas() {
  const canvasRef = useRef(null);
  const { theme } = useTheme();
  const { enabled } = useSnow();

  useEffect(() => {
    document.documentElement.classList.toggle("snow-mode", enabled);
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const isLight = theme === "light";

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
        const r = 1.0 + Math.random() * 2.0; // 2px to 6px diameter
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
      if (reducedMotion) {
        ctx.clearRect(0, 0, width, height);
      }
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
      if (!paused) {
        lastTime = 0;
      }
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
    if (!reducedMotion) {
      rafId = requestAnimationFrame(loop);
    }

    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, [theme, enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[9999]"
    />
  );
}
