"use client";
import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { gallery, site } from "@/data";
import { cn } from "@/lib/utils";

const cats = ["Tutto","ambiente","cocktail","cibo","eventi"] as const;
type Cat = typeof cats[number];
const span2 = new Set(["p1","p5"]);

export function Gallery() {
  const [cat, setCat] = useState<Cat>("Tutto");
  const [lb, setLb]   = useState<string|null>(null);
  const items = cat === "Tutto" ? gallery : gallery.filter(g => g.cat === cat);

  return (
    <section id="gallery" className="relative section bg-noir-800 overflow-hidden">
      <div className="absolute inset-x-0 top-0 line-gold" />

      <div className="wrap">
        {/* Header */}
        <motion.div initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }} className="flex flex-col items-center gap-5 text-center mb-12">
          <div className="eyebrow">Galleria · Foto Reali</div>
          <h2 className="font-display font-normal text-ivory leading-[0.93]"
            style={{ fontSize:"clamp(2.6rem,5.5vw,4.5rem)" }}>
            Atmosfere <em className="text-gold-gradient italic">da vivere</em>
          </h2>
          <p className="font-sans text-[0.9rem] text-ivory/45 max-w-md">
            Foto reali dal nostro Instagram {site.social.instagramHandle} · {site.social.instagramFollowers} follower
          </p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {cats.map(c => (
            <button key={c} onClick={() => setCat(c)}
              className={cn("px-4 py-1.5 font-mono text-[0.55rem] uppercase tracking-[0.2em] transition-all duration-300 border",
                cat === c ? "border-ivory/25 text-ivory bg-ivory/8" : "border-transparent text-ivory/36 hover:text-ivory/60")}>
              {c.charAt(0).toUpperCase() + c.slice(1)}
            </button>
          ))}
        </div>

        {/* Masonry grid */}
        <LayoutGroup>
        <motion.div layout className="grid grid-cols-2 md:grid-cols-3 gap-3 auto-rows-[220px]">
          <AnimatePresence>
            {items.map(img => (
              <motion.div key={img.id} layout
                initial={{ opacity:0, scale:0.93 }} animate={{ opacity:1, scale:1 }} exit={{ opacity:0, scale:0.9 }}
                transition={{ duration:0.4 }}
                onClick={() => setLb(img.src)}
                className={cn(
                  "relative overflow-hidden cursor-pointer group",
                  span2.has(img.id) && cat === "Tutto" ? "row-span-2" : ""
                )}>
                <Image src={img.src} alt={img.alt} fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                  style={{ filter:"sepia(0.03) contrast(1.06) brightness(0.86)" }}
                  sizes="(max-width:768px) 50vw, 33vw" />
                <div className="absolute inset-0 bg-noir/0 group-hover:bg-noir/42 transition-colors duration-400" />
                {/* Caption on hover */}
                <div className="absolute inset-0 flex flex-col items-start justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="font-display italic text-[0.8rem] text-ivory/88 leading-snug max-w-[200px]">{img.alt}</p>
                </div>
                {/* Plus icon */}
                <div className="absolute top-3 right-3 w-8 h-8 border border-ivory/35 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-noir/45">
                  <span className="text-ivory/75 text-base leading-none">+</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        </LayoutGroup>

        {/* Instagram CTA */}
        <motion.div initial={{ opacity:0 }} whileInView={{ opacity:1 }} viewport={{ once:true }}
          className="flex justify-center mt-12">
          <a href={site.social.instagram} target="_blank" rel="noopener noreferrer"
            className="btn btn-ghost">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            Vedi tutto · {site.social.instagramHandle}
          </a>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lb && (
          <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            className="fixed inset-0 z-[9999] bg-noir/97 backdrop-blur-2xl flex items-center justify-center p-6"
            onClick={() => setLb(null)}>
            <button className="absolute top-6 right-6 text-ivory/50 hover:text-ivory transition-colors text-3xl leading-none" onClick={() => setLb(null)}>×</button>
            <div className="relative w-full max-w-4xl max-h-[88vh] h-[70vh]">
              <Image src={lb} alt="" fill className="object-contain" sizes="90vw" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
