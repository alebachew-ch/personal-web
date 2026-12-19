export type ProjectCategory = 'All' | 'Enterprise' | 'Academic & Innovation' | 'In Progress';

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  title: string;
  organization: string;
  summary: string;
  category: 'Enterprise' | 'Academic & Innovation';
  status: string;
  inProgress?: boolean;
  period: string;
  role: string;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
  highlights: string[];
  links?: ProjectLink[];
}

export type PublicationCategory =
  | 'All'
  | 'Journal Articles'
  | 'Books & Chapters'
  | 'Conferences'
  | 'Research Grants';

export interface Publication {
  id: string;
  title: string;
  authors: string;
  year: string;
  venue: string;
  category: Exclude<PublicationCategory, 'All'>;
  details?: string;
  status?: string;
  doiUrl?: string;
  citation: string;
}

export interface ThesisItem {
  type: 'Supervised' | 'Examined';
  title: string;
  student: string;
  institution: string;
  year: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  location: string;
  sector?: string;
  highlights?: string[];
  websiteUrl?: string;
}

export interface LeadershipItem {
  period: string;
  role: string;
  organization: string;
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  location: string;
  thesisOrProject: string;
  websiteUrl?: string;
}

export interface LanguageProficiency {
  language: string;
  note?: string;
  listening: string;
  reading: string;
  spokenProduction: string;
  spokenInteraction: string;
  writing: string;
}
