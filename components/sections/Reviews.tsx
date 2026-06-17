"use client";
import { motion } from "framer-motion";
import { reviews, site } from "@/data";

const platforms = [
  { name:"Google",      score:"4.2", count:"1.030+", color:"#4285F4", letter:"G", url: site.ratings.google.url },
  { name:"Sluurpy",     score:"79%", count:"3.140+", color:"#c8a96e", letter:"S", url: site.ratings.sluurpy.url },
  { name:"Tripadvisor", score:"4.0", count:"47",     color:"#34e0a1", letter:"T", url: site.ratings.tripadvisor.url },
  { name:"Facebook",    score:"4.0", count:"173",    color:"#1877F2", letter:"f", url: site.ratings.facebook.url },
];

const src: Record<string, string> = { google:"Google", tripadvisor:"Tripadvisor", facebook:"Facebook", sluurpy:"Sluurpy" };

export function Reviews() {
  return (
    <section id="reviews" className="relative section overflow-hidden"
      style={{ background:"linear-gradient(180deg, var(--noir-2) 0%, var(--noir) 100%)" }}>
      <div className="absolute inset-x-0 top-0 line-gold" />

      <div className="wrap">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-14">
          <motion.div initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true }} className="flex flex-col gap-5">
            <div className="eyebrow justify-start">Voci Autentiche · Verificate</div>
            <h2 className="font-display font-normal text-ivory leading-[0.91]"
              style={{ fontSize:"clamp(2.4rem,5vw,4rem)" }}>
              Cosa dicono<br /><em className="text-gold-gradient">i nostri ospiti</em>
            </h2>
            <p className="font-sans text-[0.88rem] text-ivory/40 max-w-sm leading-[1.9]">
              Oltre 3.000 recensioni su quattro piattaforme. Parole vere, esperienze reali.
            </p>
          </motion.div>

          {/* Platform badges */}
          <motion.div initial={{ opacity:0, x:20 }} whileInView={{ opacity:1, x:0 }}
            viewport={{ once:true }} className="grid grid-cols-2 gap-3 flex-shrink-0">
            {platforms.map(p => (
              <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer"
                className="glass-gold px-5 py-4 flex flex-col items-center gap-1.5 min-w-[108px] hover:border-gold/25 transition-colors duration-300 group">
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold"
                  style={{ background: p.color }}>{p.letter}</div>
                <p className="font-display text-[1.55rem] text-gold leading-none">{p.score}</p>
                <p className="font-mono text-[0.42rem] uppercase tracking-[0.12em] text-ivory/25">{p.count}</p>
                <p className="font-mono text-[0.44rem] text-ivory/35">{p.name}</p>
              </a>
            ))}
          </motion.div>
        </div>

        {/* Reviews — CSS masonry columns */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 [column-gap:1rem]">
          {reviews.map((r, i) => (
            <motion.div key={r.id}
              initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }} transition={{ duration:0.75, delay:Math.min(i,5)*0.06 }}
              className="break-inside-avoid mb-4 glass flex flex-col gap-4 p-6 hover:border-gold/15 transition-colors duration-400">
              {/* Stars */}
              <div className="stars">{"★".repeat(r.stars)}</div>
              {/* Quote */}
              <p className="font-refined italic text-[1.02rem] text-ivory/74 leading-[1.68] font-light">
                &ldquo;{r.text}&rdquo;
              </p>
              {/* Author */}
              <div className="flex items-center justify-between pt-3 border-t border-ivory/6">
                <div>
                  <p className="font-sans text-[0.76rem] font-medium text-ivory/72">{r.author}</p>
                  <p className="font-mono text-[0.46rem] uppercase tracking-[0.14em] text-ivory/25 mt-0.5">{r.date}</p>
                </div>
                <span className="font-mono text-[0.44rem] uppercase tracking-[0.1em] text-ivory/18">
                  {src[r.src] || r.src}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Social proof */}
        <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }} className="mt-12 glass-gold p-8 md:p-10">
          <div className="flex flex-wrap justify-center gap-8 md:gap-14">
            {[
              { v: site.social.facebookLikes,     l:"Likes Facebook" },
              { v: site.social.facebookCheckins,  l:"Check-in Facebook" },
              { v: site.social.instagramFollowers, l:"Follower Instagram" },
              { v:"3.140+",                        l:"Voti Sluurpy" },
            ].map(s => (
              <div key={s.l} className="flex flex-col items-center gap-1 text-center">
                <p className="font-display text-[1.9rem] md:text-[2.2rem] text-gold leading-none">{s.v}</p>
                <p className="font-mono text-[0.46rem] uppercase tracking-[0.15em] text-ivory/28">{s.l}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
