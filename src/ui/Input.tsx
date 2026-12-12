import { InputHTMLAttributes, forwardRef } from 'react';
import { controlHeight, radius } from './tokens';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', label, hint, error, id, ...rest }, ref) => {
    const inputId = id || rest.name;
    return (
      <label className="flex w-full flex-col gap-1.5 text-left">
        {label && <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">{label}</span>}
        <input
          ref={ref}
          id={inputId}
          className={`${controlHeight.md} w-full border px-3 text-xs ${radius.md} bg-white text-slate-900 outline-none ring-[#2445A6]/30 focus:ring-2 dark:border-[#1A2C4E] dark:bg-[#070B19] dark:text-white ${
            error ? 'border-red-400' : 'border-slate-200'
          } ${className}`}
          {...rest}
        />
        {error ? (
          <span className="text-[10px] text-red-600">{error}</span>
        ) : hint ? (
          <span className="text-[10px] text-slate-400">{hint}</span>
        ) : null}
      </label>
    );
  },
);
Input.displayName = 'Input';
