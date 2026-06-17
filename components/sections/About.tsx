"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { site } from "@/data";

const stats = [
  { value:"2014",    label:"Anno di fondazione" },
  { value:"1.030+",  label:"Recensioni Google" },
  { value:"3.986",   label:"Check-in Facebook" },
  { value:"2 sedi",  label:"Caserta & Capodrise" },
];

export function About() {
  return (
    <section id="about" className="relative section overflow-hidden">
      {/* Atmospheric glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background:"radial-gradient(ellipse 60% 55% at 80% 50%, rgba(196,66,122,0.08) 0%, transparent 70%)" }} />

      <div className="wrap">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-16 lg:gap-24 items-center">

          {/* ── IMAGE STACK ── */}
          <motion.div initial={{ opacity:0, x:-32 }} whileInView={{ opacity:1, x:0 }}
            viewport={{ once:true }} transition={{ duration:1.2, ease:[0.16,1,0.3,1] }}
            className="relative order-2 lg:order-1">

            {/* Main image */}
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image src="/images/gallery/entrance-chandelier.jpg"
                alt="L'ingresso del Mazzini Glamour Lounge Bar di Caserta — lampadario di cristallo e pavimento in legno"
                fill className="object-cover object-center"
                style={{ filter:"sepia(0.04) contrast(1.1) brightness(0.82)" }}
                sizes="(max-width:1024px) 100vw, 52vw" />
              {/* Gradient overlay */}
              <div className="absolute inset-0"
                style={{ background:"linear-gradient(to top, rgba(7,6,10,0.75) 0%, rgba(7,6,10,0.1) 50%, transparent 100%)" }} />
              {/* Bottom caption */}
              <div className="absolute bottom-6 left-6 right-6">
                <p className="font-mono text-[0.46rem] uppercase tracking-[0.28em] text-gold/65">
                  Via Giuseppe Mazzini, 36 · Caserta
                </p>
              </div>
            </div>

            {/* Floating quote card */}
            <motion.div initial={{ opacity:0, y:20, scale:0.95 }} whileInView={{ opacity:1, y:0, scale:1 }}
              viewport={{ once:true }} transition={{ delay:0.55, duration:0.9 }}
              className="absolute -bottom-6 left-2 md:-bottom-8 md:-left-8 glass-gold p-5 md:p-6 max-w-[220px] md:max-w-[260px]">
              <p className="font-mono text-[0.44rem] uppercase tracking-[0.22em] text-gold/60 mb-2">Pino &amp; Mariella</p>
              <p className="font-display italic text-[0.9rem] md:text-[1rem] text-ivory/80 leading-[1.6]">
                &ldquo;Glamour di nome e di fatto — ogni sera cerchiamo di superarci.&rdquo;
              </p>
            </motion.div>

            {/* Garden thumbnail — desktop only */}
            <motion.div initial={{ opacity:0, scale:0.8 }} whileInView={{ opacity:1, scale:1 }}
              viewport={{ once:true }} transition={{ delay:0.65, duration:0.8 }}
              className="hidden md:block absolute -top-5 -right-5 w-28 h-28 overflow-hidden border-[3px] border-noir shadow-card">
              <Image src="/images/gallery/garden-palms.jpg" alt="Giardino con palme del Mazzini Glamour"
                fill className="object-cover" sizes="112px"
                style={{ filter:"brightness(0.85) sepia(0.04)" }} />
            </motion.div>
          </motion.div>

          {/* ── TEXT ── */}
          <motion.div initial={{ opacity:0, x:32 }} whileInView={{ opacity:1, x:0 }}
            viewport={{ once:true }} transition={{ duration:1.2, delay:0.1, ease:[0.16,1,0.3,1] }}
            className="flex flex-col gap-6 order-1 lg:order-2">

            <div className="eyebrow justify-start">La Nostra Storia</div>

            <h2 className="font-display font-normal text-ivory leading-[0.9]"
              style={{ fontSize:"clamp(2.8rem,6vw,5rem)" }}>
              Il salotto<br />
              <em className="text-rose-gradient">più glamour</em><br />
              di Caserta
            </h2>

            <div className="h-px w-14 bg-gold/30" />

            {/* Storytelling paragraphs — premium editorial voice */}
            <p className="font-sans text-[0.92rem] leading-[1.95] text-ivory/58">
              Dal <strong className="text-ivory/82 font-medium">2014</strong>, Pino e Mariella hanno creato
              qualcosa di raro a Caserta: un luogo dove il lusso non è ostentazione,
              ma dettaglio. Una parete in pietra naturale illuminata di rosso.
              Un lampadario di cristallo che tocca il soffitto. Un giardino con palme
              lussureggianti dove il tempo sembra fermarsi.
            </p>

            <p className="font-sans text-[0.92rem] leading-[1.95] text-ivory/50">
              Al banco, i barman eseguono ogni cocktail con gesti coreografici
              da professionisti. Il banco del pesce trabocca di crostacei e filetti
              lavorati dagli chef sotto lo sguardo degli ospiti —
              <em className="text-ivory/65"> un teatro gastronomico unico nel suo genere</em>.
            </p>

            <p className="font-sans text-[0.92rem] leading-[1.95] text-ivory/50">
              Oltre <strong className="text-ivory/70 font-medium">1.000 recensioni su Google</strong>,
              quasi 4.000 check-in su Facebook e una clientela fedele che festeggia
              lauree, compleanni e serate speciali qui da più di un decennio.
              Il Mazzini Glamour non è solo un bar: è un&#39;identità.
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-2 gap-4 pt-5 border-t border-ivory/8">
              {stats.map(s => (
                <div key={s.label}>
                  <p className="font-display text-[1.65rem] text-gold leading-none">{s.value}</p>
                  <p className="font-mono text-[0.48rem] uppercase tracking-[0.16em] text-ivory/28 mt-1">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a href="#reserve" className="btn btn-primary">Prenota la Tua Serata</a>
              <a href={site.social.instagram} target="_blank" rel="noopener noreferrer"
                className="btn btn-ghost">Instagram</a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
