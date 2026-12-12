import { Badge } from './Badge';
import { Button } from './Button';
import { radius } from './tokens';

/** Designed non-dead-click state for third-party / unfinished integrations. */
export function IntegrationPlaceholder({
  name,
  description,
  onDismiss,
}: {
  name: string;
  description: string;
  onDismiss?: () => void;
}) {
  return (
    <div className={`border border-amber-200 bg-amber-50 p-4 dark:border-amber-900/50 dark:bg-amber-950/20 ${radius.lg}`}>
      <div className="flex items-center gap-2">
        <Badge tone="orange">Placeholder</Badge>
        <p className="text-xs font-bold text-slate-900 dark:text-white">{name}</p>
      </div>
      <p className="mt-2 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">{description}</p>
      {onDismiss && (
        <div className="mt-3">
          <Button size="sm" variant="outline" onClick={onDismiss}>
            Got it
          </Button>
        </div>
      )}
    </div>
  );
}
