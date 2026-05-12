export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-baseline gap-1.5 font-display uppercase leading-none ${className}`}
      aria-label="DUI Sports"
    >
      <span className="text-[var(--color-accent)] tracking-tight">DUI</span>
      <span className="text-[var(--color-border)]">/</span>
      <span className="text-[var(--color-text)] tracking-[0.18em]">SPORTS</span>
    </span>
  );
}
