import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { profile } from '../data/portfolioData';
import SectionHeading from '../components/common/SectionHeading';

export default function ContactPage() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard API blocked
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      form.subject.trim() || `Portfolio Inquiry from ${form.name.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Hi Mohammad Hisham,\n\n${form.message.trim()}\n\n— ${form.name.trim()}\n${form.email.trim()}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="animate-fade-up">
      <section className="bg-dot-grid border-b border-[var(--border)] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Contact"
            title="Let's Build Something Great"
            subtitle="Open to full-time Software Development Engineer roles, full-stack consulting, and interesting engineering collaborations."
            className="mb-0"
          />
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-4">
            <div className="surface-card rounded-2xl p-6 space-y-5">
              <h2 className="text-xl font-bold text-[var(--text)]">Direct Details</h2>

              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3 p-3.5 rounded-xl bg-[var(--bg)] border border-[var(--border)]">
                  <div className="flex items-start gap-3 min-w-0">
                    <Mail className="w-4 h-4 text-accent shrink-0 mt-1" />
                    <div className="min-w-0">
                      <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-subtle)]">
                        Email
                      </div>
                      <a
                        href={`mailto:${profile.email}`}
                        className="text-sm font-semibold text-[var(--text)] hover:text-[var(--accent-text)] break-all"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="shrink-0 p-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--accent-text)] hover:border-[var(--accent-border)] transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[var(--status-ok)]" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                <a
                  href={profile.phoneHref}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-[var(--bg)] border border-[var(--border)] hover:border-[var(--accent-border)] transition-colors"
                >
                  <Phone className="w-4 h-4 text-accent shrink-0 mt-1" />
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-subtle)]">
                      Phone
                    </div>
                    <div className="text-sm font-semibold text-[var(--text)]">{profile.phone}</div>
                  </div>
                </a>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[var(--bg)] border border-[var(--border)]">
                  <MapPin className="w-4 h-4 text-accent shrink-0 mt-1" />
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-subtle)]">
                      Location
                    </div>
                    <div className="text-sm font-medium text-[var(--text)]">{profile.location}</div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--border)] flex flex-wrap gap-2.5">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] text-sm font-semibold text-[var(--text)] hover:border-[var(--accent-border)] hover:text-[var(--accent-text)] transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] text-sm font-semibold text-[var(--text)] hover:border-[var(--accent-border)] hover:text-[var(--accent-text)] transition-colors"
                >
                  <Github className="w-4 h-4" />
                  GitHub
                </a>
              </div>

              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download={profile.resumeFileName}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-accent text-sm font-semibold transition-colors"
              >
                <Download className="w-4 h-4" />
                Download Resume (PDF)
              </a>
            </div>
          </div>

          {/* Message Form (opens mailto draft — zero backend needed for GitHub Pages) */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="surface-card rounded-2xl p-6 sm:p-8 space-y-5">
              <div>
                <h2 className="text-xl font-bold text-[var(--text)]">Send a Quick Message</h2>
                <p className="text-xs text-[var(--text-subtle)] mt-1">
                  Opens your default email client with a pre-filled draft to {profile.email}.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[var(--text-muted)]">Your Name</span>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Alex Sharma"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)] transition-all"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[var(--text-muted)]">Your Email</span>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)] transition-all"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[var(--text-muted)]">Subject</span>
                <input
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Opportunity / Collaboration"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)] transition-all"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[var(--text-muted)]">Message</span>
                <textarea
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about the role, project, or idea..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)] transition-all resize-y"
                />
              </label>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-accent font-semibold text-sm transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Compose Email
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
