import { Briefcase, Clock, Globe2, Layers } from 'lucide-react';
import { experiences } from '../data/portfolioData';
import SectionHeading from '../components/common/SectionHeading';
import JourneyMap from '../components/experience/JourneyMap';

const highlights = [
  { icon: Briefcase, label: 'Roles Held', value: '5 Positions' },
  { icon: Clock, label: 'Timeline', value: 'May 2022 – Present' },
  { icon: Globe2, label: 'Work Modes', value: 'OnSite • Hybrid • Remote' },
  { icon: Layers, label: 'Core Arc', value: 'FE → Backend → FS → SDE' },
];

export default function ExperiencePage() {
  return (
    <div className="animate-fade-up">
      {/* Page Header */}
      <section className="bg-dot-grid border-b border-[var(--border)] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Job History"
            title="Experience Journey Map"
            subtitle="Trace my progression across startups, mentorship platforms, remote global teams, and enterprise ASP.NET Core engineering. Click any card for the full breakdown."
            className="mb-10"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="surface-card rounded-xl p-4 flex items-center gap-3.5"
                >
                  <div className="w-10 h-10 rounded-lg badge-accent flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-subtle)]">
                      {item.label}
                    </div>
                    <div className="text-sm font-bold text-[var(--text)]">{item.value}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Full Journey Map */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <JourneyMap items={experiences} showControls />
        </div>
      </section>
    </div>
  );
}
