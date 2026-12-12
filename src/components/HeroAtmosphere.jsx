"use client";

import { useEffect, useRef } from "react";

/**
 * Dynamic aurora nebula + kinetic orbital energy vectors for the Hero section.
 * Responds smoothly to pointer coordinates without causing React re-renders.
 */
export default function HeroAtmosphere() {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const handleMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 32;
      const y = (e.clientY / window.innerHeight - 0.5) * 22;
      el.style.setProperty("--px", `${x.toFixed(1)}px`);
      el.style.setProperty("--py", `${y.toFixed(1)}px`);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0"
      style={{ "--px": "0px", "--py": "0px" }}
    >
      {/* Animated flowing aurora light pools */}
      <div
        className="absolute -top-28 -left-24 w-[38rem] h-[38rem] rounded-full blur-3xl opacity-85 animate-aurora-drift"
        style={{
          background:
            "radial-gradient(circle, rgba(59, 130, 246, 0.28) 0%, rgba(34, 211, 238, 0.1) 45%, transparent 72%)",
        }}
      />
      <div
        className="absolute top-6 -right-24 w-[40rem] h-[40rem] rounded-full blur-3xl opacity-80 animate-aurora-drift"
        style={{
          animationDelay: "-5s",
          background:
            "radial-gradient(circle, rgba(139, 92, 246, 0.26) 0%, rgba(99, 102, 241, 0.12) 48%, transparent 72%)",
        }}
      />
      <div
        className="absolute -bottom-24 left-1/3 w-[32rem] h-[32rem] rounded-full blur-3xl opacity-70 animate-aurora-drift"
        style={{
          animationDelay: "-9s",
          background:
            "radial-gradient(circle, rgba(16, 185, 129, 0.16) 0%, rgba(34, 211, 238, 0.12) 45%, transparent 72%)",
        }}
      />

      {/* Kinetic orbital energy curves & floating geometric sparks */}
      <svg
        viewBox="0 0 1440 820"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full"
      >
        <defs>
          <linearGradient id="auroraStroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.45" />
            <stop offset="48%" stopColor="#22d3ee" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.45" />
          </linearGradient>
          <linearGradient id="waveFillA" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#0f1629" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="waveFillB" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#0f1629" stopOpacity="0" />
          </linearGradient>
          <filter id="softGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Orbital halo system around the portrait on desktop */}
        <g
          className="hidden lg:block"
          style={{
            transform: "translate3d(calc(var(--px) * 0.5), calc(var(--py) * 0.5), 0)",
            transition: "transform 0.55s ease-out",
          }}
        >
          <ellipse
            cx="1105"
            cy="315"
            rx="330"
            ry="145"
            transform="rotate(-16 1105 315)"
            stroke="url(#auroraStroke)"
            strokeWidth="1.4"
            strokeDasharray="8 12"
            className="animate-dash-flow"
          />
          <ellipse
            cx="1105"
            cy="315"
            rx="245"
            ry="108"
            transform="rotate(20 1105 315)"
            stroke="url(#auroraStroke)"
            strokeWidth="1"
            strokeOpacity="0.65"
            strokeDasharray="4 10"
            className="animate-dash-flow"
          />

          {/* Glowing orbital satellites & floating geometric diamonds */}
          <circle
            cx="1325"
            cy="210"
            r="5"
            fill="#22d3ee"
            filter="url(#softGlow)"
            className="animate-float-gentle"
          />
          <circle
            cx="1275"
            cy="455"
            r="5.5"
            fill="#8b5cf6"
            filter="url(#softGlow)"
            className="animate-float-reverse"
          />
          <circle
            cx="915"
            cy="148"
            r="4"
            fill="#34d399"
            filter="url(#softGlow)"
            className="animate-float-gentle"
          />
          <rect
            x="1340"
            y="365"
            width="9"
            height="9"
            rx="2"
            transform="rotate(45 1344 369)"
            stroke="#60a5fa"
            strokeWidth="1.5"
            className="animate-float-reverse"
          />
          <rect
            x="895"
            cy="470"
            y="470"
            width="8"
            height="8"
            rx="2"
            transform="rotate(45 899 474)"
            stroke="#a78bfa"
            strokeWidth="1.5"
            className="animate-float-gentle"
          />
        </g>

        {/* Flowing luminous horizon waves */}
        <path
          d="M0 645 Q 260 540 540 615 T 1040 570 T 1440 620 L 1440 820 L 0 820 Z"
          fill="url(#waveFillB)"
        />
        <path
          d="M0 695 Q 340 610 680 670 T 1200 625 T 1440 680 L 1440 820 L 0 820 Z"
          fill="url(#waveFillA)"
        />
        <path
          d="M0 695 Q 340 610 680 670 T 1200 625 T 1440 680"
          stroke="url(#auroraStroke)"
          strokeWidth="1.35"
          strokeDasharray="10 14"
          className="animate-dash-flow"
          fill="none"
        />
      </svg>
    </div>
  );
}
