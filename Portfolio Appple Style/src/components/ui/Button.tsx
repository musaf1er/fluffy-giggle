'use client';

import Link from 'next/link';
import { ReactNode } from 'react';
import { motion, MotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';
import { buttonVariant } from '@/animations/variants';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
  asChild?: boolean;
  isLoading?: boolean;
}

export const Button = ({
  variant = 'primary',
  size = 'md',
  children,
  className,
  asChild,
  isLoading,
  ...props
}: ButtonProps) => {
  const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-2xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sage-600 disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary: 'bg-sage-600 text-white hover:bg-sage-700 dark:bg-sage-500 dark:hover:bg-sage-600 shadow-soft hover:shadow-soft-lg focus:ring-sage-600',
    secondary: 'bg-neutral-100 text-neutral-900 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-50 dark:hover:bg-neutral-700 shadow-soft hover:shadow-soft-lg focus:ring-neutral-600',
    ghost: 'text-neutral-900 hover:bg-neutral-100 dark:text-neutral-50 dark:hover:bg-neutral-800 focus:ring-neutral-600',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const buttonClass = cn(
    baseStyles,
    variants[variant],
    sizes[size],
    className
  );

  if (asChild) {
    return (
      <motion.a
        variants={buttonVariant}
        initial="rest"
        whileHover="hover"
        whileTap="tap"
        className={buttonClass}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      variants={buttonVariant}
      initial="rest"
      whileHover="hover"
      whileTap="tap"
      className={buttonClass}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? (
        <span className="flex items-center gap-2">
          <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          {children}
        </span>
      ) : (
        children
      )}
    </motion.button>
  );
};

interface LinkButtonProps {
  href: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
  className?: string;
  external?: boolean;
}

export const LinkButton = ({
  href,
  variant = 'primary',
  size = 'md',
  children,
  className,
  external,
}: LinkButtonProps) => {
  const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-2xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sage-600';

  const variants = {
    primary: 'bg-sage-600 text-white hover:bg-sage-700 dark:bg-sage-500 dark:hover:bg-sage-600 shadow-soft hover:shadow-soft-lg focus:ring-sage-600',
    secondary: 'bg-neutral-100 text-neutral-900 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-50 dark:hover:bg-neutral-700 shadow-soft hover:shadow-soft-lg focus:ring-neutral-600',
    ghost: 'text-neutral-900 hover:bg-neutral-100 dark:text-neutral-50 dark:hover:bg-neutral-800 focus:ring-neutral-600',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const buttonClass = cn(
    baseStyles,
    variants[variant],
    sizes[size],
    className
  );

  if (external) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        variants={buttonVariant}
        initial="rest"
        whileHover="hover"
        whileTap="tap"
        className={buttonClass}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <Link href={href}>
      <motion.div
        variants={buttonVariant}
        initial="rest"
        whileHover="hover"
        whileTap="tap"
        className={buttonClass}
      >
        {children}
      </motion.div>
    </Link>
  );
};
