'use client';

import { Reveal } from './Reveal';
import { PERSON } from '@/utils/constants';

const channels = [
  { label: 'Email', value: PERSON.email, href: `mailto:${PERSON.email}` },
  { label: 'Phone', value: PERSON.phone, href: `tel:${PERSON.phone.replace(/\s/g, '')}` },
  { label: 'LinkedIn', value: PERSON.linkedinLabel, href: PERSON.linkedin },
  { label: 'GitHub', value: PERSON.githubLabel, href: PERSON.github },
];

function Arrow() {
  return (
    <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">
      ↗
    </span>
  );
}

export function Contact() {
  return (
    <section id="contact" className="pf-section" style={{ background: 'var(--pf-bg-recessed)' }}>
      <div className="pf-shell">
        <Reveal>
          <p className="pf-eyebrow mb-4">06 — Contact</p>
          <h2
            className="text-[clamp(2rem,5vw,3.2rem)] font-semibold leading-[1.08] tracking-tight text-[var(--pf-ink)]"
            style={{ letterSpacing: '-0.03em' }}
          >
            Let&apos;s build something
            <br className="hidden sm:block" /> dependable together.
          </h2>
          <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-[var(--pf-ink-3)]">
            Open to full-time roles as a Data Analyst, Software Developer, or
            QA Engineer — and to conversations about software, industrial IoT,
            and cloud analytics. The fastest way to reach me is email.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.07}>
              <a
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="pf-card group flex h-full items-center justify-between gap-4 p-5 no-underline"
              >
                <span>
                  <span className="block font-mono text-[0.68rem] uppercase tracking-[0.2em] text-[var(--pf-ink-muted)]">
                    {c.label}
                  </span>
                  <span className="mt-1.5 block text-sm font-medium text-[var(--pf-ink)]">
                    {c.value}
                  </span>
                </span>
                <Arrow />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}