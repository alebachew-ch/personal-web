export type ProjectCategory = 'All' | 'Full-Stack' | 'Design Systems' | 'Open Source';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  summary: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  role: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  stack: string[];
  overview: string;
  highlights: string[];
  metrics: ProjectMetric[];
  liveUrl?: string;
  repoUrl?: string;
}

export type PostCategory = 'All' | 'Engineering' | 'Design' | 'Performance';

export interface ArticleBlock {
  type: 'paragraph' | 'heading' | 'quote' | 'code' | 'list';
  content: string;
  language?: string;
  items?: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  isoDate: string;
  readTime: string;
  category: Exclude<PostCategory, 'All'>;
  blocks: ArticleBlock[];
}

export interface ExperienceItem {
  index: string;
  period: string;
  role: string;
  organization: string;
  summary: string;
}

export interface CapabilityItem {
  index: string;
  title: string;
  description: string;
}
