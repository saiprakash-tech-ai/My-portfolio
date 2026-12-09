export type SkillMasteryStatus = 'demonstrated' | 'learning';

export type ProjectCategory =
  | 'All'
  | 'Artificial Intelligence'
  | 'Machine Learning'
  | 'Backend Engineering'
  | 'Web Development'
  | 'Research';

export interface ProfileLinks {
  linkedin: string | null;
  github: string | null;
  email: string | null;
  resumePdfUrl: string | null;
}

export interface ProfileData {
  fullName: string;
  shortName: string;
  monogram: string;
  roleTitle: string;
  organization: string;
  educationHeadline: string;
  tagline: string;
  animatedInterests: string[];
  technicalInterests: string[];
  portraitImage: string | null;
  portraitAlt: string;
  portraitNote: string;
  summary: string;
  aboutLead: string;
  philosophy: string;
  learningJourney: string;
  careerGoals: string;
  links: ProfileLinks;
}

export interface ExperienceResponsibility {
  id: string;
  area: string;
  summary: string;
  details: string;
  technologies: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  employmentType: string;
  timeframeLabel: string;
  summary: string;
  confidentialityNote: string;
  responsibilities: ExperienceResponsibility[];
}

export interface SkillItem {
  name: string;
  status: SkillMasteryStatus;
  context: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  subtitle: string;
  accent: 'violet' | 'cyan' | 'rose';
  skills: SkillItem[];
}

export interface FreelanceServiceItem {
  id: string;
  title: string;
  accent: 'violet' | 'cyan' | 'pink';
  description: string;
  deliverables: string[];
  technologies: string[];
}

export interface FreelanceData {
  headline: string;
  subtitle: string;
  availabilityNote: string;
  services: FreelanceServiceItem[];
  workflow: {
    step: string;
    title: string;
    detail: string;
  }[];
}

export interface ArchitectureStage {
  label: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  categories: Exclude<ProjectCategory, 'All'>[];
  status: string;
  shortDescription: string;
  problemStatement: string;
  proposedSolution: string;
  techStack: string[];
  contribution: string;
  verifiedResults: string | null;
  githubUrl: string | null;
  liveDemoUrl: string | null;
  coverImage: string | null;
  visualType: 'image' | 'keystroke-svg' | 'nlp-svg';
  architectureStages: ArchitectureStage[];
  featuredSpan?: 'wide' | 'standard';
}

export interface ResearchAttackEvaluation {
  name: string;
  category: string;
  purpose: string;
}

export interface ResearchData {
  title: string;
  program: string;
  status: string;
  publicationStatus: string;
  coverImage: string;
  objective: string;
  problem: string;
  methodology: string[];
  architectureDescription: string;
  datasetInformation: string;
  progressMilestones: {
    phase: string;
    state: 'Completed' | 'In Progress' | 'Planned';
    description: string;
  }[];
  adversarialEvaluations: ResearchAttackEvaluation[];
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  status: string;
  institutionNote: string;
  focusAreas: string[];
  isConfigurablePlaceholder?: boolean;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  status: string;
  credentialSummary: string;
  skillsCovered: string[];
  verificationUrl: string | null;
  certificateNote: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  mode?: 'live-python-api' | 'frontend-preview';
}

export interface ContactFormPayload {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  honeypot?: string;
}

export interface BackendStatus {
  mode: 'live-python-api' | 'frontend-preview';
  apiBaseUrl: string;
  checked: boolean;
  serviceName?: string;
}
