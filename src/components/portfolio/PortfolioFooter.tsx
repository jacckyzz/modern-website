'use client';

import { PERSON } from '@/utils/constants';

export function PortfolioFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t" style={{ borderColor: 'var(--pf-border)' }}>
      <div className="pf-shell-wide flex flex-col items-start justify-between gap-4 py-10 sm:flex-row sm:items-center">
        <p className="text-sm text-[var(--pf-ink-3)]">
          © {year} {PERSON.name}
        </p>
        <div className="flex items-center gap-6">
          <a href={PERSON.linkedin} target="_blank" rel="noopener noreferrer" className="pf-link text-sm text-[var(--pf-ink-3)]">
            LinkedIn
          </a>
          <a href={PERSON.github} target="_blank" rel="noopener noreferrer" className="pf-link text-sm text-[var(--pf-ink-3)]">
            GitHub
          </a>
          <a href={`mailto:${PERSON.email}`} className="pf-link text-sm text-[var(--pf-ink-3)]">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}