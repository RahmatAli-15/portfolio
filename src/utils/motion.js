export const viewportOnce = { once: true, amount: 0.2 };

export const fadeUp = {
  hidden: { opacity: 0, y: 48 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

export const staggerFast = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const cardHover = {
  rest: {
    scale: 1,
    y: 0,
    boxShadow: '0 18px 40px rgba(0, 0, 0, 0.25)',
  },
  hover: {
    scale: 1.02,
    y: -8,
    boxShadow: '0 0 30px rgba(59, 130, 246, 0.18), 0 18px 40px rgba(0, 0, 0, 0.28)',
    transition: { duration: 0.28, ease: 'easeOut' },
  },
};
