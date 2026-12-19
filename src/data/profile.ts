import type { CapabilityItem, ExperienceItem } from '../types/portfolio';

export const PROFILE = {
  brand: 'Alebachew',
  role: 'Software Engineer & Product Designer',
  location: 'Remote · Available for select work',
  email: 'alebachew.chz@gmail.com',
  headline: 'Building quiet, durable software for the modern web.',
  lead: 'I design and engineer fast, accessible interfaces and resilient full-stack applications with TypeScript, Next.js, and Tailwind CSS. Focused on clarity, longevity, and thoughtful detail.',
  heroImage: '/src/assets/images/hero_workspace_portrait_1797684482388.jpg',
  heroImageAlt: 'Minimal dark concrete studio desk with a closed laptop and slim warm brass lamp',
  responseTime: 'Typically replies within one business day.',
  socials: [
    { label: 'GitHub', href: 'https://github.com', handle: '@alebachew' },
    { label: 'LinkedIn', href: 'https://linkedin.com', handle: 'in/alebachew' },
    { label: 'X', href: 'https://x.com', handle: '@alebachew' },
  ],
  stats: [
    { value: '6+', label: 'Years building web software' },
    { value: '24', label: 'Shipped client & product builds' },
    { value: '18', label: 'Published technical essays' },
    { value: '99.9%', label: 'Target production availability' },
  ],
  bioParagraphs: [
    'I approach engineering as an editorial craft. Every screen should remove friction, every API boundary should be predictable, and every codebase should remain calm to read a year after launch.',
    'Most of my work lives at the seam between design systems and server architecture—translating loose product sketches into sharp, responsive interfaces backed by clean data models and automated deployments on Vercel.',
    'When I am not shipping product work, I write essays about web performance, interface typography, and maintaining small open-source utilities.',
  ],
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    index: '01',
    period: '2024 — Present',
    role: 'Independent Software Engineer',
    organization: 'Self-Employed',
    summary:
      'Partnering with founders and product teams to architect Next.js applications, design systems, and edge-deployed APIs.',
  },
  {
    index: '02',
    period: '2022 — 2024',
    role: 'Senior Frontend Engineer',
    organization: 'Northfield Labs',
    summary:
      'Led the migration to a unified React and Tailwind component library, reducing bundle size by 38% across four web products.',
  },
  {
    index: '03',
    period: '2020 — 2022',
    role: 'Full-Stack Developer',
    organization: 'Kestrel Digital',
    summary:
      'Built customer dashboards, real-time editorial workflows, and PostgreSQL-backed billing pipelines for SaaS clients.',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    index: '01',
    title: 'Web Applications',
    description: 'End-to-end TypeScript applications with server rendering, API design, and reliable state architecture.',
  },
  {
    index: '02',
    title: 'Design Systems',
    description: 'Accessible, token-driven component libraries built in Tailwind CSS with strict typographic discipline.',
  },
  {
    index: '03',
    title: 'Performance & Deployment',
    description: 'Core Web Vitals tuning, bundle auditing, and continuous GitHub-to-Vercel delivery pipelines.',
  },
];
