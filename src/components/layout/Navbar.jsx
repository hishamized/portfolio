import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Download, Menu, X } from 'lucide-react';
import { navLinks, profile } from '../../data/portfolioData';
import ThemeToggle from '../common/ThemeToggle';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-[var(--nav-bg)] backdrop-blur-md border-b border-[var(--border)] shadow-sm'
          : 'bg-[var(--bg)]/85 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4"
      >
        {/* Brand */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-display text-xl font-extrabold tracking-tight text-[var(--text)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-md"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-accent text-xs font-mono font-bold tracking-wider">
            {profile.initials}
          </span>
          <span className="hidden sm:inline">
            Hisham<span className="text-accent">.</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1 bg-[var(--surface)]/80 border border-[var(--border)] rounded-full p-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `px-3.5 py-1.5 rounded-full text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-accent shadow-sm'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--surface-alt)]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            download={profile.resumeFileName}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent-border)] hover:text-[var(--accent-text)] transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Resume
          </a>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent-border)] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer (portaled outside sticky backdrop-blur header) */}
      {mobileOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="md:hidden fixed inset-x-0 top-16 bottom-0 z-[90] bg-[var(--bg)] border-t border-[var(--border)] flex flex-col p-6 gap-2 overflow-y-auto">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `px-4 py-3.5 rounded-xl text-base font-semibold transition-colors border ${
                    isActive
                      ? 'badge-accent'
                      : 'border-transparent text-[var(--text)] hover:bg-[var(--surface)] hover:border-[var(--border)]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            <div className="mt-4 pt-4 border-t border-[var(--border)] flex flex-col gap-3">
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download={profile.resumeFileName}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-accent font-semibold text-sm transition-colors"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
              <p className="text-center text-xs text-[var(--text-subtle)] font-mono">
                {profile.shortLocation}
              </p>
            </div>
          </div>,
          document.body
        )}
    </header>
  );
}
