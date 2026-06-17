"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { events, site } from "@/data";
import { wa, cn } from "@/lib/utils";

const WaIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

export function Events() {
  const [active, setActive] = useState(events[0].id);
  const activeEvent = events.find(e => e.id === active) ?? events[0];
  const waPrivate = wa(site.contact.whatsapp, "Ciao Mazzini Glamour! 🎉 Vorrei organizzare un evento privato. Potete contattarmi per un preventivo?");

  return (
    <section id="events" className="relative section overflow-hidden"
      style={{ background: "linear-gradient(180deg, var(--noir-2) 0%, var(--noir) 100%)" }}>
      <div className="absolute inset-x-0 top-0 line-gold" />

      {/* Background atmospheric glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(192,64,111,0.08) 0%, transparent 68%)" }} />

      <div className="wrap">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 1, ease: [0.16,1,0.3,1] }}
          className="flex flex-col items-center gap-5 text-center mb-14"
        >
          <div className="eyebrow">Serate & Vita Notturna</div>
          <h2 className="font-display font-normal text-ivory leading-[0.91]"
            style={{ fontSize: "clamp(2.6rem,5.5vw,4.5rem)" }}>
            Ogni sera <em className="text-rose-gradient italic">un&apos;opera</em>
          </h2>
          <p className="font-sans text-[0.92rem] text-ivory/45 leading-[1.9] max-w-md font-light">
            Dal DJ set del venerdì all&apos;aperitivo sushi — il Mazzini Glamour è uno stile di vita,
            non solo un bar.
          </p>
        </motion.div>

        {/* ── HERO EVENT DISPLAY ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-0 mb-0">

          {/* Left — Event list selector */}
          <div className="flex flex-col">
            {events.map((ev, i) => (
              <motion.button
                key={ev.id}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.7, ease: [0.16,1,0.3,1] }}
                onClick={() => setActive(ev.id)}
                className={cn(
                  "group text-left px-8 py-6 border-b border-ivory/6 transition-all duration-500 relative",
                  active === ev.id
                    ? "bg-ivory/[0.04] border-l-2 border-l-gold"
                    : "border-l-2 border-l-transparent hover:bg-ivory/[0.025] hover:border-l-gold/30"
                )}
              >
                {/* Active indicator */}
                {active === ev.id && (
                  <motion.div
                    layoutId="activeBar"
                    className="absolute left-0 top-0 bottom-0 w-0.5 bg-gold"
                  />
                )}

                <div className="flex items-center justify-between">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-3">
                      <span className={cn(
                        "font-mono text-[0.42rem] uppercase tracking-[0.22em] transition-colors",
                        active === ev.id ? "text-gold/75" : "text-ivory/25"
                      )}>
                        {ev.day}
                      </span>
                      <span className={cn(
                        "font-mono text-[0.42rem] uppercase tracking-[0.1em] transition-colors",
                        active === ev.id ? "text-ivory/35" : "text-ivory/15"
                      )}>
                        {ev.time}
                      </span>
                    </div>
                    <h3 className={cn(
                      "font-display text-[1.15rem] font-normal transition-colors duration-300",
                      active === ev.id ? "text-ivory" : "text-ivory/48 group-hover:text-ivory/70"
                    )}>
                      {ev.title}
                    </h3>
                  </div>
                  <svg
                    width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
                    className={cn("flex-shrink-0 transition-all duration-300", active === ev.id ? "text-gold opacity-100 translate-x-0" : "text-ivory/20 opacity-0 -translate-x-2")}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                  </svg>
                </div>
              </motion.button>
            ))}

            {/* Private events CTA */}
            <div className="px-8 py-7 border-t border-ivory/6 mt-auto">
              <p className="font-mono text-[0.48rem] uppercase tracking-[0.2em] text-ivory/28 mb-3">
                Organizza un evento privato
              </p>
              <a href={waPrivate} target="_blank" rel="noopener noreferrer"
                className="btn btn-wa text-[0.56rem] px-5 py-2.5">
                <WaIcon /> Richiedi Preventivo
              </a>
            </div>
          </div>

          {/* Right — Event detail + video */}
          <div className="relative overflow-hidden" style={{ minHeight: "520px" }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeEvent.id}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.16,1,0.3,1] }}
                className="absolute inset-0"
              >
                {/* Video background */}
                <video
                  key={activeEvent.video}
                  autoPlay muted loop playsInline
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ filter: "sepia(0.06) contrast(1.1) brightness(0.48)" }}
                >
                  <source src={activeEvent.video} type="video/mp4" />
                </video>

                {/* Overlays */}
                <div className="absolute inset-0"
                  style={{ background: "linear-gradient(to right, rgba(6,5,10,0.85) 0%, rgba(6,5,10,0.4) 55%, transparent 100%)" }} />
                <div className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(6,5,10,0.9) 0%, transparent 55%)" }} />

                {/* Content overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-10">
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25, duration: 0.65 }}
                    className="flex flex-col gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <span className="tag">{activeEvent.tag === "weekly" ? "ogni settimana" : activeEvent.tag}</span>
                      <span className="font-mono text-[0.44rem] uppercase tracking-[0.2em] text-gold/55">
                        {activeEvent.day} · {activeEvent.time}
                      </span>
                    </div>
                    <h3 className="font-display text-[1.8rem] md:text-[2.2rem] font-normal text-ivory leading-tight">
                      {activeEvent.title}
                    </h3>
                    <p className="font-sans text-[0.88rem] text-ivory/55 leading-[1.85] max-w-[380px] font-light">
                      {activeEvent.desc}
                    </p>
                    <div className="flex flex-wrap gap-3 mt-2">
                      <a href="#reserve" className="btn btn-primary text-[0.58rem] px-5 py-2.5">
                        Prenota per questa serata
                      </a>
                      {activeEvent.id === "private" && (
                        <a href={waPrivate} target="_blank" rel="noopener noreferrer"
                          className="btn btn-wa text-[0.58rem] px-5 py-2.5">
                          <WaIcon /> Preventivo
                        </a>
                      )}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 border-t border-ivory/6"
        >
          {[
            { v:"5", l:"Serate settimanali" },
            { v:"DJ Set", l:"Ven & Sab" },
            { v:"Sushi Night", l:"Ogni Giovedì" },
            { v:"365", l:"Giorni all'anno (quasi)" },
          ].map((s, i) => (
            <div key={i} className={cn(
              "flex flex-col gap-1 px-6 py-7 border-r border-ivory/6",
              i === 3 && "border-r-0"
            )}>
              <p className="font-display text-[1.65rem] text-gold leading-none">{s.v}</p>
              <p className="font-mono text-[0.46rem] uppercase tracking-[0.14em] text-ivory/28">{s.l}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
