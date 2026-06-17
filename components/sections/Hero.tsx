"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { site } from "@/data";
import { wa } from "@/lib/utils";

export function Hero() {
  const [videoReady, setVideoReady] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { scrollY } = useScroll();
  const bgY  = useTransform(scrollY, [0, 800], ["0%", "18%"]);
  const fade = useTransform(scrollY, [0, 480], [1, 0]);
  const waUrl = wa(site.contact.whatsapp, site.whatsappMsg);

  useEffect(() => { setMounted(true); }, []);

  return (
    <section className="relative h-screen min-h-[700px] max-h-[1100px] overflow-hidden bg-noir-900">

      {/* ── BACKGROUND ── */}
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY }}>
        <Image
          src="/images/hero.jpg"
          alt="Mazzini Glamour Lounge Bar Caserta"
          fill priority quality={92}
          className="object-cover object-center"
          sizes="110vw"
          style={{ filter: "sepia(0.06) contrast(1.2) brightness(0.42)", opacity: videoReady ? 0 : 1, transition: "opacity 2.4s ease" }}
        />
        <video
          autoPlay muted loop playsInline
          onCanPlayThrough={() => setVideoReady(true)}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: "sepia(0.07) contrast(1.14) brightness(0.42)", opacity: videoReady ? 1 : 0, transition: "opacity 2.4s ease" }}
        >
          <source src="/videos/hero-reel.mp4" type="video/mp4" />
        </video>
      </motion.div>

      {/* ── LAYERED ATMOSPHERE ── */}
      {/* Bottom-up dark — pulls title from darkness */}
      <div className="absolute inset-0 z-[1]" style={{ background: "linear-gradient(to top, #06050a 0%, rgba(6,5,10,.9) 18%, rgba(6,5,10,.06) 52%, rgba(6,5,10,.32) 100%)" }} />
      {/* Left gradient for text legibility */}
      <div className="absolute inset-0 z-[1]" style={{ background: "linear-gradient(106deg, rgba(6,5,10,.96) 0%, rgba(6,5,10,.42) 38%, transparent 60%)" }} />
      {/* Rose atmosphere — lower-left warmth */}
      <div className="absolute inset-0 z-[2] pointer-events-none" style={{ background: "radial-gradient(ellipse 50% 44% at 6% 86%, rgba(192,64,111,.34) 0%, transparent 66%)" }} />
      {/* Cinematic vignette */}
      <div className="absolute inset-0 z-[2] pointer-events-none" style={{ background: "radial-gradient(ellipse 120% 120% at 50% 50%, transparent 42%, rgba(6,5,10,.55) 100%)" }} />

      {/* ── CONTENT ── */}
      {mounted && (
        <motion.div className="absolute inset-0 z-[10] flex flex-col justify-end" style={{ opacity: fade }}>
          <div className="wrap pb-16 md:pb-24 lg:pb-32">

            {/* Eyebrow */}
            <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.1, delay: 0.3, ease: [0.16,1,0.3,1] }}
              className="flex items-center gap-3 mb-8 md:mb-10">
              <div className="h-px w-8 bg-gold/60 flex-shrink-0" />
              <span className="font-mono text-[0.5rem] md:text-[0.54rem] uppercase tracking-[0.32em] text-gold/80">
                Fashion Cocktail Bar · Caserta · Est. {site.year}
              </span>
            </motion.div>

            {/* Main title — two-line editorial treatment */}
            <div className="overflow-hidden mb-2">
              <motion.h1
                initial={{ y: "105%", opacity: 0 }} animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 1.35, delay: 0.42, ease: [0.16,1,0.3,1] }}
                className="font-display font-normal text-ivory leading-[0.84]"
                style={{ fontSize: "clamp(4.8rem,13vw,11.5rem)", letterSpacing: "-0.03em" }}
              >
                Mazzini
              </motion.h1>
            </div>
            <div className="overflow-hidden mb-7 md:mb-9">
              <motion.div
                initial={{ y: "105%", opacity: 0 }} animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 1.35, delay: 0.56, ease: [0.16,1,0.3,1] }}
                className="font-display italic font-normal leading-[0.84]"
                style={{ fontSize: "clamp(3.4rem,9vw,8rem)", letterSpacing: "-0.025em" }}
              >
                <span className="text-rose-gradient">Glamour</span>
              </motion.div>
            </div>

            {/* Signature editorial pull-quote — Cormorant Garamond */}
            <motion.p
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.82 }}
              className="font-refined italic text-ivory/38 leading-[1.62] mb-5 max-w-[500px]"
              style={{ fontSize: "clamp(0.95rem,2.1vw,1.26rem)" }}
            >
              &ldquo;Dove ogni sera diventa un&apos;opera — cocktail d&apos;autore,
              pesce fresco, DJ set e un giardino che non dimenticherai.&rdquo;
            </motion.p>

            {/* Info */}
            <motion.p
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ delay: 1.02, duration: 1.1 }}
              className="font-mono text-[0.47rem] uppercase tracking-[0.26em] text-ivory/20 mb-10 md:mb-12"
            >
              📍 Via G. Mazzini 36, Caserta &nbsp;·&nbsp; Mar–Dom 17:00–02:00 &nbsp;·&nbsp; ☎ {site.contact.mobileFmt}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.1 }}
              className="flex flex-wrap gap-3"
            >
              <a href="#reserve" className="btn btn-primary">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"/></svg>
                Prenota il Tavolo
              </a>
              <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                WhatsApp
              </a>
              <a href="#about" className="btn btn-ghost">Scopri di più</a>
            </motion.div>
          </div>
        </motion.div>
      )}

      {/* ── CORNER ORNAMENTS ── */}
      <div className="hidden lg:block absolute z-[5] pointer-events-none" style={{ top: "calc(var(--nav-h) + 20px)", left: "2rem", opacity: 0.16 }}>
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <path d="M2 2L2 14M2 2L14 2" stroke="#c8a96e" strokeWidth="0.8"/>
        </svg>
      </div>
      <div className="hidden lg:block absolute bottom-8 right-8 z-[5] pointer-events-none" style={{ opacity: 0.13 }}>
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <path d="M34 34L34 22M34 34L22 34" stroke="#c8a96e" strokeWidth="0.8"/>
        </svg>
      </div>

      {/* ── RATING ── */}
      {mounted && (
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.65, duration: 1 }}
          className="hidden lg:flex absolute bottom-9 right-9 z-[5] flex-col items-end gap-0.5"
        >
          <p className="font-display text-[2.5rem] font-light text-gold leading-none">4.2</p>
          <div className="text-gold tracking-[3px] text-[0.62rem]">★★★★☆</div>
          <p className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-ivory/20">1.030+ recensioni Google</p>
        </motion.div>
      )}

      {/* ── 2 SEDI BADGE ── */}
      {mounted && (
        <motion.div
          initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="hidden lg:block absolute z-[5]"
          style={{ top: "calc(var(--nav-h) + 16px)", right: "2rem" }}
        >
          <div className="glass-gold px-5 py-3 text-right">
            <p className="font-mono text-[0.4rem] uppercase tracking-[0.24em] text-gold/50 mb-0.5">Due sedi · Provincia di Caserta</p>
            <p className="font-refined italic text-[0.88rem] text-ivory/48">Caserta · Capodrise</p>
          </div>
        </motion.div>
      )}

      {/* ── SCROLL INDICATOR ── */}
      {mounted && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[5] flex flex-col items-center gap-2 pointer-events-none"
        >
          <span className="font-mono text-[0.38rem] uppercase tracking-[0.4em] text-ivory/14">Scorri</span>
          <div className="w-px h-10 scroll-line" style={{ background: "linear-gradient(to bottom, rgba(200,169,110,.45), transparent)" }} />
        </motion.div>
      )}
    </section>
  );
}
