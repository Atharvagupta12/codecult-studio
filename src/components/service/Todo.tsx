/**
 * A reminder for the owner. Only visible in development (`npm run dev`);
 * the live site never shows it.
 */
export function Todo({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  if (process.env.NODE_ENV === "production") return null;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-md border border-dashed border-ember/70 bg-ember/10 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ember ${className}`}>
      To fill · {children}
    </span>
  );
}
