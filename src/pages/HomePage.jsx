import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  MapPin,
  Terminal,
} from 'lucide-react';
import {
  education,
  experiences,
  heroStats,
  profile,
  projects,
} from '../data/portfolioData';
import SectionHeading from '../components/common/SectionHeading';
import Badge from '../components/common/Badge';
import JourneyMap from '../components/experience/JourneyMap';
import AIToolsShowcase from '../components/skills/AIToolsShowcase';
import ProjectCard from '../components/projects/ProjectCard';

export default function HomePage() {
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <div className="animate-fade-up">
      {/* Hero Section */}
      <section className="relative bg-dot-grid border-b border-[var(--border)] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="ok">
                  <span className="w-2 h-2 rounded-full bg-[var(--status-ok)] animate-pulse" />
                  {profile.availability}
                </Badge>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-subtle)]">
                  <MapPin className="w-3.5 h-3.5 text-accent" />
                  {profile.shortLocation}
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-[var(--text)]">
                Hi, I&apos;m{' '}
                <span className="text-accent">{profile.name}</span>
              </h1>

              <p className="text-lg sm:text-xl text-[var(--text-muted)] leading-relaxed max-w-2xl">
                {profile.headline}
              </p>

              <p className="text-sm sm:text-base text-[var(--text-subtle)] leading-relaxed max-w-2xl">
                {profile.summary}
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent font-semibold text-sm shadow-sm transition-colors"
                >
                  Let&apos;s Connect
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download={profile.resumeFileName}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent-border)] hover:text-[var(--accent-text)] font-semibold text-sm transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent-border)] hover:text-[var(--accent-text)] font-semibold text-sm transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent-border)] hover:text-[var(--accent-text)] font-semibold text-sm transition-colors"
                >
                  <Github className="w-4 h-4" />
                  GitHub
                </a>
              </div>
            </div>

            {/* Right Engineering Snapshot Card */}
            <div className="lg:col-span-5">
              <div className="surface-card rounded-2xl overflow-hidden">
                <div className="px-5 py-3 border-b border-[var(--border)] bg-[var(--surface-alt)] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent)]" />
                  </div>
                  <span className="font-mono text-[11px] text-[var(--text-subtle)] inline-flex items-center gap-1.5">
                    <Terminal className="w-3 h-3 text-accent" />
                    engineer.profile.json
                  </span>
                </div>

                <div className="p-6 space-y-5">
                  <div className="grid grid-cols-2 gap-3">
                    {heroStats.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-xl p-4 bg-[var(--bg)] border border-[var(--border)]"
                      >
                        <div className="font-display text-2xl font-extrabold text-accent">
                          {stat.value}
                        </div>
                        <div className="text-xs font-semibold text-[var(--text)] mt-0.5">
                          {stat.label}
                        </div>
                        <div className="font-mono text-[11px] text-[var(--text-subtle)] mt-0.5">
                          {stat.note}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-[var(--border)] space-y-2.5">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-subtle)]">
                      Current Focus
                    </div>
                    <ul className="space-y-2 text-sm text-[var(--text-muted)]">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        <span>SDE @ Almuqeet Systems — ASP.NET Core, CQRS &amp; RMS</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        <span>AI-Assisted Engineering with Claude Code &amp; Copilot</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        <span>M.Tech CSE — University of Kashmir (Zero Backlogs)</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Journey Map Section */}
      <section className="py-20 bg-[var(--bg)] border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Career Timeline"
            title="Job History Journey Map"
            subtitle="From front-end foundations to enterprise ASP.NET Core software engineering. Click any stop along the route to inspect detailed responsibilities."
          />

          <JourneyMap items={experiences} />

          <div className="text-center mt-10">
            <Link
              to="/experience"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] text-sm font-semibold text-[var(--text)] hover:border-[var(--accent-border)] hover:text-[var(--accent-text)] transition-colors"
            >
              Open Full Experience Page
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* AI Coding Tools Highlight */}
      <section className="py-20 bg-[var(--surface)]/50 border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="AI-Augmented Engineering"
            title="Proficiency with AI Coding Tools"
            subtitle="Pairing strong engineering fundamentals with modern agentic coding tools to accelerate delivery, strengthen test coverage, and ship cleaner architecture."
          />

          <AIToolsShowcase compact />

          <div className="text-center mt-10">
            <Link
              to="/skills"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] text-sm font-semibold text-[var(--text)] hover:border-[var(--accent-border)] hover:text-[var(--accent-text)] transition-colors"
            >
              Explore Full Technical Arsenal
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-[var(--bg)] border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Selected Work"
            title="Featured Projects"
            subtitle="Enterprise systems, research metadata platforms, and machine-learning pipelines built across .NET, Laravel, React, and Python."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent font-semibold text-sm transition-colors"
            >
              View All {projects.length} Projects
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Education Snapshot */}
      <section className="py-20 bg-[var(--surface)]/50 border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Academics & Credentials"
            title="Education & Trainings"
            subtitle="Zero-backlog academic track record backed by 5 internships and specialized full-stack trainings."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {education.map((edu) => (
              <article
                key={edu.id}
                className="surface-card surface-card-interactive rounded-2xl p-6 sm:p-8 flex flex-col"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="w-11 h-11 rounded-xl badge-accent flex items-center justify-center">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <Badge variant="ok">
                    <Award className="w-3.5 h-3.5" />
                    {edu.record}
                  </Badge>
                </div>

                <h3 className="text-xl font-bold text-[var(--text)]">{edu.degree}</h3>
                <p className="text-sm text-[var(--text-muted)] mt-0.5">{edu.field}</p>
                <p className="text-sm font-semibold text-accent mt-2">
                  {edu.institution} • <span className="text-[var(--text-subtle)] font-normal">{edu.location}</span>
                </p>

                <div className="flex flex-wrap items-center gap-3 mt-4">
                  <span className="font-mono text-xs text-[var(--text-subtle)]">{edu.date}</span>
                  <Badge variant="highlight">{edu.grade}</Badge>
                </div>

                <p className="text-sm text-[var(--text-muted)] mt-4 leading-relaxed">
                  {edu.highlight}
                </p>
              </article>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/education"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] text-sm font-semibold text-[var(--text)] hover:border-[var(--accent-border)] hover:text-[var(--accent-text)] transition-colors"
            >
              View Education, Internships &amp; Certificates
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-[var(--bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="surface-card rounded-3xl p-10 sm:p-14 bg-dot-grid">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text)] mb-4">
              Let&apos;s Build Something Great
            </h2>
            <p className="text-[var(--text-muted)] max-w-xl mx-auto mb-8 leading-relaxed">
              I&apos;m always open to discussing software engineering roles, full-stack
              architecture, or collaboration opportunities.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent font-semibold text-sm transition-colors"
              >
                Get in Touch
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent-border)] hover:text-[var(--accent-text)] font-semibold text-sm transition-colors"
              >
                {profile.email}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
