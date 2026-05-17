import type { Metadata } from 'next';
import { HeroSection } from '@/components/sections/HeroSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { SkillsSection } from '@/components/sections/SkillsSection';

export const metadata: Metadata = {
  title: 'Home - Premium Portfolio',
  description: 'Welcome to my premium portfolio. Explore my latest projects, skills, and professional experience.',
};

export default function HomePage() {
  return (
    <>
      <HeroSection
        subtitle="Full-Stack Engineer & Designer"
        title={
          <>
            Build with <span className="bg-gradient-to-r from-sage-600 to-sage-500 dark:from-sage-400 dark:to-sage-300 bg-clip-text text-transparent">excellence</span>
          </>
        }
        description="I create premium digital experiences with clean code, smooth animations, and thoughtful design. Specializing in modern web technologies and elegant user interfaces."
        cta={[
          { text: 'View My Work', href: '/projects', variant: 'primary' },
          { text: 'Get in Touch', href: '/contact', variant: 'secondary' },
        ]}
        showScrollIndicator
      />

      <ProjectsSection />
      <SkillsSection />
    </>
  );
}
