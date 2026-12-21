import { useState } from 'react';
import { Github } from 'lucide-react';
import { profile, projectCategories, projects } from '../data/portfolioData';
import SectionHeading from '../components/common/SectionHeading';
import ProjectCard from '../components/projects/ProjectCard';

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <div className="animate-fade-up">
      <section className="bg-dot-grid border-b border-[var(--border)] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Selected Work"
            title="Projects & Case Studies"
            subtitle="A collection of enterprise software, research tools, machine-learning pipelines, and full-stack web apps built to solve real problems."
            className="mb-8"
          />

          {/* Filter Bar */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {projectCategories.map((category) => {
              const count =
                category === 'All'
                  ? projects.length
                  : projects.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                    selectedCategory === category
                      ? 'bg-accent border-transparent shadow-sm'
                      : 'bg-[var(--surface)] border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--accent-border)] hover:text-[var(--accent-text)]'
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          <div className="mt-14 surface-card rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-[var(--text)]">
                Want to explore more code?
              </h3>
              <p className="text-sm text-[var(--text-muted)] mt-0.5">
                Check out my GitHub profile for repositories, experiments, and contributions.
              </p>
            </div>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-sm font-semibold transition-colors shrink-0"
            >
              <Github className="w-4 h-4" />
              Visit GitHub
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
