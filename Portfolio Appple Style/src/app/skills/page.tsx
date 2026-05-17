import type { Metadata } from 'next';
import { HeroSection } from '@/components/sections/HeroSection';
import { SkillsSection } from '@/components/sections/SkillsSection';

export const metadata: Metadata = {
  title: 'Skills - Premium Portfolio',
  description: 'Explore my technical skills, tools, and expertise in web development.',
};

export default function SkillsPage() {
  return (
    <>
      <HeroSection
        title="Skills & Expertise"
        description="A comprehensive overview of my technical skills, tools, and professional expertise"
        showScrollIndicator={false}
      />

      <SkillsSection />
    </>
  );
}
