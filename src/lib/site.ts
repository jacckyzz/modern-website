import type { ReactNode } from "react";

/* ===========================================================================
   Profile
=========================================================================== */
export const profile = {
  name: "Sampada Agutale",
  firstName: "Sampada",
  lastName: "Agutale",
  role: "Software Developer",
  secondaryRole: "IoT Engineer",
  headline: "Software Developer | IoT Engineer",
  tagline:
    "Building intelligent software, industrial IoT solutions, and cloud-powered systems that solve real-world problems.",
  email: "24sampadaagutale24@gmail.com",
  resumeHref: "/resume",
  available: true,
} as const;

export type SocialId = "linkedin" | "github" | "email";

export interface Social {
  id: SocialId;
  label: string;
  handle: string;
  href: string;
}

export const socials: Social[] = [
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "in/sampadaagutale",
    href: "https://linkedin.com/in/sampadaagutale",
  },
  {
    id: "github",
    label: "GitHub",
    handle: "sampadaagutale",
    href: "https://github.com/sampadaagutale",
  },
  {
    id: "email",
    label: "Email",
    handle: "24sampadaagutale24@gmail.com",
    href: "mailto:24sampadaagutale24@gmail.com",
  },
];

/* ===========================================================================
   Navigation
=========================================================================== */
export interface NavItem {
  label: string;
  href: string;
}

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

/* ===========================================================================
   About
=========================================================================== */
export const about = {
  eyebrow: "About",
  index: "01",
  heading: "Engineering software for the physical world.",
  paragraphs: [
    "I'm a software developer focused on the place where sensors, software, and the cloud meet — building dependable systems for the physical world. I'm completing my B.Tech in Computer Science Engineering with a specialization in the Internet of Things, and most of my work lives at the intersection of industrial IoT, real-time data, and the cloud infrastructure that ties it together.",
    "What pulls me toward software engineering is the craft of it: writing code that's readable, building systems that hold up under real load, and shaping interfaces that get out of the way. I've spent the most time on real-time monitoring — turning noisy device data into dashboards people can actually act on — and on the data pipelines and cloud services that make that possible.",
    "I care about solving problems that exist beyond the screen. Whether it's tracking solar generation across remote sites or detecting wildlife near vulnerable areas, I like work where the software has a real job to do.",
  ] as readonly string[],
  details: [
    { label: "Education", value: "B.Tech, CSE — Internet of Things" },
    { label: "Focus", value: "Industrial IoT · Cloud · Real-time data" },
    { label: "Status", value: "Open to opportunities" },
  ] as const,
} as const;

/* ===========================================================================
   Experience
=========================================================================== */
export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  responsibilities: readonly string[];
}

export const experience: readonly ExperienceItem[] = [
  {
    company: "SenseLive Technologies Pvt Ltd",
    role: "Software Development Intern",
    period: "Dec 2025 – Jun 2026",
    location: "Industrial IoT · Industry 4.0",
    summary:
      "Worked on real-time monitoring and analytics for industrial IoT systems, across dashboards, backend integrations, and data pipelines.",
    responsibilities: [
      "Developed real-time monitoring dashboards and analytics solutions for industrial equipment and processes.",
      "Optimized backend integrations and data pipelines to move device telemetry reliably from edge to application.",
      "Built scalable communication workflows connecting devices, services, and user-facing dashboards.",
      "Contributed to Industry 4.0 monitoring systems used to track and analyze real-world operations.",
    ],
  },
  {
    company: "Libeonix Pvt Ltd",
    role: "Frontend Developer Intern",
    period: "Oct 2025 – Nov 2025",
    location: "Web · Frontend",
    summary:
      "Built responsive web interfaces and reusable UI components, integrating the frontend with backend APIs.",
    responsibilities: [
      "Built responsive web interfaces that worked cleanly across devices and screen sizes.",
      "Developed reusable UI components to keep the frontend consistent and maintainable.",
      "Integrated frontend with backend APIs to deliver end-to-end functionality.",
      "Performed debugging and optimization to improve reliability and performance.",
    ],
  },
];

/* ===========================================================================
   Projects (case studies)
=========================================================================== */
export interface Project {
  index: string;
  title: string;
  category: string;
  stack: readonly string[];
  problem: string;
  solution: string;
  impact: string;
  learnings: string;
}

export const projects: readonly Project[] = [
  {
    index: "01",
    title: "AI-Powered Wildlife Detection System",
    category: "Computer Vision · Conservation",
    stack: ["Python", "OpenCV", "Google Colab"],
    problem:
      "Monitoring wildlife in forested regions relies on slow, error-prone manual patrols, making it hard to detect animals early enough to act — whether to protect endangered species or prevent conflict with human settlements.",
    solution:
      "Built a computer vision pipeline that ingests image and video input and detects wildlife presence. Image processing and model experimentation were handled in OpenCV with Python, iterating quickly inside Google Colab notebooks.",
    impact:
      "A working detection prototype that can flag wildlife presence from imagery, reducing reliance on manual monitoring and forming a foundation for automated alerts.",
    learnings:
      "End-to-end computer vision pipeline design, the discipline of preprocessing and feature handling, and the real gap between a notebook experiment and a detector that's reliable in the field.",
  },
  {
    index: "02",
    title: "Real-Time Solar Monitoring Dashboard",
    category: "IoT · Energy",
    stack: ["HTML", "CSS", "JavaScript", "Node-RED", "ThingsBoard"],
    problem:
      "Solar installations need live visibility into generation and device health. Without a real-time view, drops in output and faulty devices go unnoticed until they become expensive problems.",
    solution:
      "Built a real-time dashboard using Node-RED to ingest and route device data into ThingsBoard, with a custom HTML, CSS, and JavaScript front end surfacing live generation metrics and device status.",
    impact:
      "Operators get a live, at-a-glance view of solar generation and device health, enabling faster response to anomalies instead of discovering them after the fact.",
    learnings:
      "Designing real-time data flows with Node-RED, configuring an IoT platform in ThingsBoard, and building a front end that stays readable when the numbers never stop moving.",
  },
  {
    index: "03",
    title: "Cloud-Based Solar Analytics System",
    category: "Cloud · Serverless IoT",
    stack: ["AWS IoT Core", "AWS Lambda", "DynamoDB"],
    problem:
      "Scaling solar monitoring past a single dashboard takes real cloud infrastructure — something that can ingest, process, and store telemetry from many devices without breaking as the fleet grows.",
    solution:
      "Architected a serverless cloud pipeline using AWS IoT Core for device ingestion, AWS Lambda for processing, and DynamoDB for storage — turning raw telemetry into queryable analytics.",
    impact:
      "A scalable backend that can ingest telemetry from a growing device fleet and support analytics, extending solar monitoring from a single live view into a system.",
    learnings:
      "Designing serverless IoT pipelines, managing device-to-cloud data flow, and the trade-offs of using DynamoDB for telemetry that behaves like time-series data.",
  },
];

/* ===========================================================================
   Skills
=========================================================================== */
export interface SkillGroup {
  label: string;
  skills: readonly string[];
}

export const skillGroups: readonly SkillGroup[] = [
  {
    label: "Languages",
    skills: ["Python", "JavaScript", "SQL", "HTML", "CSS"],
  },
  {
    label: "Frameworks",
    skills: ["React.js", "Node.js", "TypeScript"],
  },
  {
    label: "IoT & Cloud",
    skills: ["AWS IoT Core", "Node-RED", "ThingsBoard"],
  },
  {
    label: "Tools",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "MySQL",
      "Power BI",
      "Tableau",
      "Arduino IDE",
    ],
  },
];

/* ===========================================================================
   Certifications
=========================================================================== */
export interface Certification {
  title: string;
  issuer: string;
  topic: string;
}

export const certifications: readonly Certification[] = [
  {
    title: "Certificate of Business Ethics",
    issuer: "NPTEL",
    topic: "Professional · Ethics",
  },
  {
    title: "Mathematical Foundation of Machine Learning",
    issuer: "Udemy",
    topic: "ML · Foundations",
  },
  {
    title: "Google Cloud Gen AI Certificate",
    issuer: "Google Cloud",
    topic: "Cloud · Generative AI",
  },
];

/* ===========================================================================
   Contact
=========================================================================== */
export const contact = {
  eyebrow: "Contact",
  index: "06",
  heading: "Let's build something that does real work.",
  blurb:
    "I'm open to software and IoT engineering roles at startups and product teams. If you're building real-time systems, cloud products, or anything that touches the physical world, I'd love to hear from you.",
} as const;

/* ===========================================================================
   Section metadata (for consistent headers)
=========================================================================== */
export interface SectionMeta {
  eyebrow: string;
  index: string;
  heading: ReactNode;
  intro?: string;
}

export const sections = {
  about: { eyebrow: "About", index: "01" },
  experience: { eyebrow: "Experience", index: "02" },
  projects: { eyebrow: "Selected Work", index: "03" },
  skills: { eyebrow: "Skills", index: "04" },
  certifications: { eyebrow: "Certifications", index: "05" },
  contact: { eyebrow: "Contact", index: "06" },
} as const;
