'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { slideUpVariant, containerVariant } from '@/animations/variants';

interface HeadingProps {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  children: React.ReactNode;
  className?: string;
  gradient?: boolean;
  animated?: boolean;
}

export const Heading = ({
  as: Component = 'h1',
  children,
  className,
  gradient,
  animated = true,
}: HeadingProps) => {
  const baseClass = cn(
    'font-bold tracking-tight',
    gradient && 'bg-gradient-to-r from-neutral-900 to-neutral-600 dark:from-neutral-50 dark:to-neutral-300 bg-clip-text text-transparent',
    className
  );

  if (animated) {
    return (
      <motion.div
        variants={slideUpVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <Component className={baseClass}>{children}</Component>
      </motion.div>
    );
  }

  return <Component className={baseClass}>{children}</Component>;
};

interface TextProps {
  children: React.ReactNode;
  className?: string;
  muted?: boolean;
  subtle?: boolean;
  animated?: boolean;
}

export const Text = ({
  children,
  className,
  muted,
  subtle,
  animated = true,
}: TextProps) => {
  const baseClass = cn(
    'text-base md:text-lg leading-relaxed',
    muted && 'text-neutral-600 dark:text-neutral-400',
    subtle && 'text-neutral-500 dark:text-neutral-500',
    className
  );

  if (animated) {
    return (
      <motion.p
        variants={slideUpVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className={baseClass}
      >
        {children}
      </motion.p>
    );
  }

  return <p className={baseClass}>{children}</p>;
};

interface HeroTextProps {
  children: React.ReactNode;
  className?: string;
}

export const HeroText = ({ children, className }: HeroTextProps) => {
  return (
    <motion.h1
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className={cn(
        'text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight',
        className
      )}
    >
      {children}
    </motion.h1>
  );
};

interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
  from?: string;
  to?: string;
}

export const GradientText = ({
  children,
  className,
  from = 'from-neutral-900',
  to = 'to-neutral-600',
}: GradientTextProps) => {
  return (
    <span
      className={cn(
        `bg-gradient-to-r ${from} ${to} dark:from-neutral-50 dark:to-neutral-300 bg-clip-text text-transparent`,
        className
      )}
    >
      {children}
    </span>
  );
};
