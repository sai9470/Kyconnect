/**
 * KyConnect design tokens — single source of truth for theme values.
 * CSS in index.css mirrors these; change here (and CSS vars) when rebranding.
 */
export type ThemeMode = 'light' | 'dark';

export const BRAND_TOKENS = {
  primary: '#2445A6',
  primaryHover: '#1C388C',
  cyan: '#1DCBF2',
  orange: '#F2790F',
  redOrange: '#F25116',
} as const;

export const SURFACE_TOKENS = {
  light: {
    canvas: '#F8FAFC',
    card: '#FFFFFF',
    border: '#E2E8F0',
    borderHover: '#CBD5E1',
    textPrimary: '#0F172A',
    textSecondary: '#475569',
    textMuted: '#94A3B8',
  },
  dark: {
    canvas: '#000000',
    navy: '#070B19',
    card: '#0A1630',
    border: '#1A2C4E',
    textPrimary: '#FFFFFF',
    textSecondary: '#CBD5E1',
    textMuted: '#64748B',
  },
} as const;

export const THEME_STORAGE_KEY = 'theme';
