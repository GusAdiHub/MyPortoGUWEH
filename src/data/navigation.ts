export const portfolioPaths = {
  hero: '/',
  projects: '/projects/',
  about: '/about/',
  stack: '/skills/',
  github: '/github/',
  contact: '/contact/',
} as const;

export type PortfolioSection = keyof typeof portfolioPaths;
