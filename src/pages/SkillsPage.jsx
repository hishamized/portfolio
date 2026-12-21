import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';
import SectionHeading from '../components/common/SectionHeading';
import AIToolsShowcase from '../components/skills/AIToolsShowcase';
import SkillGroup from '../components/skills/SkillGroup';

export default function SkillsPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredCategories =
    activeCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeCategory);

  return (
    <div className="animate-fade-up">
      {/* Header */}
      <section className="bg-dot-grid border-b border-[var(--border)] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Capabilities"
            title="Technical Arsenal & AI Workflow"
            subtitle="Full-stack engineering skills across enterprise .NET, Laravel, React, databases, and automated testing—supercharged by daily proficiency in AI coding tools."
            className="mb-0"
          />
        </div>
      </section>

      {/* AI Coding Tools Section */}
      <section className="py-16 border-b border-[var(--border)] bg-[var(--surface)]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-accent mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                AI Coding Tools
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text)]">
                AI-Assisted Software Engineering
              </h2>
              <p className="text-sm text-[var(--text-muted)] mt-2 max-w-2xl">
                Experienced integrating AI agents directly into real-world engineering workflows—from
                terminal refactoring and test writing to IDE completions and code review.
              </p>
            </div>
          </div>

          <AIToolsShowcase />
        </div>
      </section>

      {/* Full Technical Skills */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text)]">
                Core Technologies
              </h2>
              <div className="flex items-center gap-4 mt-2 text-xs text-[var(--text-subtle)]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                  Core Proficiency
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[var(--text-subtle)]" />
                  Working Experience
                </span>
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveCategory('all')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                  activeCategory === 'all'
                    ? 'bg-accent border-transparent'
                    : 'bg-[var(--surface)] border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--accent-border)] hover:text-[var(--accent-text)]'
                }`}
              >
                All ({skillCategories.length})
              </button>
              {skillCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-accent border-transparent'
                      : 'bg-[var(--surface)] border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--accent-border)] hover:text-[var(--accent-text)]'
                  }`}
                >
                  {cat.title}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredCategories.map((category) => (
              <SkillGroup key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
