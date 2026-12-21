import {
  Cpu,
  Drama,
  ExternalLink,
  Github,
  HeartHandshake,
  Hospital,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import Badge from '../common/Badge';

const projectIcons = {
  Hospital,
  ShieldCheck,
  Cpu,
  Truck,
  HeartHandshake,
  Drama,
};

export default function ProjectCard({ project }) {
  const Icon = projectIcons[project.icon] ?? Cpu;
  const isLive = project.status === 'LIVE';

  return (
    <article className="surface-card surface-card-interactive rounded-2xl p-6 flex flex-col h-full">
      {/* Header Row */}
      <div className="flex items-start justify-between gap-3 mb-5">
        <div className="w-11 h-11 rounded-xl bg-[var(--surface-alt)] border border-[var(--border)] text-accent flex items-center justify-center shrink-0">
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex items-center gap-2">
          <Badge>{project.category}</Badge>
          {isLive && (
            <Badge variant="ok">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--status-ok)] animate-pulse" />
              LIVE
            </Badge>
          )}
        </div>
      </div>

      {/* Title & Stack Summary */}
      <h3 className="text-xl font-bold text-[var(--text)] mb-1.5 leading-snug">
        {project.title}
      </h3>
      <p className="font-mono text-xs text-accent mb-3">{project.shortStack}</p>

      {/* Description */}
      <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-5 flex-1">
        {project.description}
      </p>

      {/* Tech Pills */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-[var(--surface-alt)] border border-[var(--border)] text-[var(--text-muted)]"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2.5 pt-4 border-t border-[var(--border)] mt-auto">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold border border-[var(--border-strong)] bg-[var(--bg)] text-[var(--text)] hover:border-[var(--accent-border)] hover:text-[var(--accent-text)] transition-colors"
          >
            <Github className="w-4 h-4" />
            GitHub
          </a>
        )}
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-accent transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            {project.liveLabel ?? 'Live'}
          </a>
        )}
      </div>
    </article>
  );
}
