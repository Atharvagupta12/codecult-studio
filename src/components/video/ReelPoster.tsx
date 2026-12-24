/**
 * Placeholder "reel" shown until a real video is added: a 9:16 frame in the item's colour
 * with its title, so the layout is final and nothing shifts when the video arrives.
 */
export function ReelPoster({ title, type, tint, label = "Preview soon", compact = false }: { title: string; type?: string; tint: string; label?: string; compact?: boolean }) {
  return (
    <div
      aria-hidden
      className="absolute inset-0 overflow-hidden"
      style={{ background: `radial-gradient(120% 70% at 25% 15%, ${tint} 0%, transparent 65%), radial-gradient(90% 60% at 90% 100%, ${tint}88 0%, transparent 70%), #0d0b0a` }}
    >
      <div className="bg-rules absolute inset-0 opacity-60" />
      <div className={`absolute inset-x-0 top-0 flex items-center justify-between ${compact ? "p-3" : "p-4"} font-mono text-[9px] uppercase tracking-[0.18em] text-cream/60`}>
        <span>{type ?? "Reel"}</span>
        <span>9:16</span>
      </div>
      <div className={`absolute inset-x-0 bottom-0 ${compact ? "p-3" : "p-4"}`}>
        <p className={`font-serif italic leading-[0.95] text-cream ${compact ? "text-[26px]" : "text-[clamp(28px,7vw,40px)]"}`}>{title}</p>
        <div className="mt-3 h-[3px] overflow-hidden rounded-full bg-cream/15">
          <div className="h-full w-1/3 rounded-full bg-cream/70" />
        </div>
        <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.18em] text-cream/45">{label}</p>
      </div>
    </div>
  );
}
