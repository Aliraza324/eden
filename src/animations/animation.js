// Centralized reusable animations for the application.
// Import these variants and motion props into components instead of inline configs.

export const defaultTransition = {
  duration: 0.45,
  ease: [0.22, 1, 0.36, 1],
};

export const fastTransition = {
  duration: 0.2,
  ease: [0.22, 1, 0.36, 1],
};

export const springTransition = {
  type: 'spring',
  stiffness: 360,
  damping: 26,
};

export const defaultViewport = {
  once: true,
  amount: 0.2,
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: defaultTransition,
  },
  exit: {
    opacity: 0,
    transition: fastTransition,
  },
};

export const fadeOut = {
  visible: { opacity: 1 },
  hidden: {
    opacity: 0,
    transition: fastTransition,
  },
};

export const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: defaultTransition,
  },
  exit: {
    opacity: 0,
    y: 16,
    transition: fastTransition,
  },
};

export const fadeInDown = {
  hidden: { opacity: 0, y: -24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: defaultTransition,
  },
  exit: {
    opacity: 0,
    y: -16,
    transition: fastTransition,
  },
};

export const slideInLeft = {
  hidden: { opacity: 0, x: -32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: defaultTransition,
  },
  exit: {
    opacity: 0,
    x: -24,
    transition: fastTransition,
  },
};

export const slideInRight = {
  hidden: { opacity: 0, x: 32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: defaultTransition,
  },
  exit: {
    opacity: 0,
    x: 24,
    transition: fastTransition,
  },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: defaultTransition,
  },
  exit: {
    opacity: 0,
    scale: 0.94,
    transition: fastTransition,
  },
};

export const buttonClick = {
  whileHover: { scale: 1.03 },
  whileTap: { scale: 0.96 },
  transition: springTransition,
};

export const subtleButtonClick = {
  whileHover: { scale: 1.015 },
  whileTap: { scale: 0.98 },
  transition: fastTransition,
};

export const hoverLift = {
  whileHover: { y: -4, transition: fastTransition },
  whileTap: { y: 0, transition: fastTransition },
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

export const staggerItem = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: defaultTransition,
  },
};

export const modalOverlay = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: fastTransition },
  exit: { opacity: 0, transition: fastTransition },
};

export const modalContent = {
  hidden: { opacity: 0, scale: 0.95, y: 12 },
  visible: { opacity: 1, scale: 1, y: 0, transition: defaultTransition },
  exit: { opacity: 0, scale: 0.95, y: 12, transition: fastTransition },
};

export const navbarReveal = {
  hidden: { opacity: 0, y: -18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export const mobileMenuPanel = {
  hidden: { opacity: 0, y: -10, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: fastTransition,
  },
  exit: {
    opacity: 0,
    y: -10,
    scale: 0.98,
    transition: fastTransition,
  },
};

export const heroStagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.12,
    },
  },
};

export const heroItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export const carouselTrackTransition = {
  type: 'spring',
  stiffness: 260,
  damping: 30,
};

export const preloaderTextContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.035,
      delayChildren: 0.08,
    },
  },
};

export const preloaderLetter = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

export const preloaderMoveTransition = {
  duration: 0.78,
  ease: [0.22, 1, 0.36, 1],
};

export const preloaderBackdropTransition = {
  duration: 0.65,
  delay: 0.12,
  ease: [0.22, 1, 0.36, 1],
};
