export type Language = 'ar' | 'en';

export type ProjectCategoryKey = 'all' | 'ai' | 'web' | 'backend' | 'realtime';

export interface DeveloperProfile {
  name: string;
  englishName: string;
  role: string;
  roleEn: string;
  headline: string;
  headlineEn: string;
  bio: string;
  bioEn: string;
  location: string;
  locationEn: string;
  phone: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  cvUrl: string;
  cvFileName: string;
  educationTitle: string;
  educationTitleEn: string;
  educationPlace: string;
  educationPlaceEn: string;
  experienceYears: string;
  systemsDelivered: string;
  avatarUrl: string;
  skills: {
    group: string;
    groupEn: string;
    items: string[];
  }[];
  languages: string[];
  languagesEn: string[];
  softSkills: string[];
  softSkillsEn: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  titleEn?: string;
  categoryKey: Exclude<ProjectCategoryKey, 'all'>;
  year: string;
  summary: string;
  summaryEn?: string;
  architectureNotes: string;
  architectureNotesEn?: string;
  impactMetric: string;
  impactMetricEn?: string;
  techStack: string[];
  imageUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
}

export interface CertificateItem {
  id: string;
  title: string;
  titleEn?: string;
  issuer: string;
  issuerEn?: string;
  issueDate: string;
  credentialId: string;
  verifyUrl?: string;
  category: string;
  categoryEn?: string;
  summary: string;
  summaryEn?: string;
  imageUrl?: string;
}
