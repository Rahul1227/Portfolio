export type Category = 'full-stack' | 'blockchain' | 'ai-ml';

export type ProjectVisual =
  | 'aarambh'
  | 'vehicle'
  | 'healthbridge'
  | 'tokenmaster'
  | 'sahaybot'
  | 'researchbuddy'
  | 'booklens'
  | 'rankprop'
  | 'food-panda'
  | 'drishya'
  | 'scoreresume';

export interface CaseStudy {
  problem: string;
  solution: string;
  contributions: string[];
  decisions: { title: string; detail: string }[];
  challenges: { title: string; detail: string }[];
  results: string[];
  limitations: string[];
  architecture: { label: string; detail: string }[];
}

export interface Project {
  id: string;
  slug: string;
  editorialStatus: 'draft' | 'published';
  title: string;
  subtitle: string;
  summary: string;
  categories: Category[];
  primaryCategory: Category;
  stack: string[];
  highlight: string;
  year: string;
  role: string;
  environment?: string;
  repository?: string;
  live?: string;
  visual: ProjectVisual;
  featured: boolean;
  caseStudy: CaseStudy;
}

export interface Profile {
  name: string;
  firstName: string;
  title: string;
  degree: string;
  institution: string;
  location: string;
  intro: string;
  about: string;
  email: string;
  github: string;
  linkedin: string;
  highlights: string[];
}

export interface Internship {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  contributions: string[];
  stack: string[];
  mark: string;
}

export interface Education {
  id: string;
  institution: string;
  shortName: string;
  degree: string;
  period: string;
  location: string;
  detail: string;
  grade?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  skills: string[];
}

export interface ResumeVersion {
  id: string;
  label: string;
  description: string;
  path: string;
  downloadName: string;
  recommended: boolean;
}

export interface ResearchInterest {
  id: string;
  title: string;
  subtitle: string;
  kind: string;
  description: string;
  findingLabel: string;
  finding: string;
  note: string;
  tags: string[];
}
