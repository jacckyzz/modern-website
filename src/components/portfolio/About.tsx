'use client';

import { Reveal } from './Reveal';
import { EDUCATION } from '@/utils/constants';

const narrative = [
  "I am a final-year B.Tech student in Computer Science & Engineering, specialising in the Internet of Things at G.H. Raisoni College of Engineering. My coursework spans data structures, operating systems, networks, and embedded systems, built alongside sustained work on connected devices and real-time data.",
  "My interest lies in software engineering for industrial IoT — designing telemetry pipelines, building monitoring dashboards, and stitching sensors, edge devices, and the cloud into dependable systems. I gravitate toward the unglamorous parts: reliable data flow, clear alerting, and code that holds up in production settings.",
  "Through internships and project work, I have moved from wiring sensors and writing small scripts to architecting cloud analytics and maintaining real-time monitoring systems for industrial environments. The goal is simple — software and IoT that quietly solve real operational problems for real teams.",
];

export function About() {
  return (
    <section id="about" className="pf-section" style={{ background: 'var(--pf-bg-recessed)' }}>
      <div className="pf-shell">
        <Reveal>
          <p className="pf-eyebrow mb-4">01 — About</p>
          <h2
            className="text-[clamp(1.9rem,4.4vw,2.8rem)] font-semibold tracking-tight text-[var(--pf-ink)]"
            style={{ letterSpacing: '-0.03em' }}
          >
            About
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-12 md:grid-cols-[1.55fr_1fr]">
          <div className="space-y-5">
            {narrative.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className="text-[1.05rem] leading-[1.75] text-[var(--pf-ink-3)]">
                  {p}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <aside
              className="pf-card p-6"
            >
              <p className="pf-eyebrow mb-4">Education</p>
              <h3 className="text-base font-semibold leading-snug text-[var(--pf-ink)]">
                {EDUCATION.institution}
              </h3>
              <p className="mt-2 text-sm text-[var(--pf-ink-3)]">
                {EDUCATION.degree}
              </p>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-[var(--pf-ink-muted)]">
                {EDUCATION.period}
              </p>
              <div className="pf-rule my-5" />
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-[var(--pf-ink-muted)]">
                Coursework
              </p>
              <ul className="mt-3 space-y-1.5">
                {EDUCATION.coursework.map((c) => (
                  <li key={c} className="flex items-start gap-2 text-sm text-[var(--pf-ink-3)]">
                    <span aria-hidden className="mt-2 inline-block h-1 w-1 rounded-full bg-[var(--pf-ink-muted)]" />
                    {c}
                  </li>
                ))}
              </ul>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}