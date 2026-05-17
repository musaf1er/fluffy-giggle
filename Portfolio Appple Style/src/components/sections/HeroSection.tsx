'use client';

import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Container } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { HeroText } from '@/components/ui/Typography';
import { cn } from '@/lib/utils';

interface HeroSectionProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  description?: string;
  cta?: {
    text: string;
    href: string;
    variant?: 'primary' | 'secondary' | 'ghost';
  }[];
  showScrollIndicator?: boolean;
  className?: string;
}

export const HeroSection = ({
  title,
  subtitle,
  description,
  cta,
  showScrollIndicator = true,
  className,
}: HeroSectionProps) => {
  return (
    <section className={cn('relative min-h-screen flex items-center pt-24 md:pt-32', className)}>
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-neutral-50 to-white dark:from-neutral-950 dark:to-neutral-900 -z-10" />

      <Container>
        <div className="max-w-4xl">
          {/* Subtitle */}
          {subtitle && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6 md:mb-8"
            >
              <span className="text-sm md:text-base font-semibold text-sage-600 dark:text-sage-400">
                {subtitle}
              </span>
            </motion.div>
          )}

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mb-6 md:mb-8"
          >
            <HeroText>{title}</HeroText>
          </motion.div>

          {/* Description */}
          {description && (
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg md:text-xl text-neutral-600 dark:text-neutral-400 mb-8 md:mb-12 max-w-2xl leading-relaxed"
            >
              {description}
            </motion.p>
          )}

          {/* CTA Buttons */}
          {cta && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              {cta.map((button, index) => (
                <Button
                  key={index}
                  variant={button.variant || 'primary'}
                  size="lg"
                  asChild
                >
                  <a href={button.href}>{button.text}</a>
                </Button>
              ))}
            </motion.div>
          )}
        </div>
      </Container>

      {/* Scroll Indicator */}
      {showScrollIndicator && (
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-neutral-400"
        >
          <ChevronDown size={32} />
        </motion.div>
      )}
    </section>
  );
};
