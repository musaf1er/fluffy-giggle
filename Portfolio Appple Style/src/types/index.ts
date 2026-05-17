// Project and Portfolio Types
export interface Project {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  category: 'frontend' | 'fullstack' | 'backend' | 'design';
  tags: string[];
  image: string;
  featured: boolean;
  link?: string;
  github?: string;
  year: number;
  role: string;
  achievement?: string;
}

export interface Skill {
  id: string;
  name: string;
  category: 'frontend' | 'backend' | 'tools' | 'soft-skills';
  proficiency: 'beginner' | 'intermediate' | 'expert';
  icon?: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string;
  achievements: string[];
  technologies: string[];
}

export interface SocialLink {
  id: string;
  name: string;
  url: string;
  icon: string;
}

// Navigation Types
export interface NavItem {
  id: string;
  label: string;
  href: string;
}

// Animation Types
export type AnimationVariant = 'fade' | 'slideUp' | 'slideDown' | 'slideLeft' | 'slideRight' | 'scale' | 'scaleIn';

export interface AnimationConfig {
  duration?: number;
  delay?: number;
  ease?: string;
}

// Theme Types
export type Theme = 'light' | 'dark';

// Metadata
export interface PageMetadata {
  title: string;
  description: string;
  ogImage?: string;
  canonical?: string;
}

// Form Types
export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface FormResponse {
  success: boolean;
  message: string;
}
