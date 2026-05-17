import type { Metadata } from 'next';
import { HeroSection } from '@/components/sections/HeroSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';

export const metadata: Metadata = {
  title: 'Experience - Premium Portfolio',
  description: 'My professional experience and career journey.',
};

export default function ExperiencePage() {
  return (
    <>
      <HeroSection
        title="Professional Experience"
        description="My journey of building scalable applications and leading high-performing teams"
        showScrollIndicator={false}
      />

      <ExperienceSection />
    </>
  );
}
