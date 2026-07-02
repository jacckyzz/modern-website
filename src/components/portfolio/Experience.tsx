'use client';

import { Reveal } from './Reveal';
import { EXPERIENCE } from '@/utils/constants';

type CategoryKey = 'iot' | 'analytics' | 'ai';

/** Maps each employer to its colour-coded category per the portfolio spec. */
const companyCategory: Record<string, CategoryKey> = {
  'SenseLive Technologies Pvt Ltd': 'iot',
  'Libreonix Pvt Ltd': 'analytics',
};

export function Experience() {
  return (
    <section id="experience" className="pf-section">
      <div className="pf-shell">
        <Reveal>
          <p className="pf-eyebrow mb-4">02 — Experience</p>
          <h2
            className="text-[clamp(1.9rem,4.4vw,2.8rem)] font-semibold tracking-tight text-[var(--pf-ink)]"
            style={{ letterSpacing: '-0.03em' }}
          >
            Experience
          </h2>
        </Reveal>

        <div className="mt-12">
          <ol className="relative pl-6">
            {/* vertical line */}
            <span
              aria-hidden
              className="absolute left-0 top-1 h-[calc(100%-1.5rem)] w-px"
              style={{ background: 'var(--pf-border-strong)' }}
            />
            {EXPERIENCE.map((item, i) => {
              const cat = companyCategory[item.company] ?? 'analytics';
              return (
              <li key={item.company} className="relative pb-12 last:pb-0">
                <Reveal delay={i * 0.08}>
                  <span
                    aria-hidden
                    className="absolute -left-[1.67rem] top-1.5 h-3 w-3 rounded-full"
                    style={{
                      background: `var(--cat, var(--pf-ink))`,
                      boxShadow: '0 0 0 4px var(--pf-bg), 0 0 14px 0 var(--cat)',
                    }}
                    data-category={cat}
                  />
                  <div
                    data-category={cat}
                    className="pf-card p-6 sm:p-7"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="text-lg font-semibold text-[var(--pf-ink)]">
                        {item.company}
                      </h3>
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--pf-ink-muted)]">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-[var(--pf-ink-3)]">
                      {item.role}
                      <span className="text-[var(--pf-ink-muted)]"> · {item.location}</span>
                    </p>
                    <ul className="mt-5 space-y-3">
                      {item.responsibilities.map((r) => (
                        <li
                          key={r}
                          className="flex items-start gap-3 text-[0.95rem] leading-[1.7] text-[var(--pf-ink-3)]"
                        >
                          <span
                            aria-hidden
                            className="mt-2 inline-block h-1 w-1 shrink-0 rounded-full"
                            style={{ background: 'var(--cat, var(--pf-ink-muted))' }}
                          />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}