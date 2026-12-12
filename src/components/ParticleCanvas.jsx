"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/components/ThemeProvider";
import { useSnow } from "@/components/SnowCanvas";

/**
 * Lightweight, 60fps interactive particle & constellation field.
 * Adapts palette to dark/light mode, pauses when tab is hidden,
 * and respects prefers-reduced-motion.
 */
export default function ParticleCanvas() {
  const canvasRef = useRef(null);
  const { theme } = useTheme();
  const { enabled: snowEnabled } = useSnow();

  useEffect(() => {
    if (snowEnabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const isLight = theme === "light";
    const palette = isLight
      ? [
          "37, 99, 235", // royal blue
          "79, 70, 229", // indigo
          "124, 58, 237", // violet
          "8, 145, 178", // cyan
          "5, 150, 105", // emerald
        ]
      : [
          "96, 165, 250", // sky-blue
          "59, 130, 246", // electric blue
          "129, 140, 248", // indigo
          "167, 139, 250", // violet
          "34, 211, 238", // cyan
          "52, 211, 153", // emerald
        ];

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

      // Update positions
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

          // Gentle velocity damping so particles stay smooth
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

      // Draw constellation links between nearby particles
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

        // Interactive cursor constellation lines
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

      // Draw particles & glowing bokeh halos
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
      if (!paused) {
        drawFrame();
      }
      if (!reducedMotion) {
        rafId = requestAnimationFrame(loop);
      }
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
    if (reducedMotion) {
      drawFrame();
    } else {
      rafId = requestAnimationFrame(loop);
    }

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [theme, snowEnabled]);

  if (snowEnabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 opacity-90"
    />
  );
}
