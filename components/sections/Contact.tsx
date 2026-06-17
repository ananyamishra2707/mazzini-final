"use client";
import { motion } from "framer-motion";
import { site } from "@/data";
import { wa, tel, todayStatus } from "@/lib/utils";

export function Contact() {
  const waUrl = wa(site.contact.whatsapp, site.whatsappMsg);
  const status = todayStatus(site.hours);
  const today = ["Domenica","Lunedì","Martedì","Mercoledì","Giovedì","Venerdì","Sabato"][new Date().getDay()];
  const embedUrl = site.locations[0].embed ?? "";

  return (
    <section id="contact" className="relative section overflow-hidden">
      <div className="absolute inset-x-0 top-0 line-gold" />

      <div className="wrap">
        <motion.div
          initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-5 text-center mb-16"
        >
          <div className="eyebrow">Dove Siamo</div>
          <h2 className="font-display font-normal text-ivory leading-[0.93]"
            style={{ fontSize: "clamp(2.6rem,5.5vw,4.5rem)" }}>
            Due sedi, <em className="text-gold-gradient italic">un solo stile</em>
          </h2>
          <div className={`inline-flex items-center gap-2 px-4 py-2 font-mono text-[0.52rem] uppercase tracking-[0.18em] border ${status.open ? "border-[#4ade80]/30 text-[#4ade80]" : "border-ivory/12 text-ivory/40"}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${status.open ? "bg-[#4ade80] animate-pulse" : "bg-ivory/25"}`} />
            {status.label}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            <div className="glass-gold p-6 border-l-2 border-gold/45">
              <p className="font-mono text-[0.46rem] uppercase tracking-[0.2em] text-gold/55 mb-2">I fondatori</p>
              <p className="font-display italic text-[1.1rem] text-ivory/82">{site.owners.names}</p>
              <p className="font-sans text-[0.8rem] text-ivory/42 mt-1.5 leading-relaxed">{site.owners.note}</p>
            </div>

            <div>
              <p className="font-mono text-[0.5rem] uppercase tracking-[0.22em] text-gold/60 mb-3">Caserta · Sede Principale</p>
              <div className="flex flex-col gap-2.5">
                <a href={site.locations[0].maps} target="_blank" rel="noopener noreferrer"
                  className="flex gap-3 text-ivory/52 hover:text-ivory transition-colors">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="flex-shrink-0 mt-0.5 text-gold/45">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                  <span className="font-sans text-[0.85rem]">{site.locations[0].full}</span>
                </a>
                <a href={tel(site.contact.mobile)} className="flex gap-3 text-ivory/52 hover:text-ivory transition-colors">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="flex-shrink-0 mt-0.5 text-gold/45">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                  <span className="font-sans text-[0.85rem]">{site.contact.mobileFmt} · {site.contact.phoneFmt}</span>
                </a>
                <a href={`mailto:${site.contact.email}`} className="flex gap-3 text-ivory/52 hover:text-ivory transition-colors">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="flex-shrink-0 mt-0.5 text-gold/45">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                  <span className="font-sans text-[0.85rem]">{site.contact.email}</span>
                </a>
              </div>
            </div>

            <div className="pt-5 border-t border-ivory/8">
              <p className="font-mono text-[0.5rem] uppercase tracking-[0.22em] text-gold/60 mb-3">Capodrise · Seconda Sede</p>
              <a href={site.locations[1].maps} target="_blank" rel="noopener noreferrer"
                className="flex gap-3 text-ivory/52 hover:text-ivory transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="flex-shrink-0 mt-0.5 text-gold/45">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                <span className="font-sans text-[0.85rem]">{site.locations[1].full}</span>
              </a>
            </div>

            <div className="pt-5 border-t border-ivory/8 flex flex-col gap-2.5">
              <p className="font-mono text-[0.5rem] uppercase tracking-[0.22em] text-gold/55 mb-1">Seguici</p>
              <a href={site.social.instagram} target="_blank" rel="noopener noreferrer"
                className="font-sans text-[0.82rem] text-ivory/48 hover:text-rose-light transition-colors">
                {site.social.instagramHandle} · Instagram
              </a>
              <a href={site.social.facebook} target="_blank" rel="noopener noreferrer"
                className="font-sans text-[0.82rem] text-ivory/48 hover:text-[#1877F2] transition-colors">
                MazziniGlamourLounge · Facebook
              </a>
            </div>
          </motion.div>

          {/* Hours */}
          <motion.div
            initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: 0.1 }}
            className="glass-gold p-8 flex flex-col gap-5 h-fit"
          >
            <div className="flex items-center gap-2">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gold/60">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="font-mono text-[0.5rem] uppercase tracking-[0.22em] text-gold/60">Orari di Apertura</p>
            </div>
            <div className="flex flex-col gap-0">
              {site.hours.map(h => {
                const isToday = h.day === today;
                return (
                  <div
                    key={h.day}
                    className={`flex justify-between items-center py-2.5 border-b border-ivory/6 ${isToday ? "-mx-3 px-3 rounded" : ""}`}
                    style={isToday ? { background: "rgba(200,169,110,0.07)" } : {}}
                  >
                    <div className="flex items-center gap-2">
                      <span className={`font-sans text-[0.84rem] ${isToday ? "text-gold font-medium" : "text-ivory/48"}`}>
                        {h.day}
                      </span>
                      {isToday && (
                        <span className="font-mono text-[0.42rem] uppercase tracking-[0.1em] px-1.5 py-0.5 bg-gold/18 text-gold/80">
                          oggi
                        </span>
                      )}
                    </div>
                    {h.closed ? (
                      <span className="font-sans text-[0.76rem] text-ivory/20">Chiuso</span>
                    ) : (
                      <span className={`font-mono text-[0.78rem] tabular-nums ${isToday ? "text-ivory" : "text-ivory/62"}`}>
                        {h.open} – {h.close}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
            <p className="font-mono text-[0.5rem] text-ivory/24">Orari soggetti a variazioni nei festivi</p>
            <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn btn-wa justify-center mt-1">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Prenota Subito
            </a>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: 0.2 }}
            className="flex flex-col gap-4"
          >
            <div className="relative overflow-hidden border border-ivory/8" style={{ height: "380px" }}>
              {embedUrl ? (
                <iframe
                  src={embedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "invert(88%) hue-rotate(180deg) saturate(0.38) brightness(0.95)" }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Mazzini Glamour Lounge Bar — Via Giuseppe Mazzini 36, Caserta"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-noir-800">
                  <p className="font-mono text-[0.55rem] text-ivory/25">Mappa non disponibile</p>
                </div>
              )}
            </div>
            <a href={site.locations[0].maps} target="_blank" rel="noopener noreferrer"
              className="font-mono text-[0.55rem] uppercase tracking-[0.15em] text-gold/50 hover:text-gold transition-colors">
              → Apri Google Maps · indicazioni stradali
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
