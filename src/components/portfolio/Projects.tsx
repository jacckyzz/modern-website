'use client';

import { Reveal } from './Reveal';
import { PROJECTS, type Project } from '@/utils/constants';
import { badgeVariantFor } from '@/utils/badge-category';

type ProjectNarrative = {
  problem: string;
  learnings: string[];
};

type CategoryKey = 'iot' | 'analytics' | 'ai';

/** Maps each project to its colour-coded category per the portfolio spec. */
const projectCategory: Record<Project['id'], CategoryKey> = {
  'wildlife-detection': 'ai',
  'solar-dashboard': 'iot',
  'solar-cloud': 'iot',
};

const categoryLabel: Record<CategoryKey, string> = {
  iot: 'IoT',
  analytics: 'Analytics & Dev',
  ai: 'AI',
};

function badgeCatClass(name: string): string {
  const v = badgeVariantFor(name);
  if (v === 'iot') return 'pf-badge--iot';
  if (v === 'analytics') return 'pf-badge--analytics';
  if (v === 'ai') return 'pf-badge--ai';
  return '';
}

/**
 * Narrative framings are derived strictly from each project's existing
 * summary/details in constants.ts — no invented metrics or achievements.
 */
const narratives: Record<Project['id'], ProjectNarrative> = {
  'wildlife-detection': {
    problem:
      'Detecting threats to wildlife in real time and routing timely alerts to enable proactive intervention.',
    learnings: [
      'Computer-vision pipelines with OpenCV for real-time object detection',
      'Designing automated decision workflows and an end-to-end alert pipeline',
      'Balancing detection accuracy with real-time performance constraints',
    ],
  },
  'solar-dashboard': {
    problem:
      'Bringing solar generation data into a single, real-time view across voltage, power, and energy — with alerting on anomalies.',
    learnings: [
      'Telemetry pipeline design and data flows in Node-RED',
      'ThingsBoard dashboards, custom alerting, and reporting features',
      'Monitoring power, voltage, and energy metrics in real time',
    ],
  },
  'solar-cloud': {
    problem:
      'Scaling solar monitoring to the cloud — fault detection and predictive maintenance at plant level.',
    learnings: [
      'Cloud ingestion via AWS IoT Core and persistence to DynamoDB',
      'Serverless orchestration with AWS Lambda for real-time analysis',
      'Building tooling oriented toward predictive maintenance',
    ],
  },
};

export function Projects() {
  return (
    <section id="projects" className="pf-section" style={{ background: 'var(--pf-bg-recessed)' }}>
      <div className="pf-shell-wide">
        <Reveal>
          <p className="pf-eyebrow mb-4">03 — Featured Work</p>
          <h2
            className="text-[clamp(1.9rem,4.4vw,2.8rem)] font-semibold tracking-tight text-[var(--pf-ink)]"
            style={{ letterSpacing: '-0.03em' }}
          >
            Featured Projects
          </h2>
          <p className="mt-4 max-w-xl text-[1.02rem] leading-relaxed text-[var(--pf-ink-3)]">
            Three systems spanning computer vision, IoT telemetry, and cloud
            analytics — each built to solve an operational problem end to end.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {PROJECTS.map((p, i) => {
            const n = narratives[p.id];
            const cat = projectCategory[p.id];
            return (
              <Reveal key={p.id} delay={i * 0.08}>
                <article
                  data-category={cat}
                  className="pf-card flex h-full flex-col p-6 sm:p-8"
                  style={{ gap: '1.25rem' }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono text-sm text-[var(--pf-ink-muted)]">
                      {p.number}
                    </span>
                    <span
                      className={`pf-badge ${cat === 'iot' ? 'pf-badge--iot' : cat === 'analytics' ? 'pf-badge--analytics' : 'pf-badge--ai'}`}
                    >
                      {categoryLabel[cat]}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold leading-snug tracking-tight text-[var(--pf-ink)] sm:text-[1.35rem]">
                    {p.title}
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span key={t} className={`pf-badge ${badgeCatClass(t)}`}>
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="space-y-4 text-sm">
                    <div>
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-[var(--pf-ink-muted)]">
                        Problem
                      </p>
                      <p className="mt-1.5 leading-[1.7] text-[var(--pf-ink-3)]">
                        {n.problem}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-[var(--pf-ink-muted)]">
                        Solution
                      </p>
                      <ul className="mt-1.5 space-y-2">
                        {p.details.map((d) => (
                          <li
                            key={d}
                            className="flex items-start gap-2.5 leading-[1.65] text-[var(--pf-ink-3)]"
                          >
                            <span
                              aria-hidden
                              className="mt-2 inline-block h-1 w-1 shrink-0 rounded-full"
                              style={{ background: 'var(--pf-ink-muted)' }}
                            />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-[var(--pf-ink-muted)]">
                        Key Learnings
                      </p>
                      <ul className="mt-1.5 space-y-2">
                        {n.learnings.map((l) => (
                          <li
                            key={l}
                            className="flex items-start gap-2.5 leading-[1.65] text-[var(--pf-ink-3)]"
                          >
                            <span
                              aria-hidden
                              className="mt-2 inline-block h-1 w-1 shrink-0 rounded-full"
                              style={{ background: 'var(--pf-ink-muted)' }}
                            />
                            <span>{l}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}