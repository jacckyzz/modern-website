'use client';

import { Reveal } from './Reveal';
import { CERTIFICATIONS } from '@/utils/constants';

export function Certifications() {
  return (
    <section id="certifications" className="pf-section">
      <div className="pf-shell">
        <Reveal>
          <p className="pf-eyebrow mb-4">05 — Credentials</p>
          <h2
            className="text-[clamp(1.9rem,4.4vw,2.8rem)] font-semibold tracking-tight text-[var(--pf-ink)]"
            style={{ letterSpacing: '-0.03em' }}
          >
            Certifications
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {CERTIFICATIONS.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.07}>
              <div className="pf-card h-full p-6">
                <p className="text-base font-semibold leading-snug text-[var(--pf-ink)]">
                  {c.name}
                </p>
                <p className="mt-2 text-sm text-[var(--pf-ink-3)]">{c.issuer}</p>
                {c.year && (
                  <p className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-[var(--pf-ink-muted)]">
                    {c.year}
                  </p>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}