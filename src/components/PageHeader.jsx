export default function PageHeader({ icon, title, subtitle, eyebrow }) {
  return (
    <div className="text-center mb-12 sm:mb-14 hero-enter">
      <div className="inline-flex items-center gap-3 mb-5">
        <div className="w-12 h-12 rounded-2xl surface-card flex items-center justify-center text-2xl animate-float-gentle">
          <span aria-hidden="true">{icon}</span>
        </div>
        {eyebrow && (
          <span className="code-font text-xs uppercase tracking-[0.18em] text-accentHover font-semibold">
            {eyebrow}
          </span>
        )}
      </div>
      <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink leading-[1.06] mb-4">
        {title}
      </h1>
      {subtitle && (
        <p className="text-inkSecondary max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
