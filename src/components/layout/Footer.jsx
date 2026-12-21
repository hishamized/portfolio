import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { navLinks, profile } from '../../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[var(--border)]">
          {/* Brand & Summary */}
          <div className="md:col-span-5 space-y-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 font-display text-xl font-extrabold text-[var(--text)]"
            >
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-accent text-xs font-mono font-bold">
                {profile.initials}
              </span>
              {profile.name}
            </Link>
            <p className="text-sm text-[var(--text-muted)] max-w-sm leading-relaxed">
              Software Development Engineer focused on scalable enterprise software, clean
              architecture, and modern full-stack + AI-assisted workflows.
            </p>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[var(--text-subtle)]">
              <MapPin className="w-3.5 h-3.5 text-accent" />
              {profile.location}
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[var(--text-subtle)] mb-4">
              Pages
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-[var(--text-muted)] hover:text-[var(--accent-text)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[var(--text-subtle)] mb-4">
              Let&apos;s Connect
            </h3>
            <div className="space-y-3">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-2.5 text-sm text-[var(--text-muted)] hover:text-[var(--accent-text)] transition-colors"
              >
                <Mail className="w-4 h-4 text-accent shrink-0" />
                {profile.email}
              </a>
              <a
                href={profile.phoneHref}
                className="flex items-center gap-2.5 text-sm text-[var(--text-muted)] hover:text-[var(--accent-text)] transition-colors"
              >
                <Phone className="w-4 h-4 text-accent shrink-0" />
                {profile.phone}
              </a>
              <div className="flex items-center gap-2.5 pt-2">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-xs font-medium text-[var(--text)] hover:border-[var(--accent-border)] hover:text-[var(--accent-text)] transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  LinkedIn
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-xs font-medium text-[var(--text)] hover:border-[var(--accent-border)] hover:text-[var(--accent-text)] transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-subtle)]">
          <p>&copy; {year} {profile.name}. All rights reserved.</p>
          <p className="font-mono">Built with React, Tailwind CSS &amp; Vite • Hosted on GitHub Pages</p>
        </div>
      </div>
    </footer>
  );
}
