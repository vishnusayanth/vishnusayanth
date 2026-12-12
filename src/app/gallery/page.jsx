"use client";

import { useEffect, useState } from "react";
import { useApiGet } from "@/lib/useApiGet";
import PageHeader from "@/components/PageHeader";
import { Spinner, ErrorMessage, EmptyState } from "@/components/Feedback";

export default function GalleryPage() {
  const { data: res, loading, error, reload } = useApiGet("/sketch");
  const sketches = res?.data || [];
  const [activeIndex, setActiveIndex] = useState(null);

  const active = activeIndex !== null ? sketches[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((idx) => (idx + 1) % sketches.length);
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((idx) => (idx - 1 + sketches.length) % sketches.length);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex, sketches.length]);

  return (
    <main className="min-h-screen pt-28 sm:pt-32 pb-24 px-5 sm:px-6 lg:px-10 relative">
      <div className="page-atmosphere" aria-hidden="true" />
      <div className="max-w-7xl mx-auto relative z-10">
        <PageHeader
          icon="🎨"
          eyebrow="Atelier"
          title="Sketch Gallery"
          subtitle="A collection of hand-drawn sketches, straight from the sketchbook."
        />

        {loading ? (
          <Spinner label="Opening sketchbook" />
        ) : error ? (
          <ErrorMessage message={error} onRetry={() => reload()} />
        ) : !sketches?.length ? (
          <EmptyState message="No sketches uploaded yet." />
        ) : (
          <div className="columns-2 sm:columns-3 lg:columns-4 xl:columns-5 gap-5 space-y-5 hero-enter-delay-1">
            {sketches.map((s, i) => (
              <button
                type="button"
                key={s.img || i}
                onClick={() => setActiveIndex(i)}
                className="w-full rounded-2xl overflow-hidden surface-card surface-card-interactive break-inside-avoid block group cursor-pointer text-left p-2"
              >
                <div className="overflow-hidden rounded-xl bg-subtle">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={s.thumb || s.img}
                    alt={`Sketch ${i + 1}`}
                    loading="lazy"
                    className="w-full group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                </div>
                <div className="flex items-center justify-between px-2 pt-2 pb-0.5 text-[10px] text-inkMuted code-font">
                  <span>PLATE {String(i + 1).padStart(2, "0")}</span>
                  <span className="opacity-0 group-hover:opacity-100 text-cyanAccent transition-opacity">
                    View ↗
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Sketch full view"
          className="modal-backdrop fixed inset-0 z-[60] backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          style={{ backgroundColor: "var(--bg-modal-backdrop)" }}
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close lightbox"
            className="absolute top-6 right-6 w-11 h-11 rounded-full surface-panel text-ink hover:text-accentHover flex items-center justify-center text-xl cursor-pointer z-10"
          >
            ×
          </button>

          {sketches.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous sketch"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex((idx) => (idx - 1 + sketches.length) % sketches.length);
                }}
                className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full surface-panel text-ink hover:text-accentHover flex items-center justify-center text-lg cursor-pointer z-10"
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Next sketch"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex((idx) => (idx + 1) % sketches.length);
                }}
                className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full surface-panel text-ink hover:text-accentHover flex items-center justify-center text-lg cursor-pointer z-10"
              >
                →
              </button>
            </>
          )}

          <div
            className="modal-content flex flex-col items-center gap-3 max-w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={active.img}
              alt={`Sketch ${activeIndex + 1} full view`}
              className="max-w-full max-h-[82vh] rounded-3xl surface-panel object-contain p-2"
            />
            <span className="px-4 py-1.5 rounded-full surface-panel text-xs text-inkSecondary code-font">
              {activeIndex + 1} / {sketches.length}
            </span>
          </div>
        </div>
      )}
    </main>
  );
}
