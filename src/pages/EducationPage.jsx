import {
  Award,
  BadgeCheck,
  Calendar,
  CheckCircle2,
  GraduationCap,
  Laptop,
  MapPin,
} from 'lucide-react';
import { education, trainings } from '../data/portfolioData';
import SectionHeading from '../components/common/SectionHeading';
import Badge from '../components/common/Badge';

export default function EducationPage() {
  const internships = trainings.filter((t) => t.type === 'Internship');
  const courses = trainings.filter((t) => t.type === 'Training');

  return (
    <div className="animate-fade-up">
      {/* Header */}
      <section className="bg-dot-grid border-b border-[var(--border)] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Academic Background"
            title="Education, Internships & Trainings"
            subtitle="Formal Computer Science degrees with a zero-backlog record, paired with intensive internships and verified technical trainings."
            className="mb-0"
          />
        </div>
      </section>

      {/* Degrees */}
      <section className="py-16 border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-[var(--text)] mb-8 flex items-center gap-2.5">
            <GraduationCap className="w-6 h-6 text-accent" />
            Academic Degrees
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {education.map((edu) => (
              <article
                key={edu.id}
                className="surface-card surface-card-interactive rounded-2xl p-8 flex flex-col relative overflow-hidden"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-[var(--accent)]" />

                <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pt-1">
                  <div className="w-12 h-12 rounded-xl badge-accent flex items-center justify-center">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="ok">
                      <BadgeCheck className="w-3.5 h-3.5" />
                      {edu.record}
                    </Badge>
                    <Badge variant="highlight">{edu.grade}</Badge>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-[var(--text)]">{edu.degree}</h3>
                <p className="text-base text-[var(--text-muted)] mt-1">{edu.field}</p>

                <p className="text-sm font-semibold text-accent mt-3">{edu.institution}</p>

                <div className="flex flex-wrap items-center gap-4 mt-2 text-xs text-[var(--text-subtle)]">
                  <span className="inline-flex items-center gap-1 font-mono">
                    <Calendar className="w-3.5 h-3.5" />
                    {edu.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-accent" />
                    {edu.location}
                  </span>
                </div>

                <p className="mt-5 pt-4 border-t border-[var(--border)] text-sm text-[var(--text-muted)] leading-relaxed">
                  {edu.highlight}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Internships */}
      <section className="py-16 border-b border-[var(--border)] bg-[var(--surface)]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-[var(--text)] mb-8 flex items-center gap-2.5">
            <Laptop className="w-6 h-6 text-accent" />
            Internships ({internships.length})
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {internships.map((item) => (
              <article
                key={item.id}
                className="surface-card surface-card-interactive rounded-2xl p-6 flex flex-col"
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <Badge variant="accent">{item.type}</Badge>
                  <Badge>{item.mode}</Badge>
                </div>

                <h3 className="text-xl font-bold text-[var(--text)]">{item.organization}</h3>
                <p className="text-sm font-semibold text-accent mt-0.5">{item.role}</p>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 text-xs text-[var(--text-subtle)]">
                  <span className="inline-flex items-center gap-1 font-mono">
                    <Calendar className="w-3.5 h-3.5" />
                    {item.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {item.location}
                  </span>
                </div>

                <p className="text-sm text-[var(--text-muted)] mt-3 leading-relaxed">
                  {item.summary}
                </p>

                <ul className="mt-4 pt-4 border-t border-[var(--border)] space-y-2">
                  {item.details.map((detail, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs text-[var(--text-muted)] leading-relaxed"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Trainings & Certifications */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-[var(--text)] mb-8 flex items-center gap-2.5">
            <Award className="w-6 h-6 text-accent" />
            Trainings &amp; Certifications ({courses.length})
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {courses.map((item) => (
              <article
                key={item.id}
                className="surface-card surface-card-interactive rounded-2xl p-6 flex flex-col"
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <Badge variant="highlight">{item.type}</Badge>
                  <Badge>{item.mode}</Badge>
                </div>

                <h3 className="text-xl font-bold text-[var(--text)]">{item.organization}</h3>
                <p className="text-sm font-semibold text-accent mt-0.5">{item.role}</p>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 text-xs text-[var(--text-subtle)]">
                  <span className="inline-flex items-center gap-1 font-mono">
                    <Calendar className="w-3.5 h-3.5" />
                    {item.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {item.location}
                  </span>
                </div>

                <p className="text-sm text-[var(--text-muted)] mt-3 leading-relaxed">
                  {item.summary}
                </p>

                {item.certificateId && (
                  <div className="mt-4 px-3 py-2 rounded-lg bg-[var(--surface-alt)] border border-[var(--border)] font-mono text-[11px] text-[var(--text-muted)] break-all">
                    <span className="text-accent font-semibold">Certificate ID: </span>
                    {item.certificateId}
                  </div>
                )}

                <ul className="mt-4 pt-4 border-t border-[var(--border)] space-y-2">
                  {item.details.map((detail, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs text-[var(--text-muted)] leading-relaxed"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
