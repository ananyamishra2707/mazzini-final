"use client";
import Link from "next/link";
import { site } from "@/data";
import { wa, tel } from "@/lib/utils";

export function Footer() {
  const year = new Date().getFullYear();
  const waUrl = wa(site.contact.whatsapp, site.whatsappMsg);

  return (
    <footer className="relative pt-20 pb-10 overflow-hidden"
      style={{ background:"linear-gradient(180deg, var(--noir-2) 0%, var(--noir) 100%)", borderTop:"1px solid rgba(200,169,110,.08)" }}>
      {/* Gold top line */}
      <div className="absolute inset-x-0 top-0 line-gold" />
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background:"radial-gradient(ellipse 50% 40% at 50% 100%, rgba(200,169,110,.04) 0%, transparent 65%)" }} />

      <div className="wrap relative z-10">
        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-12 md:gap-10 mb-16">

          {/* Brand */}
          <div className="flex flex-col gap-5">
            <div>
              <p className="font-display text-[2rem] text-ivory leading-none">Mazzini Glamour</p>
              <p className="font-mono text-[0.38rem] uppercase tracking-[0.45em] text-gold/45 mt-1.5">Lounge Bar · Caserta · Est. 2014</p>
            </div>
            <p className="font-refined italic text-ivory/35 text-[1rem] leading-[1.7] max-w-[260px] font-light">
              &ldquo;Il salotto più glamour di Caserta — dove ogni serata diventa un&apos;esperienza indimenticabile.&rdquo;
            </p>
            {/* Social icons */}
            <div className="flex gap-4 mt-1">
              {[
                { href: site.social.instagram, label:"Instagram", color:"hover:text-rose-light",
                  path:"M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" },
                { href: site.social.facebook, label:"Facebook", color:"hover:text-[#1877F2]",
                  path:"M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" },
                { href: waUrl, label:"WhatsApp", color:"hover:text-[#25d366]",
                  path:"M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                  className={`text-ivory/25 ${s.color} transition-colors duration-300`}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Sedi */}
          <div className="flex flex-col gap-4">
            <p className="font-mono text-[0.48rem] uppercase tracking-[0.26em] text-gold/55 mb-1">Dove Siamo</p>
            <div className="flex flex-col gap-3 font-sans text-[0.82rem] text-ivory/40 font-light">
              <div>
                <p className="text-ivory/55 font-medium text-[0.84rem] mb-0.5">Caserta — Sede Principale</p>
                <p>Via G. Mazzini, 36</p>
                <p>81100 Caserta (CE)</p>
              </div>
              <a href={tel(site.contact.mobile)} className="hover:text-ivory transition-colors">{site.contact.mobileFmt}</a>
              <a href={tel(site.contact.phone)} className="hover:text-ivory transition-colors">{site.contact.phoneFmt}</a>
              <a href={`mailto:${site.contact.email}`} className="hover:text-ivory transition-colors break-all">{site.contact.email}</a>
              <p className="text-ivory/22 mt-1 text-[0.78rem]">Capodrise · Via Greco, 28</p>
            </div>
          </div>

          {/* Orari */}
          <div className="flex flex-col gap-4">
            <p className="font-mono text-[0.48rem] uppercase tracking-[0.26em] text-gold/55 mb-1">Orari</p>
            <div className="flex flex-col gap-1.5">
              {site.hours.map(h => (
                <div key={h.day} className="flex justify-between items-center">
                  <span className="font-sans text-[0.78rem] text-ivory/38 font-light">{h.short}</span>
                  <span className="font-mono text-[0.72rem]" style={{ color: h.closed ? "rgba(244,240,232,.18)" : "rgba(200,169,110,.55)" }}>
                    {h.closed ? "—" : `${h.open}–${h.close}`}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex flex-col gap-4">
            <p className="font-mono text-[0.48rem] uppercase tracking-[0.26em] text-gold/55 mb-1">Navigazione</p>
            <nav className="flex flex-col gap-2.5">
              {[["#about","La Nostra Storia"],["#menu","Menu"],["#gallery","Galleria"],
                ["#events","Serate"],["#reviews","Recensioni"],["#reserve","Prenota"],["#contact","Contatti"]].map(([h,l]) => (
                <a key={h} href={h} className="font-sans text-[0.78rem] text-ivory/32 hover:text-ivory/65 transition-colors font-light">{l}</a>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="line-gold mb-7" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[0.46rem] text-ivory/16">
            © {year} Mazzini Glamour Lounge Bar · Caserta · Tutti i diritti riservati
          </p>
          <div className="flex gap-5 items-center">
            <Link href="/privacy" className="font-mono text-[0.46rem] text-ivory/18 hover:text-ivory/45 transition-colors">Privacy Policy</Link>
            <span className="text-ivory/12 text-[0.5rem]">◆</span>
            <Link href="/cookie" className="font-mono text-[0.46rem] text-ivory/18 hover:text-ivory/45 transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
