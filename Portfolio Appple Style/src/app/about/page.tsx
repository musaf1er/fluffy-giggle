import type { Metadata } from 'next';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';

export const metadata: Metadata = {
  title: 'About - Premium Portfolio',
  description: 'Learn more about my journey, skills, and approach to building digital products.',
};

export default function AboutPage() {
  return (
    <>
      <HeroSection
        title="About Me"
        description="Exploring my journey as a full-stack engineer and designer"
        showScrollIndicator={false}
      />

      <AboutSection />
    </>
  );
}
