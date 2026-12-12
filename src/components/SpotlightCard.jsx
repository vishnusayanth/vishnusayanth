"use client";

import { useRef } from "react";

/**
 * Tactile glass card with pointer-tracking luminous radial spotlight.
 * Updates CSS variables directly on the DOM node (zero React re-renders).
 */
export default function SpotlightCard({
  children,
  className = "",
  as: Tag = "div",
  ...props
}) {
  const ref = useRef(null);

  function handleMove(e) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${(e.clientX - rect.left).toFixed(1)}px`);
    el.style.setProperty("--my", `${(e.clientY - rect.top).toFixed(1)}px`);
  }

  return (
    <Tag
      ref={ref}
      onPointerMove={handleMove}
      className={`spotlight-card surface-card surface-card-interactive ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
