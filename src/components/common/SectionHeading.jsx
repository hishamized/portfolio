export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className = '',
}) {
  const isCenter = align === 'center';

  return (
    <div className={`${isCenter ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'} mb-12 ${className}`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-accent mb-3">
          <span className="w-6 h-px bg-[var(--accent)]" />
          {eyebrow}
          {isCenter && <span className="w-6 h-px bg-[var(--accent)]" />}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[var(--text)] mb-3">
        {title}
      </h2>
      <div
        className={`h-1 w-14 rounded-full bg-[var(--accent)] ${isCenter ? 'mx-auto' : ''} mb-4`}
      />
      {subtitle && (
        <p className="text-base text-[var(--text-muted)] leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}
