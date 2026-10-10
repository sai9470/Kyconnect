import React from 'react';
import { ShieldCheck, UserCheck, Award, Sparkles, Globe } from 'lucide-react';

interface VisaBadgeProps {
  status: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const VisaBadge: React.FC<VisaBadgeProps> = ({ status, size = 'md', className = '' }) => {
  const getStyleAndIcon = () => {
    switch (status) {
      case 'US Citizen':
        return {
          bg: 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/60',
          icon: <ShieldCheck className="h-3 w-3 shrink-0" />,
          label: 'US Citizen'
        };
      case 'Green Card':
        return {
          bg: 'bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-800/60',
          icon: <UserCheck className="h-3 w-3 shrink-0" />,
          label: 'Green Card'
        };
      case 'H1B':
        return {
          bg: 'bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800/60',
          icon: <Award className="h-3 w-3 shrink-0" />,
          label: 'H1B Visa'
        };
      case 'OPT':
      case 'STEM OPT':
        return {
          bg: 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800/60',
          icon: <Sparkles className="h-3 w-3 shrink-0" />,
          label: status
        };
      case 'H4 EAD':
      case 'L2':
      default:
        return {
          bg: 'bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800/60',
          icon: <Globe className="h-3 w-3 shrink-0" />,
          label: status || 'Verified Visa'
        };
    }
  };

  const config = getStyleAndIcon();
  const sizeClasses = size === 'sm' ? 'text-[9.5px] px-2 py-0.5' : size === 'lg' ? 'text-xs px-3 py-1' : 'text-[10.5px] px-2.5 py-1';

  return (
    <span className={`inline-flex items-center gap-1 font-semibold rounded-full border ${config.bg} ${sizeClasses} ${className}`}>
      {config.icon}
      <span>{config.label}</span>
    </span>
  );
};

export default VisaBadge;
