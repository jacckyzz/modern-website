'use client';

import { Reveal } from './Reveal';
import { badgeVariantFor } from '@/utils/badge-category';

type CategoryKey = 'iot' | 'analytics' | 'ai';

function catClass(name: string): string {
  const v = badgeVariantFor(name);
  if (v === 'iot') return 'pf-badge--iot';
  if (v === 'analytics') return 'pf-badge--analytics';
  if (v === 'ai') return 'pf-badge--ai';
  return '';
}

/**
 * Skills grouped by colour-coded category per the portfolio spec:
 *   · IoT (emerald)         — ThingsBoard, Node-RED, AWS IoT Core, Arduino IDE,
 *                             LoRaWAN, MQTT, Zigbee, Embedded Systems
 *   · Analytics & Dev (blue)— SQL, Tableau, Power BI, MySQL, React.js, Node.js,
 *                             MongoDB, TypeScript, HTML/CSS, JavaScript, Git,
 *                             GitHub, VS Code
 *   · AI (purple)           — Python, Machine Learning, AI, Data Structures
 */
const groups: { label: string; category: CategoryKey; skills: string[] }[] = [
  {
    label: 'IoT & Embedded',
    category: 'iot',
    skills: [
      'ThingsBoard',
      'Node-RED',
      'AWS IoT Core',
      'Arduino IDE',
      'LoRaWAN',
      'MQTT',
      'Zigbee',
      'Embedded Systems',
    ],
  },
  {
    label: 'Analytics & Development',
    category: 'analytics',
    skills: [
      'SQL',
      'Tableau',
      'Power BI',
      'MySQL',
      'React.js',
      'Node.js',
      'MongoDB',
      'TypeScript',
      'HTML/CSS',
      'JavaScript',
      'Git',
      'GitHub',
      'VS Code',
    ],
  },
  {
    label: 'AI & Data',
    category: 'ai',
    skills: ['Python', 'Machine Learning', 'AI', 'Data Structures'],
  },
];

export function Skills() {
  return (
    <section id="skills" className="pf-section">
      <div className="pf-shell">
        <Reveal>
          <p className="pf-eyebrow mb-4">04 — Toolkit</p>
          <h2
            className="text-[clamp(1.9rem,4.4vw,2.8rem)] font-semibold tracking-tight text-[var(--pf-ink)]"
            style={{ letterSpacing: '-0.03em' }}
          >
            Skills
          </h2>
          <p className="mt-4 max-w-xl text-[1.02rem] leading-relaxed text-[var(--pf-ink-3)]">
            Grouped by domain — each cluster carries its own accent so the
            toolkit reads at a glance: emerald for IoT, electric blue for
            analytics &amp; development, neon purple for AI.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((g, i) => (
            <Reveal key={g.label} delay={i * 0.07}>
              <div data-category={g.category} className="pf-card h-full p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold text-[var(--pf-ink)]">
                    {g.label}
                  </h3>
                  <span className="font-mono text-xs text-[var(--pf-ink-muted)] tabular-nums">
                    {String(g.skills.length).padStart(2, '0')}
                  </span>
                </div>
                <div className="pf-rule my-5" />
                <div className="flex flex-wrap gap-2">
                  {g.skills.map((s) => (
                    <span key={s} className={`pf-badge ${catClass(s)}`}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
