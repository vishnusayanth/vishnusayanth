export default function SectionHeading({ number, title, eyebrow }) {
  return (
    <div className="mb-12 sm:mb-14">
      <div className="flex items-center gap-3.5 mb-3">
        <span className="px-2.5 py-1 rounded-lg bg-accentSoft text-accentHover code-font text-xs font-semibold tracking-wider">
          {number}
        </span>
        <span
          className="h-[1.5px] flex-1 max-w-[76px] rounded-full"
          style={{
            background:
              "linear-gradient(90deg, var(--accent-primary), var(--accent-cyan), transparent)",
          }}
          aria-hidden="true"
        />
        {eyebrow && (
          <span className="code-font text-[11px] uppercase tracking-[0.18em] text-inkMuted">
            {eyebrow}
          </span>
        )}
      </div>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-ink leading-[1.1]">
        {title}
      </h2>
    </div>
  );
}
