import { ButtonHTMLAttributes, forwardRef } from 'react';
import { controlHeight, radius } from './tokens';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline';
type Size = 'sm' | 'md' | 'lg';

const variants: Record<Variant, string> = {
  primary: 'bg-[#2445A6] text-white hover:bg-[#1C388C] shadow-sm',
  secondary: 'bg-[#1DCBF2] text-slate-900 hover:bg-cyan-400',
  ghost: 'bg-transparent text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/5',
  danger: 'bg-red-600 text-white hover:bg-red-700',
  outline: 'border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-[#1A2C4E] dark:bg-[#0A1630] dark:text-white',
};

const sizes: Record<Size, string> = {
  sm: `${controlHeight.sm} px-3 text-[11px]`,
  md: `${controlHeight.md} px-4 text-xs`,
  lg: `${controlHeight.lg} px-5 text-sm`,
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'primary', size = 'md', loading, disabled, children, ...rest }, ref) => (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 font-bold ${radius.md} transition disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {loading && <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />}
      {children}
    </button>
  ),
);
Button.displayName = 'Button';
