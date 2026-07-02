'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { badgeVariantFor, type CategoryVariant } from '@/utils/badge-category';
import { PROJECTS, type Project } from '@/utils/constants';

const projectCategory: Record<Project['id'], CategoryVariant> = {
  'wildlife-detection': 'ai',
  'solar-dashboard': 'iot',
  'solar-cloud': 'iot',
};

const categoryLabel: Record<CategoryVariant, string> = {
  iot: 'IoT',
  analytics: 'Analytics & Dev',
  ai: 'AI',
  default: 'Project',
};

const categoryDot: Record<CategoryVariant, string> = {
  iot: 'bg-[var(--accent-iot)]',
  analytics: 'bg-[var(--accent-analytics)]',
  ai: 'bg-[var(--accent-ai)]',
  default: 'bg-[var(--ink-4)]',
};

const projectHighlights: Record<Project['id'], string[]> = {
  'wildlife-detection': [
    'Python-based AI system using OpenCV and Computer Vision',
    'Up to 95% detection accuracy for real-time threat detection',
    'Real-time object detection, data processing, and automated decision workflows',
    'Automated notification system, dashboard integration, and alert pipeline',
  ],
  'solar-dashboard': [
    'Real-time solar monitoring using Node-RED and ThingsBoard',
    'Telemetry pipelines monitoring energy, power, voltage, and performance',
    'Custom dashboards, alerts, and reporting for proactive issue identification',
  ],
  'solar-cloud': [
    'Cloud monitoring integrating IoT devices and sensors for remote analytics',
    'Automated data processing with AWS Lambda for real-time analysis',
    'Interactive dashboards for fault detection and predictive maintenance',
  ],
};

const projectLearnings: Record<Project['id'], string> = {
  'wildlife-detection':
    'Computer-vision pipelines with OpenCV, automated decision workflows, and balancing detection accuracy with real-time performance constraints.',
  'solar-dashboard':
    'Telemetry pipeline design in Node-RED, ThingsBoard dashboards with custom alerting, and real-time monitoring of power, voltage, and energy metrics.',
  'solar-cloud':
    'Cloud ingestion via AWS IoT Core, serverless orchestration with AWS Lambda, and tooling oriented toward predictive maintenance.',
};

function ProjectDetailCard({ project }: { project: Project }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const cat = projectCategory[project.id] ?? 'default';
  const highlights = projectHighlights[project.id] ?? project.details;

  return (
    <Card hoverable category={cat}>
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <div className="mb-2 flex items-center gap-2">
              <span className={`h-2.5 w-2.5 rounded-full ${categoryDot[cat]}`} />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--ink-4)]">
                {project.number} · {categoryLabel[cat]}
              </span>
            </div>
            <CardTitle className="text-2xl">{project.title}</CardTitle>
            <CardDescription className="text-base mt-2">{project.summary}</CardDescription>
          </div>
          <Badge variant={cat === 'default' ? 'outline' : cat} size="sm" className="whitespace-nowrap">
            {isExpanded ? 'Expanded' : 'Details'}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-5">
        <div>
          <h4 className="font-semibold text-[var(--ink-2)] mb-2">Project Overview:</h4>
          <p className="text-[var(--ink-3)] leading-relaxed text-sm">{project.summary}</p>
        </div>

        {isExpanded && (
          <>
            <div>
              <h4 className="font-semibold text-[var(--ink-2)] mb-3">Key Highlights &amp; Achievements:</h4>
              <ul className="space-y-2">
                {highlights.map((h, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--cat)]" />
                    <span className="text-[var(--ink-3)] text-sm leading-relaxed">{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-[var(--ink-2)] mb-3">Technical Stack:</h4>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <Badge key={tech} variant={badgeVariantFor(tech)} size="sm">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-[var(--rule)] bg-[var(--cat-soft)] p-4">
              <h4 className="font-semibold text-[var(--ink-2)] mb-1.5">Key Learnings:</h4>
              <p className="text-[var(--ink-3)] text-sm leading-relaxed">
                {projectLearnings[project.id]}
              </p>
            </div>
          </>
        )}

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="font-semibold text-[var(--cat-text)] hover:opacity-80 transition-opacity text-sm"
        >
          {isExpanded ? '← Show Less Details' : 'View Full Details →'}
        </button>
      </CardContent>
    </Card>
  );
}

export default function Projects() {
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      {/* Header */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-12 md:pt-10 md:pb-16">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-5xl font-bold text-[var(--ink)] mb-6">My Projects</h1>
          <p className="text-xl text-[var(--ink-3)] leading-relaxed">
            Three systems spanning computer vision, IoT telemetry, and cloud
            analytics — each colour-coded by domain and built to solve an
            operational problem end to end.
          </p>
        </div>
      </section>

      {/* Projects */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-6">
          {PROJECTS.map((p) => (
            <ProjectDetailCard key={p.id} project={p} />
          ))}
        </div>
      </section>

      {/* Domains */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-[var(--ink)] mb-10 text-center">
          Domains &amp; Technologies
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {([
            ['iot', 'IoT & Telemetry', ['ThingsBoard', 'Node-RED', 'AWS IoT Core', 'LoRaWAN', 'MQTT', 'Zigbee', 'Arduino IDE', 'Embedded Systems']],
            ['analytics', 'Analytics & Development', ['SQL', 'Tableau', 'Power BI', 'MySQL', 'React.js', 'Node.js', 'MongoDB', 'TypeScript', 'Git', 'GitHub', 'VS Code']],
            ['ai', 'AI & Data', ['Python', 'OpenCV', 'Google Colab', 'Machine Learning', 'AI', 'Data Structures']],
          ] as [CategoryVariant, string, string[]][]).map(([cat, title, items]) => (
            <Card key={cat} hoverable category={cat}>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${categoryDot[cat]}`} />
                  <CardTitle className="text-lg">{title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <Badge key={item} variant={badgeVariantFor(item)} size="sm">
                      {item}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[var(--ink)] mb-6">
          Interested in collaborating?
        </h2>
        <p className="text-lg text-[var(--ink-3)] mb-8">
          Open to FTE roles as a Data Analyst, Software Developer, or QA Engineer —
          and to conversations about software, industrial IoT, and cloud analytics.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="mailto:24sampadaagutale24@gmail.com">
            <Button size="lg">Get In Touch</Button>
          </a>
          <Link href="/about">
            <Button variant="outline" size="lg">
              Learn More About Me
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
