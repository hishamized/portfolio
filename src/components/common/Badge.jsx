export default function Badge({ children, variant = 'neutral', className = '' }) {
  const styles = {
    neutral:
      'bg-[var(--surface-alt)] text-[var(--text-muted)] border border-[var(--border)]',
    accent: 'badge-accent',
    ok: 'badge-ok',
    highlight: 'badge-highlight',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap ${styles[variant] ?? styles.neutral} ${className}`}
    >
      {children}
    </span>
  );
}
