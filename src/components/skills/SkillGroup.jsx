import {
  Code2,
  Database,
  GitBranch,
  Layers,
  LayoutTemplate,
  TestTube2,
  Users,
} from 'lucide-react';

const categoryIcons = {
  frontend: LayoutTemplate,
  languages: Code2,
  frameworks: Layers,
  databases: Database,
  vcs: GitBranch,
  collaboration: Users,
  testing: TestTube2,
};

export default function SkillGroup({ category }) {
  const Icon = categoryIcons[category.id] ?? Code2;

  return (
    <section className="surface-card rounded-2xl p-6 flex flex-col">
      <div className="flex items-start gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-[var(--surface-alt)] border border-[var(--border)] text-accent flex items-center justify-center shrink-0">
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-[var(--text)]">{category.title}</h3>
          <p className="text-xs text-[var(--text-muted)] mt-0.5 leading-relaxed">
            {category.description}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mt-auto pt-2">
        {category.skills.map((skill) => (
          <div
            key={skill.name}
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium border transition-colors ${
              skill.level === 'Core'
                ? 'bg-[var(--bg)] border-[var(--border-strong)] text-[var(--text)] hover:border-[var(--accent-border)]'
                : 'bg-[var(--surface-alt)] border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--accent-border)]'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                skill.level === 'Core' ? 'bg-[var(--accent)]' : 'bg-[var(--text-subtle)]'
              }`}
              aria-hidden="true"
            />
            {skill.name}
          </div>
        ))}
      </div>
    </section>
  );
}
