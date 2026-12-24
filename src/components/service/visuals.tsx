import { CheckIcon, WhatsAppIcon } from "../ui/icons";
import { ServiceIcon } from "../ui/service-icons";

/**
 * Small illustrated "product shots" for the services, built from HTML (no images):
 * the content calendar (social media), and mini visuals for the hub and home cards.
 */

const DAYS = ["M", "T", "W", "T", "F", "S", "S"];

/** 4 weeks: posts on Mon/Thu, reels on Tue/Fri = 8 + 8 a month */
function kindFor(day: number): "reel" | "post" | null {
  if (day === 1 || day === 4) return "reel";
  if (day === 0 || day === 3) return "post";
  return null;
}

export function CalendarMock({ size = "lg" }: { size?: "lg" | "sm" }) {
  const sm = size === "sm";
  return (
    <div className={`rounded-[22px] border border-cream/10 bg-ink-2/95 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl ${sm ? "p-3" : "p-4 sm:p-5"}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={`grid place-items-center rounded-lg bg-ember text-ink ${sm ? "size-6" : "size-8"}`}>
            <ServiceIcon name="calendar" className={sm ? "size-3.5" : "size-4"} />
          </span>
          <div className="leading-tight">
            <p className={`font-medium text-cream ${sm ? "text-[11px]" : "text-[14px]"}`}>Content calendar</p>
            {!sm && <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-cream/45">This month · planned</p>}
          </div>
        </div>
        <div className={`flex items-center gap-2.5 font-mono uppercase tracking-[0.12em] text-cream/55 ${sm ? "text-[7px]" : "text-[9px]"}`}>
          <span className="flex items-center gap-1">
            <span className="size-1.5 rounded-full bg-ember" /> Reel
          </span>
          <span className="flex items-center gap-1">
            <span className="size-1.5 rounded-full bg-cream" /> Post
          </span>
        </div>
      </div>

      <div className={`grid grid-cols-7 ${sm ? "mt-2.5 gap-1" : "mt-4 gap-1.5"}`}>
        {DAYS.map((d, i) => (
          <span key={i} className={`text-center font-mono text-cream/35 ${sm ? "text-[7px]" : "text-[9px]"}`}>
            {d}
          </span>
        ))}
        {Array.from({ length: 28 }).map((_, i) => {
          const k = kindFor(i % 7);
          return (
            <span
              key={i}
              className={`relative flex aspect-square flex-col justify-between rounded-md border ${sm ? "p-0.5" : "p-1"} ${
                k === "reel" ? "border-ember/40 bg-ember/15" : k === "post" ? "border-cream/15 bg-cream/[0.06]" : "border-cream/[0.05]"
              }`}
            >
              <span className={`font-mono leading-none text-cream/40 ${sm ? "text-[6px]" : "text-[8px]"}`}>{i + 1}</span>
              {k && (
                <span
                  className={`self-start rounded-[3px] font-mono font-semibold uppercase leading-none ${sm ? "px-0.5 py-px text-[5px]" : "px-1 py-0.5 text-[7px]"} ${
                    k === "reel" ? "bg-ember text-ink" : "bg-cream text-ink"
                  }`}
                >
                  {k}
                </span>
              )}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export function ShotList() {
  const shots = ["Latte pour, close-up", "Counter, wide shot", "Owner says hello", "New dessert, top view"];
  return (
    <div className="w-[230px] rounded-[18px] border border-cream/10 bg-ink/85 p-4 shadow-[0_30px_80px_-10px_rgba(0,0,0,0.85)] backdrop-blur-xl">
      <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-ember">Shot list · this week</p>
      <ul className="mt-3 flex flex-col gap-2">
        {shots.map((s, i) => (
          <li key={s} className="flex items-center gap-2 text-[12px] text-cream/80">
            <span className={`grid size-4 shrink-0 place-items-center rounded-full ${i < 2 ? "bg-wa text-ink" : "border border-cream/25"}`}>{i < 2 && <CheckIcon className="size-2.5" />}</span>
            <span className={i < 2 ? "text-cream/45 line-through decoration-cream/30" : ""}>{s}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 border-t border-line pt-2.5 text-[11px] text-cream/50">About 10 minutes on your phone</p>
    </div>
  );
}

/** Mini visuals for service cards (hub + home band) */
export function MiniVisual({ kind, tint = "#ff5a1f" }: { kind: "browser" | "reel" | "calendar" | "chat"; tint?: string }) {
  if (kind === "calendar") {
    return (
      <div className="absolute inset-0 grid place-items-center p-6">
        <div className="w-full max-w-[300px]">
          <CalendarMock size="sm" />
        </div>
      </div>
    );
  }
  if (kind === "reel") {
    return (
      <div className="absolute inset-0 flex items-center justify-center gap-3">
        {[-8, 0, 8].map((r, i) => (
          <div
            key={r}
            className={`relative aspect-[9/16] overflow-hidden rounded-[14px] border border-cream/10 shadow-2xl ${i === 1 ? "z-10 h-[78%]" : "h-[62%] opacity-70"}`}
            style={{
              transform: `rotate(${r}deg)`,
              background: `radial-gradient(120% 70% at 30% 15%, ${i === 1 ? tint : i === 0 ? "#8a5a2b" : "#3f4a3c"} 0%, transparent 70%), #0d0b0a`,
            }}
          >
            {i === 1 && (
              <>
                <span className="absolute inset-0 grid place-items-center">
                  <span className="grid size-10 place-items-center rounded-full bg-cream/90 text-ink">
                    <ServiceIcon name="reel" className="size-5" />
                  </span>
                </span>
                <span className="absolute inset-x-2.5 bottom-2.5 h-[3px] overflow-hidden rounded-full bg-cream/20">
                  <span className="block h-full w-2/5 bg-ember" />
                </span>
              </>
            )}
          </div>
        ))}
      </div>
    );
  }
  if (kind === "chat") {
    return (
      <div className="absolute inset-0 flex flex-col justify-center gap-2 px-8">
        <span className="self-end rounded-[12px] rounded-tr-[3px] bg-[#005C4B] px-3 py-2 text-[12px] text-[#E9EDEF]">Are you open today?</span>
        <span className="max-w-[80%] self-start rounded-[12px] rounded-tl-[3px] bg-[#202C33] px-3 py-2 text-[12px] text-[#E9EDEF]">
          <span className="mb-0.5 block text-[8px] font-semibold uppercase tracking-wide text-[#00A884]">Automatic greeting</span>
          Yes! Open 8 am – 11 pm. Here&apos;s our menu 👇
        </span>
        <span className="mt-1 flex items-center gap-1.5 self-start rounded-full bg-white px-3 py-1.5 text-[11px] font-medium text-[#202124]">
          <WhatsAppIcon className="size-3.5 text-wa" /> Found on Google Maps
        </span>
      </div>
    );
  }
  return (
    <div className="absolute inset-0 grid place-items-center p-6">
      <div className="w-full max-w-[320px] overflow-hidden rounded-[12px] border border-cream/10 bg-ink-3 shadow-2xl">
        <div className="flex items-center gap-1 border-b border-cream/[0.07] px-3 py-2">
          <span className="size-1.5 rounded-full bg-cream/20" />
          <span className="size-1.5 rounded-full bg-cream/20" />
          <span className="size-1.5 rounded-full bg-cream/20" />
          <span className="mx-auto rounded bg-cream/[0.06] px-2 py-0.5 font-mono text-[8px] text-cream/50">yourbusiness.in</span>
        </div>
        <div className="grid grid-cols-[1.2fr_1fr] gap-3 p-4">
          <div className="flex flex-col gap-1.5">
            <span className="h-1.5 w-10 rounded-full bg-ember/70" />
            <span className="font-serif text-[22px] italic leading-none text-cream">Slow coffee.</span>
            <span className="h-1 w-full rounded-full bg-cream/15" />
            <span className="h-1 w-4/5 rounded-full bg-cream/15" />
            <span className="mt-1 h-4 w-16 rounded-full bg-cream" />
          </div>
          <div className="rounded-md" style={{ background: "linear-gradient(160deg, #c98a4b, #3a2416)" }} />
        </div>
      </div>
    </div>
  );
}
