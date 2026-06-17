"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { menu } from "@/data";
import { cn } from "@/lib/utils";

export function MenuSection() {
  const [active, setActive] = useState(menu[0].id);
  const cat = menu.find(c => c.id === active)!;

  return (
    <section id="menu" className="relative section overflow-hidden">
      <div className="absolute inset-0 pointer-events-none"
        style={{ background:"radial-gradient(ellipse 80% 60% at 50% 50%, rgba(200,169,110,0.05) 0%, transparent 72%)" }} />

      <div className="wrap">
        {/* Header */}
        <motion.div initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }} className="flex flex-col items-center gap-5 text-center mb-14">
          <div className="eyebrow">Il Menu</div>
          <h2 className="font-display font-normal text-ivory leading-[0.93]"
            style={{ fontSize:"clamp(2.6rem,5.5vw,4.5rem)" }}>
            Cocktail, pesce fresco <em className="text-gold-gradient italic">e tanto altro</em>
          </h2>
          <p className="font-sans text-[0.92rem] text-ivory/48 leading-[1.9] max-w-md">
            Tutto preparato con ingredienti selezionati e passione artigianale.
            Il pesce lavorato al momento davanti a voi.
          </p>
        </motion.div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {menu.map(c => (
            <button key={c.id} onClick={() => setActive(c.id)}
              className={cn(
                "inline-flex items-center gap-2 px-5 py-2.5 font-sans text-[0.58rem] uppercase tracking-[0.2em] transition-all duration-300",
                active === c.id
                  ? "bg-gold text-noir font-semibold"
                  : "glass text-ivory/45 hover:text-ivory/75 hover:border-gold/25"
              )}>
              <span>{c.icon}</span> {c.label}
            </button>
          ))}
        </div>

        {/* Items */}
        <AnimatePresence mode="wait">
          <motion.div key={active}
            initial={{ opacity:0, y:18 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-12 }}
            transition={{ duration:0.42, ease:[0.16,1,0.3,1] }}
            className="grid grid-cols-1 md:grid-cols-2 gap-0">
            {cat.items.map((item, i) => (
              <motion.div key={item.name}
                initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }}
                transition={{ delay:i*0.045, duration:0.5 }}
                className="group flex items-start justify-between gap-6 py-5 px-6 border-b border-ivory/6 hover:bg-ivory/[0.022] transition-colors">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2.5 mb-1.5 flex-wrap">
                    <h3 className="font-display text-[1.01rem] text-ivory/88 group-hover:text-ivory transition-colors">
                      {item.name}
                    </h3>
                    {item.tag && (
                      <span className={cn("tag", item.tag==="signature"||item.tag==="specialty" ? "tag-rose" : item.tag==="premium" ? "" : "")}>
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <p className="font-sans text-[0.8rem] text-ivory/36 leading-relaxed">{item.desc}</p>
                </div>
                <span className="font-display text-[1.02rem] text-gold flex-shrink-0 pt-0.5">{item.price}</span>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <p className="text-center font-display italic text-ivory/25 text-[0.88rem] mt-10">
          Menu stagionale · Per allergie e intolleranze, il personale è a vostra disposizione
        </p>
      </div>
    </section>
  );
}
