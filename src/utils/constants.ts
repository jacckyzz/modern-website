/**
 * Portfolio constants
 * Personal & professional data for Sampada Agutale.
 * All content here is factual and drawn from the resume.
 */

export const APP_NAME = 'Sampada Agutale';

export const APP_DESCRIPTION =
  'Engineering portfolio — industrial automation, IoT telemetry, and analytical systems.';

export const PERSON = {
  name: 'Sampada Agutale',
  roles: 'Software Developer · IoT Engineer · Cloud & Data Analytics',
  location: 'Nagpur, Maharashtra, India',
  email: '24sampadaagutale24@gmail.com',
  phone: '+91 93228 30852',
  linkedin: 'https://linkedin.com/in/sampadaagutale',
  linkedinLabel: 'linkedin.com/in/sampadaagutale',
  github: 'https://github.com/sampadaagutale',
  githubLabel: 'github.com/sampadaagutale',
} as const;

export const OBJECTIVE = {
  target:
    'Looking for Full-Time Employee (FTE) roles as a Data Analyst, Software Developer, or Quality Assurance (QA) Engineer.',
} as const;

export const NAVIGATION_ITEMS = [
  { label: 'Work', href: '/#work' },
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/#contact' },
];

export const FOOTER_LINKS = {
  navigate: [
    { label: 'Work', href: '/#work' },
    { label: 'Projects', href: '/projects' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/#contact' },
  ],
  profiles: [
    { label: 'LinkedIn', href: PERSON.linkedin },
    { label: 'GitHub', href: PERSON.github },
    { label: 'Email', href: `mailto:${PERSON.email}` },
  ],
  legal: [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
  ],
  company: [
    { label: 'Work', href: '/#work' },
    { label: 'Projects', href: '/projects' },
    { label: 'About', href: '/about' },
  ],
  support: [
    { label: 'Contact', href: '/#contact' },
    { label: 'LinkedIn', href: PERSON.linkedin },
    { label: 'GitHub', href: PERSON.github },
  ],
} as const;

export const EDUCATION = {
  institution: 'G.H. Raisoni College of Engineering',
  location: 'Nagpur, Maharashtra',
  degree: 'Bachelor of Technology in Computer Science Engineering (Internet of Things)',
  period: 'Nov 2022 — Jun 2026',
  coursework: [
    'Data Structures',
    'Software Engineering',
    'Computer Networks',
    'Database Management',
    'Artificial Intelligence',
    'Internet of Things',
    'Embedded Systems',
    'Operating Systems',
  ],
} as const;

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  responsibilities: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'SenseLive Technologies Pvt Ltd',
    role: 'Software Development Intern',
    period: 'Dec 2025 — Jun 2026',
    location: 'Nagpur, Maharashtra',
    responsibilities: [
      'Developed and enhanced real-time monitoring dashboards and analytics for industrial automation projects, enabling efficient visualization of operational data and system performance.',
      'Designed and optimized data processing workflows, backend integrations, and API communication pipelines to ensure reliable data flow, scalability, and improved application performance.',
      'Collaborated with cross-functional teams to troubleshoot, test, and optimize software solutions, contributing to system reliability and faster issue resolution.',
      'Contributed to Industry 4.0 and industrial monitoring solutions for enterprises including Volkswagen, CEAT, Eicher, Elkem, Endurance, Siyarams, and Baidyanath supporting real-time monitoring and operational insights.',
    ],
  },
  {
    company: 'Libreonix Pvt Ltd',
    role: 'Front End Developer Intern',
    period: 'Oct 2025 — Nov 2025',
    location: 'Nagpur, Maharashtra',
    responsibilities: [
      'Developed responsive web pages using HTML, CSS, and JavaScript, ensuring a seamless user experience across devices.',
      'Implemented UI components and optimized website layouts to improve usability, performance, and visual appeal.',
      'Collaborated with the team to integrate frontend interfaces with backend APIs and troubleshoot application issues.',
      'Participated in testing, debugging, and code optimization activities to deliver high-quality web applications.',
    ],
  },
];

export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  tech: string[];
  summary: string;
  details: string[];
}

export const PROJECTS: Project[] = [
  {
    id: 'wildlife-detection',
    number: '01',
    title: 'AI-Powered Wildlife Detection System',
    category: 'Computer Vision · Automation',
    tech: ['Python', 'OpenCV', 'Google Colab'],
    summary:
      'A Python-based vision system for real-time threat detection, automated decision workflows, and alert delivery.',
    details: [
      'Developed a Python-based AI system using OpenCV and Computer Vision, achieving up to 95% detection accuracy for real-time threat detection.',
      'Implemented real-time object detection, data processing, and automated decision workflows for event monitoring.',
      'Built an automated notification system, dashboard integration, and alert pipeline for faster response and monitoring.',
    ],
  },
  {
    id: 'solar-dashboard',
    number: '02',
    title: 'Real-Time Solar Monitoring Dashboard',
    category: 'IoT Telemetry · Dashboards',
    tech: ['HTML/CSS', 'JavaScript', 'Node-RED', 'ThingsBoard'],
    summary:
      'A solar monitoring system that collects, processes, and visualizes generation data through interactive dashboards.',
    details: [
      'Developed a real-time solar monitoring system using Node-RED and ThingsBoard to collect, process, and visualize solar generation data through interactive dashboards.',
      'Configured data flows and telemetry pipelines to monitor key parameters such as energy generation, power output, voltage, and system performance in real time.',
      'Created customized dashboards, alerts, and reporting features in ThingsBoard for efficient performance tracking and proactive issue identification.',
    ],
  },
  {
    id: 'solar-cloud',
    number: '03',
    title: 'Cloud-Based Solar Analytics System',
    category: 'Cloud IoT · Serverless Analytics',
    tech: ['AWS IoT Core', 'AWS Lambda', 'DynamoDB'],
    summary:
      'A cloud monitoring and analytics pipeline for solar plant performance, fault detection, and predictive maintenance.',
    details: [
      'Developed a cloud-based solar monitoring system, integrating IoT devices and sensors to monitor voltage, current, power output, and energy generation for remote monitoring and analytics.',
      'Built automated data processing workflows using AWS Lambda for real-time analysis, alert generation, and performance tracking.',
      'Designed interactive dashboards and visualization tools for solar plant performance, fault detection, and predictive maintenance.',
    ],
  },
];

export interface SkillGroup {
  label: string;
  skills: string[];
}

export const SKILLS: SkillGroup[] = [
  {
    label: 'Languages',
    skills: ['Python', 'HTML/CSS', 'JavaScript', 'SQL'],
  },
  {
    label: 'Frameworks & Technologies',
    skills: ['React.js', 'Node.js', 'MongoDB', 'Node-RED', 'ThingsBoard', 'TypeScript'],
  },
  {
    label: 'Developer Tools',
    skills: [
      'Git',
      'GitHub',
      'VS Code',
      'AWS IoT Core',
      'Tableau',
      'Power BI',
      'MySQL',
      'Arduino IDE',
    ],
  },
];

export const CERTIFICATIONS = [
  {
    name: 'Certificate of Business Ethics',
    issuer: 'NPTEL',
    year: '2026',
  },
  {
    name: 'Mathematical Foundation of Machine Learning',
    issuer: 'Udemy',
    year: '',
  },
  {
    name: 'Google Cloud Gen AI Certificate',
    issuer: 'Google Cloud',
    year: '',
  },
];

export const BREAKPOINTS = {
  xs: 0,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
};

export const ANIMATION_DURATION = {
  fast: 150,
  normal: 300,
  slow: 500,
};