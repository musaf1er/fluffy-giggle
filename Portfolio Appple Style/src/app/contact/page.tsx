import type { Metadata } from 'next';
import { HeroSection } from '@/components/sections/HeroSection';
import { ContactSection } from '@/components/sections/ContactSection';

export const metadata: Metadata = {
  title: 'Contact - Premium Portfolio',
  description: 'Get in touch with me for project inquiries or collaborations.',
};

export default function ContactPage() {
  return (
    <>
      <HeroSection
        title="Let's Work Together"
        description="Have a project in mind? I'd love to hear about it. Send me a message and let's create something amazing."
        showScrollIndicator={false}
      />

      <ContactSection />
    </>
  );
}
