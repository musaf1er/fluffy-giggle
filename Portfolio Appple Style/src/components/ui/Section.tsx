'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  fullHeight?: boolean;
}

export const Section = ({
  children,
  className,
  id,
  fullHeight,
}: SectionProps) => {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true, margin: '-100px' }}
      className={cn(
        'w-full py-16 md:py-24 lg:py-32',
        fullHeight && 'min-h-screen flex items-center',
        className
      )}
    >
      {children}
    </motion.section>
  );
};

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Container = ({
  children,
  className,
  size = 'xl',
}: ContainerProps) => {
  const sizes = {
    sm: 'max-w-2xl',
    md: 'max-w-4xl',
    lg: 'max-w-6xl',
    xl: 'max-w-7xl',
  };

  return (
    <div
      className={cn(
        'w-full mx-auto px-4 md:px-6 lg:px-8',
        sizes[size],
        className
      )}
    >
      {children}
    </div>
  );
};
