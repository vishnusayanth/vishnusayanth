"use client";

import { useState } from "react";

export default function JokeWidget({ open: controlledOpen, onOpenChange } = {}) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const open = controlledOpen !== undefined ? controlledOpen : uncontrolledOpen;
  const setOpen = (next) => {
    if (controlledOpen === undefined) setUncontrolledOpen(next);
    onOpenChange?.(next);
  };
  const [joke, setJoke] = useState(null); // { setup, punchline }
  const [isDark, setIsDark] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [confirmDark, setConfirmDark] = useState(false);

  async function fetchJoke(dark) {
    setLoading(true);
    setError(null);
    setRevealed(false);
    try {
      const url = dark
        ? "https://v2.jokeapi.dev/joke/dark"
        : "https://official-joke-api.appspot.com/random_joke";
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setJoke({
        setup: data.setup || data.joke || "No joke found.",
        punchline: data.punchline || data.delivery || null,
      });
    } catch (err) {
      setError(`Couldn't fetch a joke. (${err.message})`);
    } finally {
      setLoading(false);
    }
  }

  function openWith(dark) {
    setIsDark(dark);
    setOpen(true);
    fetchJoke(dark);
  }

  function close() {
    setOpen(false);
    setConfirmDark(false);
    setJoke(null);
    setError(null);
  }

  return (
    <>
      {/* Floating button */}
      <button
        type="button"
        onClick={() => (open ? close() : openWith(false))}
        aria-label="Get a joke"
        title="Get a joke"
        className="fixed bottom-6 left-6 z-50 w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/35 hover:scale-105 hover:-translate-y-0.5 transition-all flex items-center justify-center text-2xl cursor-pointer"
      >
        {open ? (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <span aria-hidden="true">😂</span>
        )}
      </button>

      {/* Panel */}
      {open && (
        <div className="chat-panel fixed bottom-24 left-6 z-50 w-[calc(100vw-3rem)] sm:w-[24rem] rounded-3xl surface-panel overflow-hidden">
          {/* Header */}
          <div className="px-5 py-4 border-b border-hairline flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white flex items-center justify-center text-base shadow-md shadow-violet-500/25">
                {isDark ? "🌚" : "😂"}
              </div>
              <div>
                <p className="font-display font-bold text-base text-ink leading-tight">
                  {isDark ? "Dark Joke" : "Random Joke"}
                </p>
                <p className="text-xs text-violetAccent code-font">
                  {isDark ? "jokeapi.dev" : "official-joke-api"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => fetchJoke(isDark)}
                aria-label="New joke"
                title="New joke"
                className="w-8 h-8 rounded-full text-inkMuted hover:text-ink hover:bg-subtle transition-colors flex items-center justify-center cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 4v5h5M20 20v-5h-5M5 9a8 8 0 0114-3M19 15a8 8 0 01-14 3"
                  />
                </svg>
              </button>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="w-8 h-8 rounded-full text-inkMuted hover:text-danger hover:bg-subtle transition-colors flex items-center justify-center cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="px-5 py-5 min-h-[8.5rem]">
            {confirmDark ? (
              <div>
                <p className="text-sm font-semibold text-ink mb-2 flex items-center gap-2">
                  <span aria-hidden="true">⚠️</span>
                  <span>Dark joke warning</span>
                </p>
                <p className="text-sm text-inkSecondary leading-relaxed mb-5">
                  Some dark jokes can be really offensive. Do you still want one?
                </p>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmDark(false)}
                    className="px-4 py-2 rounded-full btn-secondary text-xs font-medium cursor-pointer"
                  >
                    No
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmDark(false);
                      setIsDark(true);
                      fetchJoke(true);
                    }}
                    className="px-4 py-2 rounded-full btn-primary text-xs font-medium cursor-pointer"
                  >
                    Yes
                  </button>
                </div>
              </div>
            ) : loading ? (
              <div className="flex items-center justify-center py-8">
                <span className="text-xs text-inkMuted code-font animate-pulse uppercase tracking-wider">
                  loading joke…
                </span>
              </div>
            ) : error ? (
              <p className="text-sm text-danger bg-dangerSoft rounded-2xl px-4 py-3">
                {error}
              </p>
            ) : joke ? (
              <div>
                <p className="text-sm text-ink leading-relaxed mb-4">{joke.setup}</p>
                {joke.punchline &&
                  (revealed ? (
                    <p className="text-sm text-ink leading-relaxed bg-violetSoft rounded-2xl px-4 py-3 font-medium">
                      {joke.punchline}
                    </p>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setRevealed(true)}
                      className="px-4 py-2 rounded-full bg-violetSoft text-violetAccent text-xs font-semibold hover:opacity-85 transition-opacity cursor-pointer"
                    >
                      view punchline?
                    </button>
                  ))}
              </div>
            ) : null}
          </div>

          {/* Footer */}
          {!confirmDark && (
            <div className="px-5 py-3 border-t border-hairline flex justify-end">
              <button
                type="button"
                onClick={() => setConfirmDark(true)}
                className="px-4 py-1.5 rounded-full btn-secondary text-xs font-medium cursor-pointer"
              >
                🌚 Dark joke ?
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
