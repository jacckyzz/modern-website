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
  EDUCATION,
  EXPERIENCE,
  CERTIFICATIONS,
  PROJECTS,
  type Project,
} from '@/utils/constants';

const companyCategory: Record<string, CategoryVariant> = {
  SenseLive: 'iot',
  Libreonix: 'analytics',
};

const projectCategory: Record<Project['id'], CategoryVariant> = {
  'wildlife-detection': 'ai',
  'solar-dashboard': 'iot',
  'solar-cloud': 'iot',
};

const categoryDot: Record<CategoryVariant, string> = {
  iot: 'bg-[var(--accent-iot)]',
  analytics: 'bg-[var(--accent-analytics)]',
  ai: 'bg-[var(--accent-ai)]',
  default: 'bg-[var(--ink-4)]',
};

export default function About() {
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      {/* Header */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-12 md:pt-10 md:pb-16">
        <div className="max-w-3xl">
          <h1 className="text-5xl font-bold text-[var(--ink)] mb-6">About Me</h1>
          <p className="text-xl text-[var(--ink-3)] leading-relaxed mb-6">
            I&apos;m Sampada Agutale — a final-year B.Tech student in Computer
            Science &amp; Engineering (Internet of Things) at G.H. Raisoni
            College of Engineering. I build software, IoT systems, and
            cloud-powered solutions for industrial automation, real-time
            monitoring, and analytics.
          </p>
          <p className="text-base text-[var(--ink-4)] leading-relaxed mb-6">
            {OBJECTIVE.target}
          </p>
          <div className="flex flex-wrap gap-3">
            <Badge variant="iot">IoT Engineer</Badge>
            <Badge variant="analytics">Software Developer</Badge>
            <Badge variant="ai">AI &amp; Data</Badge>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--ink)] mb-3">Education</h2>
          <p className="text-[var(--ink-3)]">
            Specialising in the Internet of Things across connected devices and real-time data.
          </p>
        </div>

        <Card hoverable category="iot">
          <CardHeader>
            <CardTitle className="text-2xl">{EDUCATION.institution}</CardTitle>
            <CardDescription>{EDUCATION.degree}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
              <span className="text-[var(--ink-3)]">{EDUCATION.location}</span>
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-4)]">
                {EDUCATION.period}
              </span>
            </div>
            <div>
              <h4 className="font-semibold text-[var(--ink-2)] mb-3">Coursework:</h4>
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
      </section>

      {/* Experience */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--ink)] mb-3">Professional Experience</h2>
          <p className="text-[var(--ink-3)]">
            Hands-on work across industrial IoT and front-end development.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {EXPERIENCE.map((item) => {
            const key = Object.keys(companyCategory).find((k) => item.company.startsWith(k));
            const cat = key ? companyCategory[key] : 'analytics';
            return (
              <Card key={item.company} hoverable category={cat} className="h-full">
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
                  <ul className="space-y-2.5">
                    {item.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-2.5 text-sm text-[var(--ink-3)] leading-relaxed">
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

      {/* Projects */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--ink)] mb-3">Notable Projects</h2>
          <p className="text-[var(--ink-3)]">
            Computer vision, IoT telemetry, and cloud analytics — colour-coded by domain.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p) => {
            const cat = projectCategory[p.id] ?? 'default';
            return (
              <Card key={p.id} hoverable category={cat} className="h-full">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`h-2 w-2 rounded-full ${categoryDot[cat]}`} />
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--ink-4)]">
                      {p.number}
                    </span>
                  </div>
                  <CardTitle className="text-lg leading-snug">{p.title}</CardTitle>
                  <CardDescription className="mt-1">{p.summary}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <ul className="space-y-2">
                    {p.details.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-sm text-[var(--ink-3)] leading-relaxed">
                        <span className="mt-1.5 inline-block h-1 w-1 shrink-0 rounded-full bg-[var(--cat)]" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {p.tech.map((t) => (
                      <Badge key={t} variant={badgeVariantFor(t)} size="sm">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Certifications */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--ink)] mb-3">Certifications</h2>
          <p className="text-[var(--ink-3)]">Continuous learning across ethics, ML &amp; cloud.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {CERTIFICATIONS.map((c) => (
            <Card key={c.name} hoverable category="ai" className="h-full">
              <CardContent className="pt-2">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`h-2 w-2 rounded-full ${categoryDot.ai}`} />
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--ink-4)]">
                    {c.issuer}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-[var(--ink)] leading-snug">{c.name}</h3>
                {c.year && (
                  <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-4)]">
                    {c.year}
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[var(--ink)] mb-6">
          Let&apos;s work together
        </h2>
        <p className="text-lg text-[var(--ink-3)] mb-8">
          Open to FTE roles as a Data Analyst, Software Developer, or QA Engineer.
          Reach out for software, industrial IoT, and cloud analytics conversations.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href={`mailto:${PERSON.email}`}>
            <Button size="lg">Get In Touch</Button>
          </a>
          <Link href="/projects">
            <Button variant="outline" size="lg">
              View My Projects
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
