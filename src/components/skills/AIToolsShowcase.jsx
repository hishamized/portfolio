import { Bot, CheckCircle2, Sparkles, TerminalSquare } from 'lucide-react';
import { aiTools } from '../../data/portfolioData';
import Badge from '../common/Badge';

const toolIcons = {
  'claude-code': TerminalSquare,
  'github-copilot': Bot,
  'google-antigravity': Sparkles,
};

export default function AIToolsShowcase({ compact = false }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {aiTools.map((tool) => {
        const Icon = toolIcons[tool.id] ?? Sparkles;

        return (
          <article
            key={tool.id}
            className="surface-card surface-card-interactive rounded-2xl p-6 flex flex-col relative overflow-hidden"
          >
            {/* Top accent hairline */}
            <div className="absolute inset-x-0 top-0 h-1 bg-[var(--accent)] opacity-80" />

            <div className="flex items-start justify-between gap-3 mb-4 pt-1">
              <div className="w-11 h-11 rounded-xl badge-accent flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <Badge variant="ok">{tool.level}</Badge>
            </div>

            <div className="mb-3">
              <h3 className="text-xl font-bold text-[var(--text)]">{tool.name}</h3>
              <p className="font-mono text-xs text-[var(--text-subtle)] mt-0.5">{tool.vendor}</p>
            </div>

            <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-5">
              {tool.summary}
            </p>

            {/* Proficiency Meter */}
            <div className="mb-5">
              <div className="flex items-center justify-between text-xs font-mono mb-1.5">
                <span className="text-[var(--text-subtle)] uppercase tracking-wider">
                  Workflow Proficiency
                </span>
                <span className="font-semibold text-accent">{tool.proficiency}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-[var(--surface-alt)] border border-[var(--border)] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[var(--accent)] transition-all duration-700"
                  style={{ width: `${tool.proficiency}%` }}
                />
              </div>
            </div>

            {!compact && (
              <ul className="mt-auto pt-4 border-t border-[var(--border)] space-y-2">
                {tool.useCases.map((useCase) => (
                  <li
                    key={useCase}
                    className="flex items-start gap-2 text-xs text-[var(--text-muted)] leading-relaxed"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                    <span>{useCase}</span>
                  </li>
                ))}
              </ul>
            )}
          </article>
        );
      })}
    </div>
  );
}
