import type { Project, Skill, Experience, SocialLink, NavItem } from '@/types';

export const PORTFOLIO_OWNER = 'Your Name';
export const PORTFOLIO_TITLE = 'Premium Portfolio';
export const PORTFOLIO_DESCRIPTION = 'A premium Apple-inspired personal portfolio website. Full-stack engineer focused on building elegant, performant, and user-centric digital experiences.';

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://portfolio.example.com';
export const SITE_EMAIL = process.env.NEXT_PUBLIC_EMAIL || 'hello@example.com';

// Navigation Links
export const NAV_ITEMS: NavItem[] = [
  { id: '1', label: 'Home', href: '/' },
  { id: '2', label: 'About', href: '/about' },
  { id: '3', label: 'Projects', href: '/projects' },
  { id: '4', label: 'Skills', href: '/skills' },
  { id: '5', label: 'Experience', href: '/experience' },
  { id: '6', label: 'Contact', href: '/contact' },
];

// Projects
export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    shortDescription: 'Premium shopping experience redesign',
    description: 'A full-featured e-commerce platform built with Next.js and TypeScript. Features real-time inventory, advanced filtering, and a checkout flow optimized for conversion. Achieved 98 Lighthouse score.',
    category: 'fullstack',
    tags: ['Next.js', 'TypeScript', 'Stripe', 'PostgreSQL', 'Redis'],
    image: 'https://images.unsplash.com/photo-1563062410-a2c5c23a0e1f?w=1200&h=800&fit=crop',
    featured: true,
    link: 'https://example-ecommerce.com',
    github: 'https://github.com/yourusername/ecommerce',
    year: 2024,
    role: 'Full-Stack Engineer',
    achievement: 'Increased conversion by 45% through UX optimization',
  },
  {
    id: '2',
    title: 'Analytics Dashboard',
    shortDescription: 'Real-time data visualization system',
    description: 'An enterprise analytics dashboard with real-time data processing. Built with React, D3.js, and WebSockets. Handles millions of data points with smooth performance.',
    category: 'frontend',
    tags: ['React', 'D3.js', 'WebSockets', 'Node.js', 'PostgreSQL'],
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200&h=800&fit=crop',
    featured: true,
    link: 'https://example-analytics.com',
    github: 'https://github.com/yourusername/analytics',
    year: 2024,
    role: 'Frontend Engineer',
    achievement: 'Processed 10M+ data points in real-time',
  },
  {
    id: '3',
    title: 'Design System',
    shortDescription: 'Scalable component library',
    description: 'A comprehensive design system with 100+ reusable components, complete documentation, and Storybook integration. Used across 15+ projects.',
    category: 'design',
    tags: ['React', 'TypeScript', 'Storybook', 'Tailwind CSS'],
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&h=800&fit=crop',
    featured: false,
    github: 'https://github.com/yourusername/design-system',
    year: 2023,
    role: 'Design Engineer',
    achievement: 'Standardized component library across all products',
  },
  {
    id: '4',
    title: 'Mobile App',
    shortDescription: 'Cross-platform mobile application',
    description: 'A native iOS and Android app built with React Native. Features offline-first architecture, real-time sync, and beautiful animations.',
    category: 'fullstack',
    tags: ['React Native', 'Firebase', 'Expo', 'TypeScript'],
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&h=800&fit=crop',
    featured: false,
    year: 2023,
    role: 'Full-Stack Engineer',
    achievement: '500K+ downloads across both platforms',
  },
  {
    id: '5',
    title: 'Content Platform',
    shortDescription: 'Headless CMS solution',
    description: 'A flexible headless CMS built with Node.js and GraphQL. Supports multiple content types, advanced permissions, and version control.',
    category: 'backend',
    tags: ['Node.js', 'GraphQL', 'MongoDB', 'Redis', 'Docker'],
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=800&fit=crop',
    featured: false,
    github: 'https://github.com/yourusername/cms',
    year: 2023,
    role: 'Backend Engineer',
    achievement: 'Serves 100+ content creators',
  },
];

// Skills
export const SKILLS: Skill[] = [
  // Frontend
  { id: '1', name: 'React', category: 'frontend', proficiency: 'expert' },
  { id: '2', name: 'Next.js', category: 'frontend', proficiency: 'expert' },
  { id: '3', name: 'TypeScript', category: 'frontend', proficiency: 'expert' },
  { id: '4', name: 'Tailwind CSS', category: 'frontend', proficiency: 'expert' },
  { id: '5', name: 'Framer Motion', category: 'frontend', proficiency: 'expert' },
  { id: '6', name: 'Vue.js', category: 'frontend', proficiency: 'intermediate' },
  { id: '7', name: 'CSS/SCSS', category: 'frontend', proficiency: 'expert' },
  { id: '8', name: 'Web Performance', category: 'frontend', proficiency: 'expert' },
  
  // Backend
  { id: '9', name: 'Node.js', category: 'backend', proficiency: 'expert' },
  { id: '10', name: 'PostgreSQL', category: 'backend', proficiency: 'expert' },
  { id: '11', name: 'GraphQL', category: 'backend', proficiency: 'expert' },
  { id: '12', name: 'MongoDB', category: 'backend', proficiency: 'intermediate' },
  { id: '13', name: 'Firebase', category: 'backend', proficiency: 'intermediate' },
  { id: '14', name: 'REST APIs', category: 'backend', proficiency: 'expert' },
  
  // Tools
  { id: '15', name: 'Git', category: 'tools', proficiency: 'expert' },
  { id: '16', name: 'Docker', category: 'tools', proficiency: 'intermediate' },
  { id: '17', name: 'CI/CD', category: 'tools', proficiency: 'intermediate' },
  { id: '18', name: 'Figma', category: 'tools', proficiency: 'expert' },
  { id: '19', name: 'Vercel', category: 'tools', proficiency: 'expert' },
  
  // Soft Skills
  { id: '20', name: 'UI/UX Design', category: 'soft-skills', proficiency: 'expert' },
  { id: '21', name: 'Problem Solving', category: 'soft-skills', proficiency: 'expert' },
  { id: '22', name: 'Communication', category: 'soft-skills', proficiency: 'expert' },
  { id: '23', name: 'Leadership', category: 'soft-skills', proficiency: 'intermediate' },
];

// Experience
export const EXPERIENCE: Experience[] = [
  {
    id: '1',
    company: 'Tech Company Inc',
    position: 'Senior Full-Stack Engineer',
    startDate: 'Jan 2023',
    current: true,
    description: 'Leading frontend architecture and building scalable applications with modern technologies.',
    achievements: [
      'Architected new microservices infrastructure',
      'Improved application performance by 60%',
      'Led a team of 5 engineers',
      'Mentored junior developers',
    ],
    technologies: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'React'],
  },
  {
    id: '2',
    company: 'Digital Agency Co',
    position: 'Full-Stack Engineer',
    startDate: 'Jun 2021',
    endDate: 'Dec 2022',
    current: false,
    description: 'Developed and maintained multiple web applications for enterprise clients.',
    achievements: [
      'Built 15+ production applications',
      'Reduced bundle size by 40%',
      'Implemented automated testing',
      'Improved SEO scores to 95+',
    ],
    technologies: ['React', 'Node.js', 'MongoDB', 'Docker', 'AWS'],
  },
  {
    id: '3',
    company: 'StartUp Ventures',
    position: 'Frontend Developer',
    startDate: 'Jan 2020',
    endDate: 'May 2021',
    current: false,
    description: 'Built responsive and interactive user interfaces for mobile and web applications.',
    achievements: [
      'Created design system with 80+ components',
      'Improved mobile performance by 50%',
      'Implemented dark mode across all apps',
      'Led design-to-code handoff process',
    ],
    technologies: ['React', 'Vue.js', 'Tailwind CSS', 'Figma'],
  },
];

// Social Links
export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: '1',
    name: 'GitHub',
    url: process.env.NEXT_PUBLIC_GITHUB_URL || 'https://github.com',
    icon: 'github',
  },
  {
    id: '2',
    name: 'LinkedIn',
    url: process.env.NEXT_PUBLIC_LINKEDIN_URL || 'https://linkedin.com',
    icon: 'linkedin',
  },
  {
    id: '3',
    name: 'Twitter',
    url: process.env.NEXT_PUBLIC_TWITTER_URL || 'https://twitter.com',
    icon: 'twitter',
  },
  {
    id: '4',
    name: 'Email',
    url: `mailto:${SITE_EMAIL}`,
    icon: 'mail',
  },
];
