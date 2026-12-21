import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MapPin,
  X,
} from 'lucide-react';
import Badge from '../common/Badge';

export default function ExperienceModal({
  experience,
  onClose,
  onPrev,
  onNext,
  hasPrev = false,
  hasNext = false,
  positionLabel,
}) {
  useEffect(() => {
    if (!experience) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && hasPrev && onPrev) {
        onPrev();
      } else if (event.key === 'ArrowRight' && hasNext && onNext) {
        onNext();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [experience, onClose, onPrev, onNext, hasPrev, hasNext]);

  if (!experience || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="experience-modal-title"
    >
      {/* Full-viewport Backdrop */}
      <div
        className="animate-backdrop-in fixed inset-0 bg-black/65 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Centered Dialog Panel */}
      <div className="animate-modal-in relative z-10 w-full max-w-2xl max-h-[88dvh] flex flex-col rounded-2xl bg-[var(--surface)] border border-[var(--border-strong)] shadow-2xl overflow-hidden my-auto">
        {/* Top Accent Rail */}
        <div className="h-1.5 w-full shrink-0 bg-[var(--accent)]" />

        {/* Header */}
        <div className="shrink-0 px-5 sm:px-7 pt-5 pb-4 border-b border-[var(--border)] bg-[var(--surface)]">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold text-accent tracking-wider">
                  STOP {experience.stopNumber}
                </span>
                {experience.isCurrent ? (
                  <Badge variant="ok">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--status-ok)] animate-pulse" />
                    Current Role
                  </Badge>
                ) : (
                  <Badge>{experience.milestone}</Badge>
                )}
                <Badge>{experience.mode}</Badge>
              </div>

              <h3
                id="experience-modal-title"
                className="text-xl sm:text-2xl font-extrabold text-[var(--text)] leading-tight"
              >
                {experience.role}
              </h3>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm">
                <span className="inline-flex items-center gap-1.5 font-semibold text-accent">
                  <Briefcase className="w-4 h-4 shrink-0" />
                  {experience.company}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-subtle)]">
                  <Calendar className="w-3.5 h-3.5 shrink-0" />
                  {experience.date}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-subtle)]">
                  <MapPin className="w-3.5 h-3.5 shrink-0 text-accent" />
                  {experience.location}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close responsibilities modal"
              title="Close (Esc)"
              className="shrink-0 w-9 h-9 rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)] hover:text-[var(--accent-text)] hover:border-[var(--accent-border)] flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-5 sm:py-6 space-y-6">
          {/* Role Overview Callout */}
          <div className="rounded-xl bg-[var(--surface-alt)] border border-[var(--border)] px-4 py-3.5">
            <p className="text-sm text-[var(--text)] leading-relaxed">
              {experience.summary}
            </p>
          </div>

          {/* Responsibilities */}
          <div>
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--text-subtle)] mb-3.5">
              Key Responsibilities &amp; Impact ({experience.responsibilities.length})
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

          {/* Core Stack */}
          <div>
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--text-subtle)] mb-3">
              Core Stack &amp; Focus
            </h4>
            <div className="flex flex-wrap gap-2">
              {experience.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[var(--bg)] border border-[var(--border)] text-[var(--text)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer with Role Stepper */}
        <div className="shrink-0 px-5 sm:px-7 py-3.5 border-t border-[var(--border)] bg-[var(--surface-alt)]/70 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {onPrev && onNext && (
              <>
                <button
                  type="button"
                  onClick={onPrev}
                  disabled={!hasPrev}
                  aria-label="Previous role"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent-border)] hover:text-[var(--accent-text)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  Prev
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  disabled={!hasNext}
                  aria-label="Next role"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent-border)] hover:text-[var(--accent-text)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  Next
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </>
            )}
            {positionLabel && (
              <span className="hidden sm:inline font-mono text-[11px] text-[var(--text-subtle)] ml-1">
                {positionLabel}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-accent font-semibold text-xs sm:text-sm transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
