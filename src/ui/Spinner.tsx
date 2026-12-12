export function Spinner({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <span
      className={`inline-block animate-spin rounded-full border-2 border-[#2445A6] border-t-transparent ${className}`}
      role="status"
      aria-label="Loading"
    />
  );
}
