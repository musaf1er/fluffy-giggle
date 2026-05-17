'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'primary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Badge = ({
  children,
  variant = 'default',
  size = 'md',
  className,
}: BadgeProps) => {
  const variants = {
    default: 'bg-neutral-100 text-neutral-900 dark:bg-neutral-800 dark:text-neutral-50',
    primary: 'bg-sage-100 text-sage-900 dark:bg-sage-900 dark:text-sage-100',
    outline: 'border border-neutral-200 text-neutral-900 dark:border-neutral-700 dark:text-neutral-50',
  };

  const sizes = {
    sm: 'px-2.5 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base',
  };

  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn(
        'inline-block rounded-full font-semibold transition-colors duration-300',
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </motion.span>
  );
};

interface BadgeGroupProps {
  children: ReactNode;
  className?: string;
}

export const BadgeGroup = ({ children, className }: BadgeGroupProps) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ staggerChildren: 0.05 }}
      className={cn('flex flex-wrap gap-2', className)}
    >
      {children}
    </motion.div>
  );
};
