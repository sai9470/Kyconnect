import { ReactNode } from 'react';
import { X } from 'lucide-react';
import { Button } from './Button';
import { radius } from './tokens';

export function Modal({
  open,
  title,
  children,
  onClose,
  footer,
}: {
  open: boolean;
  title: string;
  children: ReactNode;
  onClose: () => void;
  footer?: ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/40 p-4" role="dialog" aria-modal>
      <div className={`w-full max-w-lg border border-slate-200 bg-white shadow-xl dark:border-[#1A2C4E] dark:bg-[#0A1630] ${radius.lg}`}>
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3 dark:border-[#1A2C4E]">
          <h3 className="text-sm font-black text-slate-900 dark:text-white">{title}</h3>
          <Button variant="ghost" size="sm" aria-label="Close" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>
        <div className="px-4 py-4 text-sm text-slate-700 dark:text-slate-200">{children}</div>
        {footer && <div className="border-t border-slate-100 px-4 py-3 dark:border-[#1A2C4E]">{footer}</div>}
      </div>
    </div>
  );
}
