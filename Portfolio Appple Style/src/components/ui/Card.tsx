'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { hoverElevationVariant } from '@/animations/variants';

interface CardProps {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'glass';
  hover?: boolean;
  animated?: boolean;
}

export const Card = ({
  children,
  className,
  variant = 'default',
  hover = true,
  animated = true,
}: CardProps) => {
  const variants = {
    default: 'bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-soft',
    glass: 'backdrop-blur-xl bg-white/70 dark:bg-neutral-950/80 border border-white/20 dark:border-neutral-700/30 shadow-soft',
  };

  const baseClass = cn(
    'rounded-3xl p-6 md:p-8 transition-all duration-300',
    variants[variant],
    hover && 'hover:shadow-soft-lg',
    className
  );

  if (animated && hover) {
    return (
      <motion.div
        variants={hoverElevationVariant}
        initial="rest"
        whileHover="hover"
        className={baseClass}
      >
        {children}
      </motion.div>
    );
  }

  return <div className={baseClass}>{children}</div>;
};

interface CardGridProps {
  children: ReactNode;
  columns?: 1 | 2 | 3 | 4;
  gap?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const CardGrid = ({
  children,
  columns = 3,
  gap = 'lg',
  className,
}: CardGridProps) => {
  const gapMap = {
    sm: 'gap-4',
    md: 'gap-6',
    lg: 'gap-8',
  };

  const columnMap = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <div
      className={cn(
        'grid',
        columnMap[columns],
        gapMap[gap],
        className
      )}
    >
      {children}
    </div>
  );
};
