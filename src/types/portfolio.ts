export type SkillLevelLabel = 'Foundational' | 'Intermediate' | 'Proficient' | 'Advanced';

export type ProjectStage = 'Submitted Project' | 'Completed' | 'Developing';

export type ProjectDomain = 'AI' | 'Healthcare' | 'Agriculture' | 'Education' | 'Sustainability';

export type AchievementTier = 'first' | 'second' | 'standard';

export type CertificateCategory =
  | 'Competitions'
  | 'Sports'
  | 'Technical Certifications'
  | 'Achievements';

export type LanguageCode = 'en' | 'te';

export interface SkillItem {
  id: string;
  name: string;
  level?: string;
  percent?: number;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  domains: ProjectDomain[];
  stage: ProjectStage;
  eventOrSubmission?: string;
  summary: string;
  details: string;
  technologies: string[];
  imageUrl: string;
  githubUrl: string;
  demoUrl: string;
  docsUrl?: string;
  featured?: boolean;
}

export interface FutureConceptItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  problem: string;
  proposedSolution: string;
  futureVision: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  category: string;
  tier?: AchievementTier;
  eventName: string;
  location?: string;
  year: string;
  highlight: string;
  description: string;
  additionalExperience?: string;
  photoUrl: string;
  illustrationUrl?: string;
  certificateUrl: string;
}

export interface VisionPillar {
  id: string;
  title: string;
  domain: string;
  description: string;
}

export interface VisionData {
  headline: string;
  lead: string;
  ambitionStatement: string;
  principles: string[];
  pillars: VisionPillar[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  timeframe: string;
  category: string;
  description: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  board?: string;
  score?: string;
  status?: string;
  location: string;
  timeframe: string;
  highlights: string;
  marksheetUrl?: string;
  certificateUrl?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: CertificateCategory;
  timeframe: string;
  status: string;
  credentialUrl: string;
  imageUrl?: string;
}

export interface HeroData {
  name: string;
  professionalTitle: string;
  founderIdentity?: string;
  headline: string;
  intro: string;
  brandEcosystem: string;
  heroImage: string;
}

export interface AboutData {
  headline: string;
  paragraphs: string[];
  illustrationUrl?: string;
  photoUrl?: string;
  focusAreas: {
    id: string;
    title: string;
    description: string;
  }[];
}

export interface ContactData {
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  whatsapp: string;
  location: string;
  availabilityNote: string;
}

export interface FooterData {
  tagline: string;
  copyrightName: string;
  year: string;
}

export interface PortfolioData {
  hero: HeroData;
  about: AboutData;
  achievements: AchievementItem[];
  skillCategories: SkillCategory[];
  projects: ProjectItem[];
  futureConcepts: FutureConceptItem[];
  vision: VisionData;
  experiences: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  contact: ContactData;
  footer: FooterData;
  customResumeName?: string;
  customResumeDataUrl?: string;
}
