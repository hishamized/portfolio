import { useEffect } from 'react';
import { Briefcase, Calendar, CheckCircle2, MapPin, X } from 'lucide-react';
import Badge from '../common/Badge';

export default function ExperienceModal({ experience, onClose }) {
  useEffect(() => {
    if (!experience) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [experience, onClose]);

  if (!experience) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="experience-modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="animate-modal-in relative w-full max-w-2xl max-h-[88vh] flex flex-col rounded-2xl bg-[var(--surface)] border border-[var(--border-strong)] shadow-2xl overflow-hidden">
        {/* Top accent rail */}
        <div className="h-1.5 w-full bg-[var(--accent)]" />

        {/* Header */}
        <div className="px-6 sm:px-8 pt-6 pb-5 border-b border-[var(--border)] flex items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-semibold text-accent">
                STOP {experience.stopNumber}
              </span>
              {experience.isCurrent ? (
                <Badge variant="ok">Current Role</Badge>
              ) : (
                <Badge>{experience.milestone}</Badge>
              )}
              <Badge>{experience.mode}</Badge>
            </div>

            <h3
              id="experience-modal-title"
              className="text-2xl font-bold text-[var(--text)]"
            >
              {experience.role}
            </h3>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-accent">
                <Briefcase className="w-4 h-4" />
                {experience.company}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs">
                <Calendar className="w-3.5 h-3.5" />
                {experience.date}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs">
                <MapPin className="w-3.5 h-3.5" />
                {experience.location}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close details modal"
            className="shrink-0 w-9 h-9 rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)] hover:text-[var(--accent-text)] hover:border-[var(--accent-border)] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 sm:px-8 py-6 overflow-y-auto space-y-6">
          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-subtle)] mb-3">
              Key Responsibilities &amp; Impact
            </h4>
            <ul className="space-y-3">
              {experience.responsibilities.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm text-[var(--text-muted)] leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-subtle)] mb-3">
              Core Stack &amp; Focus
            </h4>
            <div className="flex flex-wrap gap-2">
              {experience.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md text-xs font-mono bg-[var(--surface-alt)] border border-[var(--border)] text-[var(--text)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 sm:px-8 py-4 border-t border-[var(--border)] bg-[var(--surface-alt)]/50 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-accent font-semibold text-sm transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
