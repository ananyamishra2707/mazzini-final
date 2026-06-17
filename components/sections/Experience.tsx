"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { pillars } from "@/data";

const imgs: Record<string, string> = {
  cocktail: "/images/gallery/cocktails-tray.jpg",
  pesce:    "/images/gallery/charcuterie-board.jpg",
  giardino: "/images/gallery/garden-palms.jpg",
  design:   "/images/gallery/bar-red-wall.jpg",
  djset:    "/images/gallery/event-buffet-night.jpg",
  eventi:   "/images/gallery/macarons-candles.jpg",
};

export function Experience() {
  return (
    <section id="experience" className="relative section overflow-hidden"
      style={{ background: "linear-gradient(180deg, var(--noir) 0%, var(--noir-2) 50%, var(--noir) 100%)" }}>
      {/* Top/bottom lines */}
      <div className="absolute inset-x-0 top-0 line-gold" />
      <div className="absolute inset-x-0 bottom-0 line-gold" />
      {/* Gold glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(200,169,110,.05) 0%, transparent 72%)" }} />

      <div className="wrap">
        <motion.div initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }} transition={{ duration:1, ease:[0.16,1,0.3,1] }}
          className="text-center mb-16 max-w-2xl mx-auto">
          <div className="eyebrow mb-6">L&apos;Esperienza Glamour</div>
          <h2 className="font-display text-ivory leading-[0.9] mb-5"
            style={{ fontSize:"clamp(2.6rem,5.5vw,4.4rem)", fontWeight:400 }}>
            Ogni dettaglio <em className="text-gold-gradient">racconta</em><br />una storia
          </h2>
          <p className="font-sans text-[0.9rem] text-ivory/42 leading-[1.9] max-w-xl mx-auto">
            Dal banco dei cocktail al giardino con le palme — sei dimensioni di un&apos;esperienza unica.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {pillars.map((p, i) => (
            <motion.div key={p.id}
              initial={{ opacity:0, y:40 }} whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }}
              transition={{ duration:0.9, delay:i*0.08, ease:[0.16,1,0.3,1] }}
              className="group relative overflow-hidden cursor-default"
              style={{ background:"linear-gradient(145deg, rgba(17,13,32,.7), rgba(12,9,24,.65))", border:"1px solid rgba(244,240,232,.06)" }}>

              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <Image src={imgs[p.id] || "/images/hero.jpg"} alt={p.title} fill
                  className="object-cover transition-transform duration-700 ease-silk group-hover:scale-[1.07] img-luxury"
                  sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw" />
                <div className="absolute inset-0 overlay-bottom" />
                {/* Number */}
                <div className="absolute top-4 right-4 font-mono text-[0.42rem] text-gold/35 tracking-[0.22em]">
                  0{i + 1}
                </div>
                {/* Icon */}
                <span className="absolute bottom-4 left-4 text-[1.4rem] drop-shadow-lg">{p.icon}</span>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-display text-[1.08rem] text-ivory/88 mb-2 group-hover:text-gold transition-colors duration-400">
                  {p.title}
                </h3>
                <div className="h-px w-7 bg-gold/25 mb-3 transition-all duration-500 group-hover:w-14 group-hover:bg-gold/45" />
                <p className="font-sans text-[0.82rem] text-ivory/42 leading-[1.85]">{p.body}</p>
              </div>

              {/* Hover border-glow */}
              <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ border:"1px solid rgba(200,169,110,.16)", boxShadow:"inset 0 0 30px rgba(200,169,110,.04)" }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
