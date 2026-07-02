'use client';

import React from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { badgeVariantFor, type CategoryVariant } from '@/utils/badge-category';
import {
  PERSON,
  OBJECTIVE,
  PROJECTS,
  EXPERIENCE,
  EDUCATION,
  CERTIFICATIONS,
} from '@/utils/constants';

const categoryMeta: Record<CategoryVariant, { label: string; dot: string }> = {
  iot: { label: 'IoT', dot: 'bg-[var(--accent-iot)]' },
  analytics: { label: 'Analytics & Dev', dot: 'bg-[var(--accent-analytics)]' },
  ai: { label: 'AI', dot: 'bg-[var(--accent-ai)]' },
  default: { label: 'General', dot: 'bg-[var(--ink-4)]' },
};

/** Maps each real project id to its colour-coded category. */
const projectCategory: Record<string, CategoryVariant> = {
  'wildlife-detection': 'ai',
  'solar-dashboard': 'iot',
  'solar-cloud': 'iot',
};

function SkillCard({
  category,
  skills,
}: {
  category: CategoryVariant;
  skills: string[];
}) {
  return (
    <Card hoverable category={category}>
      <CardHeader>
        <div className="flex items-center gap-2">
          <span className={`h-2 w-2 rounded-full ${categoryMeta[category].dot}`} />
          <CardTitle className="text-lg">{categoryMeta[category].label}</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <Badge key={skill} variant={badgeVariantFor(skill)} size="sm">
              {skill}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function ProjectCard({
  title,
  description,
  tech,
  highlights,
  category,
}: {
  title: string;
  description: string;
  tech: string[];
  highlights: string[];
  category: CategoryVariant;
}) {
  return (
    <Card hoverable category={category} className="h-full">
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <CardTitle>{title}</CardTitle>
          <span className={`h-2.5 w-2.5 mt-1.5 shrink-0 rounded-full ${categoryMeta[category].dot}`} />
        </div>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h4 className="text-sm font-semibold text-[var(--ink-2)] mb-2">Key Highlights:</h4>
          <ul className="space-y-1.5">
            {highlights.map((highlight, idx) => (
              <li key={idx} className="text-sm text-[var(--ink-3)] flex items-start gap-2">
                <span className="mt-1.5 inline-block h-1 w-1 shrink-0 rounded-full bg-[var(--cat)]" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-[var(--ink-2)] mb-2">Technologies:</h4>
          <div className="flex flex-wrap gap-2">
            {tech.map((t) => (
              <Badge key={t} variant={badgeVariantFor(t)} size="sm">
                {t}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Home() {
  const featuredProjects = PROJECTS.map((p) => ({
    title: p.title,
    description: p.summary,
    tech: p.tech,
    highlights: p.details,
    category: projectCategory[p.id] ?? 'default',
  }));

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-16 md:pt-10 md:pb-24">
        <div className="max-w-3xl">
          <Badge variant="analytics" size="md" className="mb-5 inline-flex">
            Open to FTE roles · 2026
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold text-[var(--ink)] mb-6 leading-[1.05]">
            Hi, I&apos;m Sampada Agutale
          </h1>
          <p className="text-xl text-[var(--ink-3)] max-w-2xl mb-6 leading-relaxed">
            Software Developer &amp; IoT engineer building industrial automation
            dashboards, API pipelines, and cloud-powered monitoring systems —
            with a strong footing in analytics and AI.
          </p>
          <p className="text-base text-[var(--ink-4)] max-w-2xl mb-8 leading-relaxed">
            {OBJECTIVE.target}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/projects">
              <Button size="lg">View My Projects</Button>
            </Link>
            <a href={`mailto:${PERSON.email}`}>
              <Button variant="outline" size="lg">
                Get in touch
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Domain bands — colour-coded at a glance */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid gap-4 sm:grid-cols-3">
          {([
            ['iot', 'IoT & Industrial', 'ThingsBoard, AWS IoT Core, LoRaWAN, MQTT'],
            ['analytics', 'Analytics & Development', 'SQL, Tableau, React.js, Node.js, Power BI'],
            ['ai', 'AI & Data', 'Python, OpenCV, Machine Learning'],
          ] as [CategoryVariant, string, string][]).map(([cat, title, sub]) => (
            <Card key={cat} hoverable category={cat} className="h-full">
              <CardContent className="pt-2">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${categoryMeta[cat].dot}`} />
                  <h3 className="text-base font-semibold text-[var(--ink)]">{title}</h3>
                </div>
                <p className="text-sm text-[var(--ink-3)] leading-relaxed">{sub}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--ink)] mb-3">Featured Projects</h2>
          <p className="text-[var(--ink-3)] max-w-2xl">
            Three systems spanning computer vision, IoT telemetry, and cloud
            analytics — each colour-coded by domain.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {featuredProjects.map((p) => (
            <ProjectCard key={p.title} {...p} />
          ))}
        </div>

        <div className="text-center">
          <Link href="/projects">
            <Button variant="outline">Explore All Projects</Button>
          </Link>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--ink)] mb-3">Skills &amp; Expertise</h2>
          <p className="text-[var(--ink-3)] max-w-2xl">
            A domain-organised toolkit — emerald for IoT, electric blue for
            analytics &amp; development, neon purple for AI.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <SkillCard
            category="iot"
            skills={['ThingsBoard', 'Node-RED', 'AWS IoT Core', 'Arduino IDE', 'LoRaWAN', 'MQTT', 'Zigbee', 'Embedded Systems']}
          />
          <SkillCard
            category="analytics"
            skills={['SQL', 'Tableau', 'Power BI', 'MySQL', 'React.js', 'Node.js', 'MongoDB', 'TypeScript', 'HTML/CSS', 'JavaScript', 'Git', 'GitHub', 'VS Code']}
          />
          <SkillCard
            category="ai"
            skills={['Python', 'Machine Learning', 'AI', 'Data Structures']}
          />
        </div>
      </section>

      {/* Experience */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--ink)] mb-3">Experience</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {EXPERIENCE.map((item) => {
            const cat: CategoryVariant =
              item.company.startsWith('SenseLive') ? 'iot' : 'analytics';
            return (
              <Card key={item.company} hoverable category={cat}>
                <CardHeader>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <CardTitle className="text-xl">{item.company}</CardTitle>
                      <CardDescription className="mt-1">{item.role}</CardDescription>
                    </div>
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-4)] whitespace-nowrap">
                      {item.period}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {item.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-2 text-sm text-[var(--ink-3)] leading-relaxed">
                        <span className="mt-1.5 inline-block h-1 w-1 shrink-0 rounded-full bg-[var(--cat)]" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Education + Certifications */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-6">
          <Card hoverable category="iot">
            <CardHeader>
              <CardTitle className="text-xl">Education</CardTitle>
              <CardDescription>{EDUCATION.degree}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-[var(--ink-3)] leading-relaxed">
                {EDUCATION.institution} · {EDUCATION.location}
              </p>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-4)]">
                {EDUCATION.period}
              </p>
              <div>
                <h4 className="text-sm font-semibold text-[var(--ink-2)] mb-2">Coursework:</h4>
                <div className="flex flex-wrap gap-2">
                  {EDUCATION.coursework.map((c) => (
                    <Badge key={c} variant={badgeVariantFor(c)} size="sm">
                      {c}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card hoverable category="ai">
            <CardHeader>
              <CardTitle className="text-xl">Certifications</CardTitle>
              <CardDescription>Continuous learning across ethics, ML &amp; cloud</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {CERTIFICATIONS.map((c) => (
                  <li key={c.name} className="flex items-start gap-2 text-sm text-[var(--ink-3)]">
                    <span className="mt-1.5 inline-block h-1 w-1 shrink-0 rounded-full bg-[var(--accent-ai)]" />
                    <span>
                      <strong className="text-[var(--ink-2)]">{c.name}</strong>
                      <span className="text-[var(--ink-4)]"> · {c.issuer}{c.year ? ` · ${c.year}` : ''}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[var(--ink)] mb-6">
          Let&apos;s connect &amp; build together
        </h2>
        <p className="text-lg text-[var(--ink-3)] mb-8">
          Open to FTE roles as a Data Analyst, Software Developer, or QA Engineer.
          Reach out for software, industrial IoT, and cloud analytics conversations.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href={`mailto:${PERSON.email}`}>
            <Button size="lg">Get In Touch</Button>
          </a>
          <Link href="/about">
            <Button variant="outline" size="lg">
              Learn My Story
            </Button>
          </Link>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-[var(--ink-4)]">
          <a href={`mailto:${PERSON.email}`} className="hover:text-[var(--accent-analytics-text)] transition-colors">{PERSON.email}</a>
          <span aria-hidden>·</span>
          <a href={PERSON.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent-analytics-text)] transition-colors">{PERSON.linkedinLabel}</a>
          <span aria-hidden>·</span>
          <a href={PERSON.github} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent-analytics-text)] transition-colors">{PERSON.githubLabel}</a>
        </div>
      </section>
    </div>
  );
}
