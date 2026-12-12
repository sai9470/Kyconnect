import { ReactNode } from 'react';
import { Button } from './Button';
import { radius } from './tokens';

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  icon,
}: {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: ReactNode;
}) {
  return (
    <div className={`flex flex-col items-center justify-center gap-3 border border-dashed border-slate-200 bg-slate-50 px-6 py-12 text-center dark:border-[#1A2C4E] dark:bg-[#070B19] ${radius.lg}`}>
      {icon}
      <div>
        <p className="text-sm font-bold text-slate-900 dark:text-white">{title}</p>
        {description && <p className="mt-1 max-w-sm text-xs text-slate-500">{description}</p>}
      </div>
      {actionLabel && onAction && (
        <Button size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
