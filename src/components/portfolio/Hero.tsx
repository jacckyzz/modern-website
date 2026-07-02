'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { PERSON } from '@/utils/constants';

export function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) =>
    reduce
      ? undefined
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section id="top" className="pf-section pt-36 md:pt-44">
      <div className="pf-shell">
        <div className="grid items-center gap-12 md:grid-cols-[1.4fr_1fr] md:gap-16">
          <div>
            <motion.p className="pf-eyebrow mb-6" {...fade(0)}>
              Portfolio — 2026
            </motion.p>
            <motion.h1
              className="text-[clamp(2.6rem,7vw,4.6rem)] font-semibold leading-[1.04] tracking-tight text-[var(--pf-ink)]"
              style={{ letterSpacing: '-0.04em' }}
              {...fade(0.08)}
            >
              Sampada Agutale
            </motion.h1>
            <motion.p
              className="mt-4 text-lg font-medium text-[var(--pf-ink-3)] md:text-xl"
              {...fade(0.16)}
            >
              Software Developer&nbsp;·&nbsp;IoT Engineer
            </motion.p>
            <motion.p
              className="mt-7 max-w-xl text-base leading-relaxed text-[var(--pf-ink-3)] md:text-[1.05rem]"
              {...fade(0.24)}
            >
              Building software, IoT systems, and cloud-powered solutions that
              solve real-world problems.
            </motion.p>

            <motion.div className="mt-9 flex flex-wrap items-center gap-3" {...fade(0.32)}>
              <a
                href="#projects"
                className="pf-link inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium text-[var(--pf-ink)] transition-colors"
                style={{
                  borderColor: 'var(--pf-border-strong)',
                  background: 'var(--pf-ink)',
                  color: 'var(--pf-bg)',
                }}
              >
                View work
                <span aria-hidden>→</span>
              </a>
              <a
                href={`mailto:${PERSON.email}`}
                className="pf-link inline-flex items-center rounded-full border px-5 py-2.5 text-sm font-medium text-[var(--pf-ink-2)]"
                style={{ borderColor: 'var(--pf-border-strong)' }}
              >
                Get in touch
              </a>
            </motion.div>
          </div>

          <motion.div
            className="mx-auto w-full max-w-[18rem]"
            {...fade(0.28)}
          >
            <div
              className="aspect-[4/5] overflow-hidden rounded-2xl"
              style={{
                border: '1px solid var(--pf-border)',
                background: 'var(--pf-bg-recessed)',
                boxShadow: 'var(--pf-shadow-lg)',
              }}
            >
              {/* Professional portrait placeholder — swap for real photo */}
              <div className="flex h-full w-full items-end justify-center bg-[linear-gradient(160deg,var(--pf-bg-elevated),var(--pf-bg-recessed))] p-6">
                <div className="flex flex-col items-center gap-3 text-center">
                  <div
                    className="flex h-16 w-16 items-center justify-center rounded-full font-semibold tracking-tight text-[var(--pf-bg)]"
                    style={{ background: 'var(--pf-ink)' }}
                  >
                    SA
                  </div>
                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-[var(--pf-ink-muted)]">
                    Portrait
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}