import type { Metadata } from 'next';
import { HeroSection } from '@/components/sections/HeroSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';

export const metadata: Metadata = {
  title: 'Projects - Premium Portfolio',
  description: 'Explore my featured projects and case studies showcasing my work.',
};

export default function ProjectsPage() {
  return (
    <>
      <HeroSection
        title="Featured Projects"
        description="A curated selection of my best work spanning full-stack development, design systems, and innovative solutions"
        showScrollIndicator={false}
      />

      <ProjectsSection />
    </>
  );
}
