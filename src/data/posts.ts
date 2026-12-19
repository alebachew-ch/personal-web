import type { BlogPost } from '../types/portfolio';

export const POSTS: BlogPost[] = [
  {
    id: 'calm-dark-surfaces',
    slug: 'designing-calm-dark-surfaces',
    title: 'Designing calm dark surfaces without neon clichés',
    excerpt:
      'How subtle luminance steps, hairline borders, and warm optical compensation replace harsh pure-black contrast.',
    date: 'Dec 2026',
    isoDate: '2026-12-08',
    readTime: '6 min read',
    category: 'Design',
    blocks: [
      {
        type: 'paragraph',
        content:
          'Most dark interfaces fail for the same reason: they invert a white layout, drop pure black behind bright white text, and compensate for the flat result with glowing colored borders. Over ten minutes of reading, that contrast causes real eye fatigue.',
      },
      {
        type: 'heading',
        content: 'Build depth with small luminance deltas',
      },
      {
        type: 'paragraph',
        content:
          'Instead of #000000, begin with a near-black neutral like #09090B and step structural containers up by only a few percentage points (#111114, #17171B). Separate layers with a crisp 1px hairline border or a restrained tone shift—never both heavy shadows and thick borders at once.',
      },
      {
        type: 'code',
        language: 'css',
        content: `@theme {
  --color-canvas: #09090b;
  --color-surface: #111114;
  --color-hairline: #232329;
  --color-ink: #f4f4f5;
  --color-ink-secondary: #a8a8b3;
}`,
      },
      {
        type: 'heading',
        content: 'Compensate optically for light text',
      },
      {
        type: 'paragraph',
        content:
          'Light glyphs glow slightly against dark backgrounds, making tight letter-spacing feel cramped and ultra-thin weights look spindly. Adding a trace of positive tracking (+0.005em) and capping muted metadata at a readable #8E8E9A keeps every line effortless to scan.',
      },
      {
        type: 'quote',
        content:
          'Good dark mode does not announce itself with bright accents. It recedes quietly so the content carries the room.',
      },
    ],
  },
  {
    id: 'zero-drama-vercel-deploys',
    slug: 'structuring-nextjs-for-calm-deploys',
    title: 'Structuring web apps for predictable Vercel deployments',
    excerpt:
      'Practical repository conventions that keep server boundaries explicit, preview environments fast, and rollbacks boring.',
    date: 'Nov 2026',
    isoDate: '2026-11-19',
    readTime: '5 min read',
    category: 'Engineering',
    blocks: [
      {
        type: 'paragraph',
        content:
          'Fast deployment platforms remove infrastructure friction, yet projects still bog down when data fetching, UI components, and validation logic bleed into the same files. A clean folder boundary pays dividends the moment a second contributor opens the repo.',
      },
      {
        type: 'heading',
        content: 'Keep components pure and data centralized',
      },
      {
        type: 'paragraph',
        content:
          'Isolate copy, metadata, and content arrays inside a typed data layer. Keep interactive UI state local to small client components, and push validation schemas into shared utilities so both client feedback and API handlers enforce the exact same rules.',
      },
      {
        type: 'list',
        content: 'Core deployment checklist',
        items: [
          'Run strict TypeScript checks and production builds on every pull request.',
          'Pin external font loading and provide explicit aspect ratios for every media frame.',
          'Verify environment variables exist in preview and production scopes before shipping.',
          'Keep third-party client scripts minimal and measure initial JavaScript weight.',
        ],
      },
      {
        type: 'paragraph',
        content:
          'When each piece has a clear contract, shipping a change feels calm: push a branch to GitHub, review the preview URL on mobile and desktop, and merge with confidence.',
      },
    ],
  },
  {
    id: 'sub-50ms-filtering',
    slug: 'instant-client-filtering-patterns',
    title: 'Why local filtering beats over-engineered pagination for portfolios',
    excerpt:
      'Keeping small editorial catalogs crisp with memoized client filtering, accessible tab states, and zero layout jump.',
    date: 'Oct 2026',
    isoDate: '2026-10-27',
    readTime: '4 min read',
    category: 'Performance',
    blocks: [
      {
        type: 'paragraph',
        content:
          'Developers often reach for network-backed pagination on collections containing fewer than fifty records. Every category click introduces a loading flicker, breaks browser back expectations, and hides good work behind unnecessary round trips.',
      },
      {
        type: 'heading',
        content: 'Measure the actual payload first',
      },
      {
        type: 'paragraph',
        content:
          'Thirty project summaries and blog excerpts serialize to roughly 12 kilobytes before compression. Sending that lightweight index once means every category switch and search keystroke settles inside a single animation frame.',
      },
      {
        type: 'code',
        language: 'ts',
        content: `const visiblePosts = useMemo(() => {
  const normalized = query.trim().toLowerCase();
  return posts.filter((post) => {
    const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
    const matchesQuery =
      !normalized ||
      post.title.toLowerCase().includes(normalized) ||
      post.excerpt.toLowerCase().includes(normalized);
    return matchesCategory && matchesQuery;
  });
}, [posts, activeCategory, query]);`,
      },
      {
        type: 'paragraph',
        content:
          'Defer heavy media and long-form article markdown until the user explicitly opens a project case study or essay. You get instant navigation while keeping initial page weight feather-light.',
      },
    ],
  },
  {
    id: 'typography-as-layout',
    slug: 'typography-carries-minimal-layout',
    title: 'Letting typography carry a minimal layout',
    excerpt:
      'Pairing geometric sans headings with quiet body prose, tabular numerals, and balanced headlines instead of decorative boxes.',
    date: 'Sep 2026',
    isoDate: '2026-09-14',
    readTime: '5 min read',
    category: 'Design',
    blocks: [
      {
        type: 'paragraph',
        content:
          'Whenever a layout feels empty, the temptation is to draw another card border or scatter rounded badges across the page. Most of the time, the real missing ingredient is clear typographic hierarchy.',
      },
      {
        type: 'heading',
        content: 'Three deliberate adjustments that replace clutter',
      },
      {
        type: 'list',
        content: 'High-leverage typographic habits',
        items: [
          'Use text-wrap: balance on headlines to eliminate lonely single-word trailing lines.',
          'Render dates, years, and metrics with tabular numerals so columns align cleanly.',
          'Replace pill-wrapped metadata tags with unboxed prose separated by quiet typographic dots.',
        ],
      },
      {
        type: 'quote',
        content:
          'When proportion, rhythm, and contrast are tuned properly, whitespace becomes an active structural element rather than empty space.',
      },
    ],
  },
];
