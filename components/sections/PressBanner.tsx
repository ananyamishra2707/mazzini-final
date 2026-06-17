import { press } from "@/data";

export function PressBanner() {
  const items = [...press, ...press, ...press];
  return (
    <div className="relative py-4 overflow-hidden"
      style={{ background: "linear-gradient(to right, #0c0918, #110d20, #0c0918)", borderTop:"1px solid rgba(200,169,110,.08)", borderBottom:"1px solid rgba(200,169,110,.08)" }}>
      {/* Fade masks */}
      <div className="absolute inset-y-0 left-0 w-32 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to right, #0c0918, transparent)" }} />
      <div className="absolute inset-y-0 right-0 w-32 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to left, #0c0918, transparent)" }} />
      {/* Marquee row */}
      <div className="flex marquee whitespace-nowrap" style={{ width: "max-content" }}>
        {items.map((p, i) => (
          <span key={`${p.src}-${i}`} className="inline-flex items-center gap-6 mx-12">
            <span className="font-mono text-[0.46rem] uppercase tracking-[0.28em] text-gold/45">{p.src}</span>
            <span className="font-refined italic text-[0.95rem] text-ivory/28 font-light">&ldquo;{p.quote}&rdquo;</span>
            <span className="text-gold/22 text-[0.35rem]">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
