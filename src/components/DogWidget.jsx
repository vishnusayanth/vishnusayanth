"use client";

import { useState } from "react";

export default function DogWidget({ open: controlledOpen, onOpenChange } = {}) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const open = controlledOpen !== undefined ? controlledOpen : uncontrolledOpen;
  const setOpen = (next) => {
    if (controlledOpen === undefined) setUncontrolledOpen(next);
    onOpenChange?.(next);
  };
  const [url, setUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function fetchDog() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("https://dog.ceo/api/breeds/image/random");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setUrl(data.message);
    } catch (err) {
      setError(`The dogs are shy today. (${err.message})`);
      setLoading(false);
    }
  }

  function toggleOpen() {
    const nextOpen = !open;
    setOpen(nextOpen);
    if (nextOpen && !url && !loading) {
      fetchDog();
    }
  }

  return (
    <>
      {/* Floating button */}
      <button
        type="button"
        onClick={toggleOpen}
        aria-label="Show a random dog"
        title="Show a random dog"
        className="fixed bottom-6 left-[5.5rem] z-50 w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-600 text-white shadow-lg shadow-emerald-500/30 hover:scale-105 hover:-translate-y-0.5 transition-all flex items-center justify-center text-2xl cursor-pointer"
      >
        {open ? (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <span aria-hidden="true">🐶</span>
        )}
      </button>

      {/* Panel */}
      {open && (
        <div className="chat-panel fixed bottom-24 left-6 z-50 w-[calc(100vw-3rem)] sm:w-[24rem] rounded-3xl surface-panel overflow-hidden">
          {/* Header */}
          <div className="px-5 py-4 border-b border-hairline flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-600 text-white flex items-center justify-center text-base shadow-md shadow-emerald-500/25">
                🐶
              </div>
              <div>
                <p className="font-display font-bold text-base text-ink leading-tight">
                  I <span className="text-danger">♥</span> dogs!
                </p>
                <p className="text-xs text-emeraldAccent code-font">dog.ceo</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="w-8 h-8 rounded-full text-inkMuted hover:text-danger hover:bg-subtle transition-colors flex items-center justify-center cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Body */}
          <div className="px-5 py-5 min-h-[16rem] flex items-center justify-center">
            {loading && (
              <span className="text-xs text-inkMuted code-font animate-pulse uppercase tracking-wider">
                fetching a good boy…
              </span>
            )}
            {error && (
              <p className="text-sm text-danger bg-dangerSoft rounded-2xl px-4 py-3">
                {error}
              </p>
            )}
            {!error && url && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={url}
                alt="A random dog"
                onLoad={() => setLoading(false)}
                onError={() => {
                  setError("The dogs are shy today. (Image failed to load)");
                  setLoading(false);
                }}
                className={`max-h-80 w-auto rounded-2xl border border-hairline shadow-md ${
                  loading ? "hidden" : "block"
                }`}
              />
            )}
          </div>

          {/* Footer */}
          <div className="px-5 py-3 border-t border-hairline flex justify-end">
            <button
              type="button"
              onClick={fetchDog}
              className="px-4 py-2 rounded-full bg-emeraldSoft text-emeraldAccent text-xs font-semibold hover:opacity-85 transition-opacity inline-flex items-center gap-2 cursor-pointer"
            >
              <span>↻</span>
              <span>Refresh image</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
