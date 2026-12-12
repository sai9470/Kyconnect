/** Shared spacing / sizing tokens — keep Storybook + app in sync (Refactoring UI scale). */
export const space = {
  1: '0.25rem',
  2: '0.5rem',
  3: '0.75rem',
  4: '1rem',
  5: '1.25rem',
  6: '1.5rem',
  8: '2rem',
} as const;

export const controlHeight = {
  sm: 'h-8',
  md: 'h-10',
  lg: 'h-11',
} as const;

export const radius = {
  sm: 'rounded-lg',
  md: 'rounded-xl',
  lg: 'rounded-2xl',
  full: 'rounded-full',
} as const;
