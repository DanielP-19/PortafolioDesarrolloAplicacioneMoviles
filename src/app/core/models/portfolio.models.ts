export type SkillLevel = 'Básico' | 'Intermedio' | 'Avanzado';

export type SocialKind = 'github' | 'linkedin' | 'email' | 'other';

export interface SocialLink {
  label: string;
  url: string;
  kind: SocialKind;
}

export interface Profile {
  name: string;
  firstName: string;
  lastName: string;
  initials: string;
  role: string;
  tagline: string;
  description: string;
  location: string;
  availability: string;
  email: string;
  resumeUrl?: string;
  photoUrl?: string;
  socials: SocialLink[];
  focus: string[];
  manifesto: string;
}

export interface AboutFact {
  label: string;
  value: string;
}

export interface AboutContent {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  quote: string;
  quoteAuthor?: string;
  facts: AboutFact[];
}

export interface Skill {
  name: string;
  level: SkillLevel;
}

export interface SkillGroup {
  title: string;
  description: string;
  items: Skill[];
}

export interface ProjectImage {
  image: string;
  alt: string;
  caption: string;
  width?: number;
  height?: number;
  phone?: boolean;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  problem: string;
  role: string;
  technologies: string[];
  features: string[];
  result?: string;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  gallery?: ProjectImage[];
  githubUrl?: string;
  demoUrl?: string;
}

export interface ExperienceItem {
  company: string;
  period: string;
  location: string;
  roles: string[];
  summary: string;
  achievements: string[];
}

export interface EducationItem {
  title: string;
  institution: string;
  period: string;
  description?: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  year: string;
  url?: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export interface Article {
  title: string;
  summary: string;
  date: string;
  url: string;
  tag: string;
}

export interface PortfolioData {
  profile: Profile;
  about: AboutContent;
  skillGroups: SkillGroup[];
  projects: Project[];
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  testimonials: Testimonial[];
  articles: Article[];
}
