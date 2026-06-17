"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { site } from "@/data";
import { wa, cn } from "@/lib/utils";

const links = [
  { label:"Storia",     href:"#about"      },
  { label:"Esperienza", href:"#experience" },
  { label:"Menu",       href:"#menu"       },
  { label:"Galleria",   href:"#gallery"    },
  { label:"Serate",     href:"#events"     },
  { label:"Recensioni", href:"#reviews"    },
  { label:"Contatti",   href:"#contact"    },
];

export function Navbar() {
  const [scrolled,  setScrolled]  = useState(false);
  const [open,      setOpen]      = useState(false);
  const [active,    setActive]    = useState("");
  const [progress,  setProgress]  = useState(0);
  const waUrl = wa(site.contact.whatsapp, site.whatsappMsg);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const el = document.documentElement;
      setProgress((window.scrollY / (el.scrollHeight - el.clientHeight)) * 100);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = links.map(l => document.getElementById(l.href.slice(1))).filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: "-35% 0px -60% 0px" }
    );
    sections.forEach(s => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-[999] transition-all duration-700",
          scrolled
            ? "shadow-nav"
            : ""
        )}
        style={{
          height: "var(--nav-h)",
          background: scrolled
            ? "linear-gradient(to bottom, rgba(6,5,10,.96), rgba(6,5,10,.92))"
            : "linear-gradient(to bottom, rgba(6,5,10,.72), transparent)",
          backdropFilter: scrolled ? "blur(24px) saturate(1.5)" : "none",
          borderBottom: scrolled ? "1px solid rgba(200,169,110,.08)" : "none",
        }}
      >
        {/* Scroll progress line */}
        <div className="absolute bottom-0 left-0 h-px bg-gold/40 transition-all duration-100"
          style={{ width: `${progress}%`, opacity: scrolled ? 1 : 0 }} />

        <div className="wrap h-full flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group flex flex-col leading-none gap-0.5">
            <span className="font-display text-[1.25rem] tracking-[-0.01em] text-ivory group-hover:text-gold-gradient transition-all duration-500"
              style={{ letterSpacing: "-0.01em" }}>
              Mazzini Glamour
            </span>
            <span className="font-mono text-[0.38rem] tracking-[0.45em] text-gold/50 uppercase">
              Lounge Bar · Caserta
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {links.map(l => (
              <a key={l.href} href={l.href}
                className="relative font-sans text-[0.56rem] uppercase tracking-[0.24em] transition-colors duration-300 group"
                style={{ color: active === l.href.slice(1) ? "var(--gold)" : "rgba(244,240,232,.42)" }}>
                {l.label}
                <span className="absolute -bottom-0.5 left-0 h-px bg-gold transition-all duration-400"
                  style={{ width: active === l.href.slice(1) ? "100%" : "0%" }} />
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <a href="#reserve" className="hidden lg:inline-flex btn btn-primary px-5 py-2.5 text-[0.54rem]">
            Prenota
          </a>

          {/* Burger */}
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? "Chiudi menu" : "Apri menu"}
            className="lg:hidden flex flex-col justify-center gap-[5px] w-9 h-9 p-1"
          >
            <span className={cn("block h-px bg-ivory transition-all duration-400 origin-center",
              open ? "w-5 rotate-45 translate-y-[6px]" : "w-5")} />
            <span className={cn("block h-px bg-ivory transition-all duration-400",
              open ? "w-0 opacity-0" : "w-4")} />
            <span className={cn("block h-px bg-ivory transition-all duration-400 origin-center",
              open ? "w-5 -rotate-45 -translate-y-[6px]" : "w-5")} />
          </button>
        </div>
      </header>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[998] flex flex-col"
            style={{ background: "linear-gradient(160deg, #110d20 0%, #06050a 60%, #120616 100%)" }}
          >
            {/* Background glow */}
            <div className="absolute inset-0 pointer-events-none"
              style={{ background: "radial-gradient(ellipse 55% 50% at 8% 88%, rgba(192,64,111,.22) 0%, transparent 62%)" }} />
            <div className="absolute inset-0 pointer-events-none"
              style={{ background: "radial-gradient(ellipse 40% 35% at 92% 12%, rgba(200,169,110,.08) 0%, transparent 55%)" }} />

            <div className="relative z-10 flex flex-col h-full px-8 md:px-14 pt-28 pb-10">
              {/* Nav links */}
              <nav className="flex flex-col flex-1 justify-center gap-0">
                {links.map((l, i) => (
                  <motion.a key={l.href} href={l.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 + 0.1, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    className="group flex items-center justify-between border-b py-4 transition-colors duration-300"
                    style={{ borderColor: "rgba(244,240,232,.06)" }}
                  >
                    <span className="font-display text-[2rem] md:text-[2.5rem] font-normal text-ivory/65 group-hover:text-ivory transition-colors duration-300">
                      {l.label}
                    </span>
                    <span className="font-mono text-[0.42rem] text-gold/35 tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                      →
                    </span>
                  </motion.a>
                ))}
              </nav>

              {/* Bottom actions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="flex flex-col gap-3 pt-6"
              >
                <a href="#reserve" onClick={() => setOpen(false)}
                  className="btn btn-primary justify-center text-[0.6rem]">
                  Prenota il Tuo Tavolo
                </a>
                <a href={waUrl} target="_blank" rel="noopener noreferrer"
                  className="btn btn-wa justify-center text-[0.6rem]">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  WhatsApp · {site.contact.mobileFmt}
                </a>
                <div className="flex justify-center items-center gap-6 pt-3">
                  <a href={site.social.instagram} target="_blank" rel="noopener noreferrer"
                    className="font-mono text-[0.52rem] uppercase tracking-[0.2em] text-ivory/22 hover:text-rose-light transition-colors">
                    Instagram
                  </a>
                  <div className="w-1 h-1 rounded-full bg-gold/25" />
                  <a href={site.social.facebook} target="_blank" rel="noopener noreferrer"
                    className="font-mono text-[0.52rem] uppercase tracking-[0.2em] text-ivory/22 hover:text-[#1877F2] transition-colors">
                    Facebook
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
