import type { Transition, Variants } from 'framer-motion'

/**
 * Editorial easing curve: smooth deceleration without bounce or overshoot.
 */
export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const

/**
 * Shared duration constants (in seconds) for consistent editorial pacing.
 */
export const EDITORIAL_DURATION = {
  fast: 0.3,
  base: 0.65,
  slow: 0.9,
  page: 0.8,
} as const

/**
 * Default viewport trigger configuration for scroll-revealed elements inside pages.
 */
export const EDITORIAL_VIEWPORT = {
  once: true,
  amount: 0.15,
} as const

export const editorialTransition: Transition = {
  duration: EDITORIAL_DURATION.base,
  ease: EDITORIAL_EASE,
}

export const fadeIn: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: editorialTransition,
  },
}

export const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: editorialTransition,
  },
}

export const cinematicTextReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 22,
    clipPath: 'inset(0 0 100% 0)',
  },
  visible: {
    opacity: 1,
    y: 0,
    clipPath: 'inset(0 0 0% 0)',
    transition: {
      duration: EDITORIAL_DURATION.slow,
      ease: EDITORIAL_EASE,
    },
  },
}

export const softReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 12,
    scale: 0.985,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: EDITORIAL_DURATION.slow,
      ease: EDITORIAL_EASE,
    },
  },
}

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
}

export const staggerItem: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: editorialTransition,
  },
}

export const smoothHover = {
  rest: {
    scale: 1,
    transition: {
      duration: EDITORIAL_DURATION.fast,
      ease: EDITORIAL_EASE,
    },
  },
  hover: {
    scale: 1.015,
    transition: {
      duration: EDITORIAL_DURATION.fast,
      ease: EDITORIAL_EASE,
    },
  },
} as const satisfies Variants

/**
 * Directional cinematic page slide variants.
 * direction > 0 (Next): current exits left, next enters from right.
 * direction < 0 (Previous): current exits right, previous enters from left.
 */
export const pageSlideVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    scale: 0.96,
    opacity: 0,
  }),
  center: {
    x: '0%',
    scale: 1,
    opacity: 1,
    transition: {
      duration: EDITORIAL_DURATION.page,
      ease: EDITORIAL_EASE,
    },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? '-100%' : '100%',
    scale: 0.96,
    opacity: 0,
    transition: {
      duration: EDITORIAL_DURATION.page,
      ease: EDITORIAL_EASE,
    },
  }),
}

export const pageFadeReducedVariants: Variants = {
  enter: { opacity: 0 },
  center: {
    opacity: 1,
    transition: { duration: 0.25 },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.25 },
  },
}
