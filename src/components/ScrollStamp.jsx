"use client";

export default function ScrollStamp({ targetId = "about" }) {
  function scrollToTarget() {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <button
      type="button"
      onClick={scrollToTarget}
      aria-label="Scroll down to explore"
      className="group relative w-24 h-24 rounded-full flex items-center justify-center text-inkMuted hover:text-cyanAccent transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full animate-spin-slow"
        aria-hidden="true"
      >
        <defs>
          <path
            id="scrollStampPath"
            d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
          />
        </defs>
        <text
          fill="currentColor"
          fontSize="10.2"
          fontWeight="600"
          letterSpacing="3.4"
          className="code-font uppercase"
        >
          <textPath href="#scrollStampPath" startOffset="0%">
            SCROLL DOWN · EXPLORE ·{" "}
          </textPath>
        </text>
      </svg>
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="w-9 h-9 rounded-full bg-surface border border-hairline flex items-center justify-center text-ink group-hover:bg-accent group-hover:text-white group-hover:border-accent transition-all duration-300 group-hover:translate-y-0.5 shadow-md shadow-blue-500/20">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </span>
      </span>
    </button>
  );
}
