import type { Project } from '../types/portfolio';

export const PROJECTS: Project[] = [
  {
    id: 'meridian-ledger',
    title: 'Meridian Ledger',
    tagline: 'Cash-flow forecasting for independent studios',
    summary:
      'A calm financial planning workspace built with Next.js, PostgreSQL, and real-time scenario modeling for small product teams.',
    category: 'Full-Stack',
    year: '2026',
    role: 'Lead Engineer & Designer',
    image: '/src/assets/images/project_ledger_dashboard_1797684481670.jpg',
    imageAlt: 'Matte black ultrawide monitor showing a minimal dark-mode timeline and financial layout',
    featured: true,
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Vercel'],
    overview:
      'Independent studios needed a forecasting tool that felt closer to a well-set ledger than a cluttered spreadsheet. Meridian Ledger models retainers, invoice schedules, and runway projections inside a keyboard-first dark workspace.',
    highlights: [
      'Engineered an optimistic timeline editor capable of recalculating 18-month projections in under 12 milliseconds.',
      'Designed a high-contrast dark surface hierarchy with strict tabular numeral alignment for financial rows.',
      'Deployed edge-cached read routes alongside transactional API mutations with zero cold-start stutter.',
    ],
    metrics: [
      { label: 'P95 API Latency', value: '48 ms' },
      { label: 'Initial JS Bundle', value: '74 kB' },
      { label: 'Active Teams', value: '320+' },
    ],
    liveUrl: 'https://example.com/meridian-ledger',
    repoUrl: 'https://github.com/alebachew/meridian-ledger',
  },
  {
    id: 'basalt-ui',
    title: 'Basalt UI',
    tagline: 'Accessible primitives for dark-first products',
    summary:
      'A zero-runtime design token system and React component suite tailored for crisp, low-glare developer and editorial interfaces.',
    category: 'Design Systems',
    year: '2025',
    role: 'Creator & Maintainer',
    image: '/src/assets/images/project_design_system_1797684482360.jpg',
    imageAlt: 'Layered charcoal stone blocks, smoked glass planes, and brushed aluminum cylinders on a precision grid',
    stack: ['React 19', 'Tailwind v4', 'TypeScript', 'Radix Primitives'],
    overview:
      'Most dark themes simply invert white surfaces and lose hierarchy. Basalt UI encodes calibrated luminance steps, hairline borders, and optical font adjustments into reusable CSS custom properties and accessible components.',
    highlights: [
      'Authored 32 keyboard-navigable components with automated WCAG AA contrast checks across every surface pair.',
      'Packaged strict spacing, radius, and focus-ring tokens for seamless Tailwind CSS v4 adoption.',
      'Documented interactive usage examples with live copy-paste source panels.',
    ],
    metrics: [
      { label: 'Components', value: '32' },
      { label: 'GitHub Stars', value: '1.4k' },
      { label: 'Contrast Target', value: 'AA+' },
    ],
    liveUrl: 'https://example.com/basalt-ui',
    repoUrl: 'https://github.com/alebachew/basalt-ui',
  },
  {
    id: 'folio-note',
    title: 'Folio Note',
    tagline: 'Distraction-free Markdown publishing',
    summary:
      'A fast personal writing and static publishing workflow that compiles local Markdown drafts straight into SEO-ready essays.',
    category: 'Full-Stack',
    year: '2025',
    role: 'Full-Stack Developer',
    image: '/src/assets/images/project_collab_editor_1797684482518.jpg',
    imageAlt: 'Space-black laptop open on a dark basalt table beside a ceramic espresso cup and linen notebook',
    stack: ['Next.js', 'MDX', 'Tailwind CSS', 'GitHub Actions'],
    overview:
      'Folio Note strips away visual noise so technical writers can draft, preview, and ship essays from a single browser tab or Git repository. Every published post ships zero unnecessary client JavaScript.',
    highlights: [
      'Built split-pane preview scrolling synced cleanly via requestAnimationFrame and compositor transforms.',
      'Integrated automatic reading-time calculation, heading anchors, and OpenGraph social card templates.',
      'Reduced publishing friction with Git-backed draft branches and instant preview URLs.',
    ],
    metrics: [
      { label: 'Lighthouse Score', value: '100' },
      { label: 'Build Time', value: '2.1 s' },
      { label: 'Monthly Readers', value: '14k' },
    ],
    liveUrl: 'https://example.com/folio-note',
    repoUrl: 'https://github.com/alebachew/folio-note',
  },
  {
    id: 'trace-cli',
    title: 'Trace CLI',
    tagline: 'Lightweight bundle and route budget checker',
    summary:
      'An open-source command-line tool that flags oversized client chunks, duplicate packages, and slow image assets in pull requests.',
    category: 'Open Source',
    year: '2024',
    role: 'Author',
    image: '/src/assets/images/project_cloud_cli_1797684483647.jpg',
    imageAlt: 'Macro photograph of dark anodized aluminum heatsink fins catching warm grazing light',
    stack: ['TypeScript', 'Node.js', 'esbuild', 'GitHub API'],
    overview:
      'Performance regressions rarely happen in a single dramatic commit. Trace CLI runs quietly inside CI pipelines, comparing every build artifact against strict size budgets before code merges to main.',
    highlights: [
      'Zero external runtime dependencies, executing full diff reports on mid-sized web apps in under 400 ms.',
      'Outputs concise, human-readable terminal tables with tabular byte alignments.',
      'Ships a drop-in GitHub Action workflow for automatic pull-request budget summaries.',
    ],
    metrics: [
      { label: 'Weekly Downloads', value: '8.2k' },
      { label: 'Runtime Deps', value: '0' },
      { label: 'Avg Scan Time', value: '380 ms' },
    ],
    repoUrl: 'https://github.com/alebachew/trace-cli',
  },
];
