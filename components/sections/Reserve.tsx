"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { site } from "@/data";
import { wa, tel } from "@/lib/utils";

type State = "idle" | "sending" | "ok" | "err";

interface FormData {
  name: string; phone: string; email: string;
  date: string; time: string; guests: string;
  occasion: string; note: string;
}

const EMPTY: FormData = { name:"", phone:"", email:"", date:"", time:"", guests:"", occasion:"", note:"" };

export function Reserve() {
  const [form, setForm]   = useState<FormData>(EMPTY);
  const [state, setState] = useState<State>("idle");
  const waUrl = wa(site.contact.whatsapp, site.whatsappMsg);

  const set = (k: keyof FormData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm(p => ({ ...p, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    setState("sending");

    // Save to localStorage so Admin panel shows it
    try {
      const existing = JSON.parse(localStorage.getItem("glam_reservations") || "[]");
      const newEntry = {
        ...form,
        id: Date.now().toString(),
        status: "pending",
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem("glam_reservations", JSON.stringify([newEntry, ...existing]));
    } catch {
      // localStorage not available — continue anyway
    }

    try {
      const res = await fetch("/api/reserve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setState("ok");
        setTimeout(() => setState("idle"), 5000);
        const msg = [
          "🥂 Nuova prenotazione dal sito Mazzini Glamour:",
          `👤 Nome: ${form.name}`,
          `📞 Telefono: ${form.phone}`,
          form.email    ? `📧 Email: ${form.email}` : null,
          form.date     ? `📅 Data: ${form.date}` : null,
          form.time     ? `🕐 Orario: ${form.time}` : null,
          form.guests   ? `👥 Persone: ${form.guests}` : null,
          form.occasion ? `🎉 Occasione: ${form.occasion}` : null,
          form.note     ? `📝 Note: ${form.note}` : null,
        ].filter((x): x is string => x !== null).join("\n");
        window.open(`https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
        setTimeout(() => setForm(EMPTY), 3000);
      } else {
        setState("err");
      }
    } catch {
      setState("err");
    }
  };

  const WaIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );

  return (
    <section id="reserve" className="relative py-28 md:py-36 overflow-hidden"
      style={{ background: "linear-gradient(162deg, #3a0e22 0%, #1e0812 52%, #06050a 100%)" }}>
      {/* Rose atmosphere */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 80% 65% at 50% 50%, rgba(192,64,111,0.2) 0%, transparent 72%)" }} />
      <div className="absolute inset-x-0 top-0 line-rose" />
      {/* Film grain */}
      <div className="absolute inset-0 pointer-events-none opacity-30"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.06'/%3E%3C/svg%3E\")" }} />

      <div className="relative z-10 wrap">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-14 lg:gap-24 items-start">

          {/* ── LEFT — Info & Contact ── */}
          <motion.div
            initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 1, ease: [0.16,1,0.3,1] }}
            className="flex flex-col gap-7"
          >
            <div className="eyebrow justify-start">Prenota il Tuo Tavolo</div>
            <h2 className="font-display font-normal text-ivory leading-[0.88]"
              style={{ fontSize: "clamp(2.8rem,7vw,5.5rem)" }}>
              Riserva la<br />
              <em className="text-rose-gradient">tua serata</em>
            </h2>
            <div className="h-px w-12 bg-ivory/12" />
            <p className="font-sans text-[0.92rem] text-ivory/52 leading-[1.9] max-w-md font-light">
              Prenota il tuo tavolo al Mazzini Glamour di Caserta.
              Rispondiamo entro <strong className="text-ivory/78 font-medium">un&apos;ora</strong>.
              Per eventi privati e grandi gruppi, descrivi le tue esigenze nelle note.
            </p>

            {/* Contact shortcuts */}
            <div className="flex flex-col gap-4 pt-1">
              <a href={waUrl} target="_blank" rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 font-sans text-[0.63rem] uppercase tracking-[0.2em] text-[#4ade80] hover:text-[#86efac] transition-colors">
                <WaIcon />
                WhatsApp — {site.contact.mobileFmt}
                <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
              </a>
              <a href={tel(site.contact.mobile)}
                className="inline-flex items-center gap-3 font-sans text-[0.63rem] uppercase tracking-[0.2em] text-ivory/38 hover:text-ivory/65 transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"/>
                </svg>
                Chiama — {site.contact.phoneFmt}
              </a>
              <a href={`mailto:${site.contact.email}`}
                className="inline-flex items-center gap-3 font-sans text-[0.63rem] uppercase tracking-[0.2em] text-ivory/28 hover:text-ivory/55 transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"/>
                </svg>
                {site.contact.email}
              </a>
            </div>

            {/* Promise badges */}
            <div className="flex flex-wrap gap-2.5 pt-3">
              {["Risposta in 1 ora","Gratuito","Mar–Dom 17:00–02:00","2 sedi","Caserta & Capodrise"].map(b => (
                <span key={b} className="font-mono text-[0.46rem] uppercase tracking-[0.14em] text-ivory/25 px-3 py-1.5 border border-ivory/8">
                  {b}
                </span>
              ))}
            </div>
          </motion.div>

          {/* ── RIGHT — Form ── */}
          <motion.div
            initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 1, delay: 0.15, ease: [0.16,1,0.3,1] }}
          >
            <div className="glass-gold p-8 md:p-10">
              <p className="font-mono text-[0.5rem] uppercase tracking-[0.22em] text-gold/60 mb-7">
                Compila il modulo di prenotazione
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {/* Name + Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="field-label">Nome e Cognome *</label>
                    <input type="text" value={form.name} onChange={set("name")} required
                      placeholder="Mario Rossi" className="field" />
                  </div>
                  <div>
                    <label className="field-label">Telefono *</label>
                    <input type="tel" value={form.phone} onChange={set("phone")} required
                      placeholder="+39 333 000 0000" className="field" />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="field-label">Email (opzionale)</label>
                  <input type="email" value={form.email} onChange={set("email")}
                    placeholder="mario@email.it" className="field" />
                </div>

                {/* Date + Time + Guests */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label className="field-label">Data</label>
                    <input type="date" value={form.date} onChange={set("date")}
                      className="field [color-scheme:dark]" />
                  </div>
                  <div>
                    <label className="field-label">Orario</label>
                    <select value={form.time} onChange={set("time")} className="field">
                      <option value="">--</option>
                      {["17:00","18:00","19:00","20:00","21:00","22:00","23:00","00:00"].map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="field-label">Persone</label>
                    <select value={form.guests} onChange={set("guests")} className="field">
                      <option value="">--</option>
                      {["1","2","3–4","5–6","7–10","11–20","20+"].map(n => (
                        <option key={n} value={n}>{n}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Occasion */}
                <div>
                  <label className="field-label">Occasione</label>
                  <select value={form.occasion} onChange={set("occasion")} className="field">
                    <option value="">Seleziona...</option>
                    {[
                      "Serata tra amici","Cena romantica","Compleanno",
                      "Festa di laurea","Addio al celibato / nubilato",
                      "Cena aziendale","Evento privato","Altro",
                    ].map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>

                {/* Notes */}
                <div>
                  <label className="field-label">Note (tavolo, allergie, sorprese…)</label>
                  <textarea value={form.note} onChange={set("note")} rows={3}
                    placeholder="Es. tavolo nel giardino, allergia ai crostacei, torta di compleanno a sorpresa…"
                    className="field resize-none" />
                </div>

                {/* Submit */}
                <button type="submit" disabled={state === "sending"}
                  className="btn btn-wa w-full justify-center text-[0.62rem] mt-1 disabled:opacity-50 disabled:cursor-not-allowed">
                  <WaIcon />
                  {state === "sending" ? "Apertura WhatsApp…"
                    : state === "ok"   ? "✓ Richiesta inviata!"
                    : "Prenota via WhatsApp"}
                </button>

                {state === "err" && (
                  <p className="text-center font-sans text-xs text-red-400">
                    Errore di invio. Scrivici direttamente su WhatsApp:{" "}
                    <a href={waUrl} target="_blank" rel="noopener noreferrer" className="underline">
                      {site.contact.mobileFmt}
                    </a>
                  </p>
                )}
                {state === "ok" && (
                  <p className="text-center font-sans text-xs text-[#4ade80]">
                    ✓ WhatsApp aperto con il tuo riepilogo. Invia il messaggio per confermare.
                  </p>
                )}

                <p className="font-mono text-[0.46rem] text-ivory/16 text-center leading-relaxed">
                  Cliccando prenoti apriremo WhatsApp con il riepilogo pre-compilato.{" "}
                  Nessun dato salvato su server.{" "}
                  <a href="/privacy" className="underline hover:text-ivory/38 transition-colors">Privacy Policy</a>
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
