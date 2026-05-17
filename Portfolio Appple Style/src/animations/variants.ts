import { ANIMATION_DURATION, ANIMATION_DELAY, EASING } from '@/constants/ui';

// Fade animations
export const fadeInVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: ANIMATION_DURATION.md,
      ease: EASING.easeOut,
    },
  },
};

export const fadeOutVariant = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 0,
    transition: {
      duration: ANIMATION_DURATION.md,
      ease: EASING.easeIn,
    },
  },
};

// Slide animations
export const slideUpVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: ANIMATION_DURATION.md,
      ease: EASING.easeOut,
    },
  },
};

export const slideDownVariant = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: ANIMATION_DURATION.md,
      ease: EASING.easeOut,
    },
  },
};

export const slideLeftVariant = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: ANIMATION_DURATION.md,
      ease: EASING.easeOut,
    },
  },
};

export const slideRightVariant = {
  hidden: { opacity: 0, x: 20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: ANIMATION_DURATION.md,
      ease: EASING.easeOut,
    },
  },
};

// Scale animations
export const scaleInVariant = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: ANIMATION_DURATION.md,
      ease: EASING.easeOut,
    },
  },
};

export const scaleOutVariant = {
  hidden: { opacity: 1, scale: 1 },
  visible: {
    opacity: 0,
    scale: 0.95,
    transition: {
      duration: ANIMATION_DURATION.md,
      ease: EASING.easeIn,
    },
  },
};

// Stagger container for animating children sequentially
export const containerVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: ANIMATION_DELAY.sm,
      delayChildren: 0.1,
    },
  },
};

// Hover effects
export const hoverScaleVariant = {
  rest: { scale: 1 },
  hover: {
    scale: 1.02,
    transition: {
      duration: ANIMATION_DURATION.xs,
      ease: EASING.easeOut,
    },
  },
};

export const hoverElevationVariant = {
  rest: { y: 0, boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)' },
  hover: {
    y: -4,
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.15)',
    transition: {
      duration: ANIMATION_DURATION.xs,
      ease: EASING.easeOut,
    },
  },
};

// Tab animations
export const tabVariant = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: ANIMATION_DURATION.md,
      ease: EASING.easeOut,
    },
  },
  exit: {
    opacity: 0,
    y: 10,
    transition: {
      duration: ANIMATION_DURATION.xs,
      ease: EASING.easeIn,
    },
  },
};

// Page transitions
export const pageVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: ANIMATION_DURATION.md,
      ease: EASING.easeOut,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: ANIMATION_DURATION.xs,
      ease: EASING.easeIn,
    },
  },
};

// Hero section animations
export const heroTitleVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: ANIMATION_DURATION.lg,
      ease: EASING.easeOut,
      delay: ANIMATION_DELAY.md,
    },
  },
};

export const heroSubtitleVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: ANIMATION_DURATION.lg,
      ease: EASING.easeOut,
      delay: ANIMATION_DELAY.lg,
    },
  },
};

export const heroCTAVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: ANIMATION_DURATION.lg,
      ease: EASING.easeOut,
      delay: 0.6,
    },
  },
};

// List item stagger animation
export const listItemVariant = {
  hidden: { opacity: 0, x: -10 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: ANIMATION_DURATION.md,
      ease: EASING.easeOut,
    },
  },
};

export const listContainerVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: ANIMATION_DELAY.xs,
      delayChildren: ANIMATION_DELAY.md,
    },
  },
};

// Image animations
export const imageVariant = {
  hidden: { opacity: 0, scale: 0.98 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: ANIMATION_DURATION.lg,
      ease: EASING.easeOut,
    },
  },
};

// Button animations
export const buttonVariant = {
  rest: { scale: 1 },
  tap: { scale: 0.98 },
  hover: {
    scale: 1.02,
    transition: {
      duration: ANIMATION_DURATION.xs,
      ease: EASING.easeOut,
    },
  },
};

export const iconVariant = {
  rest: { rotate: 0, scale: 1 },
  hover: {
    rotate: 5,
    scale: 1.1,
    transition: {
      duration: ANIMATION_DURATION.xs,
      ease: EASING.easeOut,
    },
  },
};
