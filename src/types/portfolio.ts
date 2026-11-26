export interface ProjectLink {
  label: string;
  url: string;
  displayUrl: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  description: string;
  technologies: string[];
  techNote?: string;
  liveLinks: ProjectLink[];
  statusLabel: string;
}

export interface CertificationItem {
  id: string;
  codeIndex: string;
  name: string;
  issuer: string;
  issueDate: string;
  credentialId?: string;
  fileUrl: string;
  fileType: 'pdf' | 'image';
  fileName: string;
  verifyUrl?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  rankBadge: string;
  organizer: string;
  date: string;
  topics: string[];
  certificateFileUrl: string;
  certificateFileName: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  items: string[];
}
