import { useState } from 'react';
import {
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Compass,
  Flag,
  MapPin,
} from 'lucide-react';
import Badge from '../common/Badge';
import ExperienceModal from './ExperienceModal';

export default function JourneyMap({
  items,
  showControls = true,
  defaultExpanded = false,
}) {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [expandedAll, setExpandedAll] = useState(defaultExpanded);
  const selected = selectedIndex !== null ? items[selectedIndex] : null;

  return (
    <div className="space-y-8">
      {/* Route Summary Legend Bar */}
      {showControls && (
        <div className="surface-card rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            <span className="inline-flex items-center gap-1.5 text-accent font-semibold">
              <Compass className="w-4 h-4" />
              CAREER ROUTE
            </span>
            <span className="text-[var(--text-subtle)]">May 2022</span>
            <span className="hidden sm:inline-block w-10 border-t border-dashed border-[var(--accent)]" />
            <span className="text-[var(--text-muted)]">5 Milestones</span>
            <span className="hidden sm:inline-block w-10 border-t border-dashed border-[var(--accent)]" />
            <span className="inline-flex items-center gap-1 text-[var(--status-ok)] font-semibold">
              <Flag className="w-3.5 h-3.5" />
              Present
            </span>
          </div>

          <button
            type="button"
            onClick={() => setExpandedAll((prev) => !prev)}
            className="self-start sm:self-auto px-3.5 py-1.5 rounded-full text-xs font-semibold border border-[var(--border-strong)] bg-[var(--bg)] text-[var(--text)] hover:border-[var(--accent-border)] hover:text-[var(--accent-text)] transition-colors cursor-pointer"
          >
            {expandedAll ? 'Compact View' : 'Expand All Details'}
          </button>
        </div>
      )}

      {/* Journey Map Container */}
      <div className="relative max-w-5xl mx-auto py-4">
        {/* Vertical Route Track */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-5 md:left-1/2 md:-translate-x-1/2 w-[3px] rounded-full bg-[var(--border)]"
        />
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-5 md:left-1/2 md:-translate-x-1/2 w-[3px] rounded-full"
          style={{
            background:
              'linear-gradient(to bottom, var(--accent) 0%, var(--accent-border) 55%, var(--border) 100%)',
          }}
        />

        <ol className="space-y-10 md:space-y-14">
          {items.map((exp, index) => {
            const isLeft = index % 2 === 0;

            return (
              <li
                key={exp.id}
                className="relative grid grid-cols-1 md:grid-cols-2 items-start"
              >
                {/* Waypoint Marker Node */}
                <div
                  className={`absolute left-5 md:left-1/2 -translate-x-1/2 top-5 z-20 flex items-center justify-center rounded-full font-mono text-xs font-bold border-4 border-[var(--bg)] transition-transform duration-200 ${
                    exp.isCurrent
                      ? 'w-11 h-11 bg-accent shadow-lg'
                      : 'w-9 h-9 bg-[var(--surface)] text-[var(--text)] ring-2 ring-[var(--border-strong)]'
                  }`}
                >
                  {exp.isCurrent ? (
                    <>
                      <span
                        className="absolute inset-0 rounded-full animate-ping opacity-25 bg-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <Briefcase className="w-4 h-4 relative" />
                    </>
                  ) : (
                    exp.stopNumber
                  )}
                </div>

                {/* Card Column */}
                <div
                  className={`pl-14 md:pl-0 ${
                    isLeft ? 'md:pr-12 md:col-start-1' : 'md:pl-12 md:col-start-2'
                  }`}
                >
                  {/* Connector tick on desktop */}
                  <div
                    aria-hidden="true"
                    className={`hidden md:block absolute top-9 w-8 h-[2px] border-t-2 border-dashed border-[var(--accent-border)] ${
                      isLeft ? 'right-1/2 mr-[18px]' : 'left-1/2 ml-[18px]'
                    }`}
                  />

                  <article
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedIndex(index)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedIndex(index);
                      }
                    }}
                    aria-label={`View details for ${exp.role} at ${exp.company}`}
                    className={`group surface-card surface-card-interactive rounded-2xl p-6 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                      isLeft ? 'md:text-right' : 'md:text-left'
                    }`}
                  >
                    {/* Header badges */}
                    <div
                      className={`flex flex-wrap items-center gap-2 mb-3 ${
                        isLeft ? 'md:justify-end' : 'md:justify-start'
                      }`}
                    >
                      <span className="font-mono text-[11px] font-semibold text-accent uppercase tracking-wider">
                        Stop {exp.stopNumber}
                      </span>
                      {exp.isCurrent ? (
                        <Badge variant="ok">Current</Badge>
                      ) : (
                        <Badge>{exp.milestone}</Badge>
                      )}
                      <Badge variant="neutral">{exp.mode}</Badge>
                    </div>

                    {/* Title & Company */}
                    <h3 className="text-xl font-bold text-[var(--text)] leading-snug">
                      {exp.company}
                    </h3>
                    <p className="text-base font-semibold text-accent mt-0.5">
                      {exp.role}
                    </p>

                    {/* Date & Location */}
                    <div
                      className={`flex flex-wrap items-center gap-x-4 gap-y-1 mt-2.5 text-xs text-[var(--text-subtle)] ${
                        isLeft ? 'md:justify-end' : 'md:justify-start'
                      }`}
                    >
                      <span className="inline-flex items-center gap-1 font-mono">
                        <Calendar className="w-3.5 h-3.5" />
                        {exp.date}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-accent" />
                        {exp.location}
                      </span>
                    </div>

                    {/* Summary */}
                    <p className="mt-3 text-sm text-[var(--text-muted)] leading-relaxed">
                      {exp.summary}
                    </p>

                    {/* Optional Expanded Bullet Points */}
                    {expandedAll && (
                      <ul className="mt-4 pt-4 border-t border-[var(--border)] space-y-2 text-left">
                        {exp.responsibilities.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs text-[var(--text-muted)] leading-relaxed"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Stack Chips */}
                    <div
                      className={`flex flex-wrap gap-1.5 mt-4 ${
                        isLeft ? 'md:justify-end' : 'md:justify-start'
                      }`}
                    >
                      {exp.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-[var(--surface-alt)] border border-[var(--border)] text-[var(--text-muted)]"
                        >
                          {tech}
                        </span>
                      ))}
                      {exp.stack.length > 4 && (
                        <span className="px-2 py-0.5 rounded-md text-[11px] font-mono text-[var(--text-subtle)]">
                          +{exp.stack.length - 4}
                        </span>
                      )}
                    </div>

                    {/* Action hint */}
                    <div
                      className={`mt-4 pt-3 border-t border-[var(--border)] flex items-center gap-1 text-xs font-semibold text-accent uppercase tracking-wide ${
                        isLeft ? 'md:justify-end' : 'md:justify-start'
                      }`}
                    >
                      <span>View Responsibilities</span>
                      <ChevronRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </div>
                  </article>
                </div>
              </li>
            );
          })}
        </ol>

        {/* Origin Marker at Bottom */}
        <div className="relative mt-10 flex items-center md:justify-center pl-14 md:pl-0">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--surface)] border border-[var(--border-strong)] font-mono text-xs text-[var(--text-muted)] shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
            Journey Start • May 2022 (Front End Developer @ EllMenus)
          </div>
        </div>
      </div>

      {/* Modal for Detailed Responsibilities */}
      <ExperienceModal
        experience={selected}
        onClose={() => setSelectedIndex(null)}
        hasPrev={selectedIndex !== null && selectedIndex > 0}
        hasNext={selectedIndex !== null && selectedIndex < items.length - 1}
        onPrev={() => setSelectedIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : prev))}
        onNext={() =>
          setSelectedIndex((prev) =>
            prev !== null && prev < items.length - 1 ? prev + 1 : prev
          )
        }
        positionLabel={
          selectedIndex !== null ? `${selectedIndex + 1} of ${items.length}` : undefined
        }
      />
    </div>
  );
}
