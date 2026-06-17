"use client";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { site, menu as defaultMenu, events as defaultEvents, reviews as defaultReviews } from "@/data";

// ── Types ────────────────────────────────────────────────
interface Reservation {
  id: string;
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  occasion: string;
  note: string;
  status: "pending" | "confirmed" | "cancelled";
  createdAt: string;
}

interface MenuItem {
  name: string;
  desc: string;
  price: string;
  tag?: string;
}

interface MenuCategory {
  id: string;
  label: string;
  icon: string;
  items: MenuItem[];
}

interface EventItem {
  id: string;
  day: string;
  title: string;
  time: string;
  tag: string;
  desc: string;
  video: string;
}

type TabId = "dash" | "reservations" | "menu" | "events" | "reviews" | "settings";

const PASS = "glamour2025";
const STORAGE_KEYS = {
  reservations: "glamour_reservations",
  menu: "glamour_menu",
  events: "glamour_events",
};

function Toast({ msg, onDone }: { msg: string; onDone: () => void }) {
  useEffect(() => { const t = setTimeout(onDone, 2800); return () => clearTimeout(t); }, [onDone]);
  return <div className="toast">{msg}</div>;
}

const SEED_RESERVATIONS: Reservation[] = [
  { id: "r1", name: "Marco Rossi",       phone: "320 111 2233", email: "marco@email.it",     date: "2025-06-14", time: "21:00", guests: "4",  occasion: "Compleanno",        note: "Tavolo nel giardino",  status: "confirmed",  createdAt: "2025-06-10T09:14:00Z" },
  { id: "r2", name: "Valentina Ferrari", phone: "333 555 6677", email: "vale@email.it",      date: "2025-06-15", time: "20:30", guests: "2",  occasion: "Anniversario",      note: "",                     status: "pending",    createdAt: "2025-06-11T14:02:00Z" },
  { id: "r3", name: "Luigi Esposito",    phone: "347 888 9900", email: "",                   date: "2025-06-15", time: "22:00", guests: "10", occasion: "Addio al celibato", note: "Sorpresa per lo sposo",status: "pending",    createdAt: "2025-06-11T16:45:00Z" },
  { id: "r4", name: "Francesca Bianchi", phone: "328 012 3456", email: "francy@email.it",    date: "2025-06-21", time: "20:00", guests: "4",  occasion: "Serata tra amici",  note: "",                     status: "confirmed",  createdAt: "2025-06-12T11:20:00Z" },
  { id: "r5", name: "Carla Romano",      phone: "340 123 4567", email: "carla@email.it",     date: "2025-06-28", time: "19:30", guests: "7",  occasion: "Festa di laurea",   note: "Menu vegetariano x2",  status: "confirmed",  createdAt: "2025-06-12T18:33:00Z" },
];

export default function Admin() {
  const [auth, setAuth]   = useState(false);
  const [pw, setPw]       = useState("");
  const [err, setErr]     = useState("");
  const [tab, setTab]     = useState<TabId>("dash");
  const [toast, setToast] = useState("");

  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [menuData, setMenuData]         = useState<MenuCategory[]>([]);
  const [eventsData, setEventsData]     = useState<EventItem[]>([]);

  // Load from localStorage
  useEffect(() => {
    if (!auth) return;
    const r = localStorage.getItem(STORAGE_KEYS.reservations);
    setReservations(r ? JSON.parse(r) as Reservation[] : SEED_RESERVATIONS);
    const m = localStorage.getItem(STORAGE_KEYS.menu);
    setMenuData(m ? JSON.parse(m) as MenuCategory[] : defaultMenu as MenuCategory[]);
    const e = localStorage.getItem(STORAGE_KEYS.events);
    setEventsData(e ? JSON.parse(e) as EventItem[] : defaultEvents as EventItem[]);
  }, [auth]);

  const saveReservations = useCallback((data: Reservation[]) => {
    setReservations(data);
    localStorage.setItem(STORAGE_KEYS.reservations, JSON.stringify(data));
    setToast("Salvato ✓");
  }, []);

  const saveMenu = useCallback((data: MenuCategory[]) => {
    setMenuData(data);
    localStorage.setItem(STORAGE_KEYS.menu, JSON.stringify(data));
    setToast("Menu aggiornato ✓");
  }, []);

  const saveEvents = useCallback((data: EventItem[]) => {
    setEventsData(data);
    localStorage.setItem(STORAGE_KEYS.events, JSON.stringify(data));
    setToast("Serate aggiornate ✓");
  }, []);

  const updateReservationStatus = (id: string, status: Reservation["status"]) => {
    const updated = reservations.map(r => r.id === id ? { ...r, status } : r);
    saveReservations(updated);
  };

  const deleteReservation = (id: string) => {
    if (!confirm("Eliminare questa prenotazione?")) return;
    saveReservations(reservations.filter(r => r.id !== id));
  };

  // Stats
  const pending   = reservations.filter(r => r.status === "pending").length;
  const confirmed = reservations.filter(r => r.status === "confirmed").length;

  const TABS: { id: TabId; label: string; icon: string }[] = [
    { id: "dash",         label: "Dashboard",    icon: "◈" },
    { id: "reservations", label: "Prenotazioni", icon: "📅" },
    { id: "menu",         label: "Menu",         icon: "🍸" },
    { id: "events",       label: "Serate",       icon: "🎉" },
    { id: "reviews",      label: "Recensioni",   icon: "⭐" },
    { id: "settings",     label: "Impostazioni", icon: "⚙" },
  ];

  // ── LOGIN ────────────────────────────────────────────────
  if (!auth) {
    return (
      <div className="min-h-screen bg-noir flex items-center justify-center px-6"
        style={{ background: "linear-gradient(160deg, #0d0b18 0%, #06050a 100%)" }}>
        <div className="w-full max-w-sm">
          {/* Logo */}
          <div className="text-center mb-10">
            <p className="font-display text-[2.2rem] text-ivory leading-none">Mazzini Glamour</p>
            <p className="font-mono text-[0.44rem] uppercase tracking-[0.38em] text-gold/50 mt-1.5">Admin Panel</p>
          </div>
          <div className="glass-gold p-8 flex flex-col gap-5">
            <form
              onSubmit={e => { e.preventDefault(); pw === PASS ? setAuth(true) : setErr("Password errata"); }}
              className="flex flex-col gap-4"
            >
              <div>
                <label className="field-label">Password</label>
                <input
                  type="password" value={pw}
                  onChange={e => { setPw(e.target.value); setErr(""); }}
                  className="field" placeholder="••••••••" required autoFocus
                />
              </div>
              {err && <p className="font-mono text-[0.52rem] text-red-400">{err}</p>}
              <button type="submit" className="btn btn-primary w-full justify-center mt-1">
                Accedi al Pannello
              </button>
            </form>
            <Link href="/" className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-ivory/22 hover:text-ivory/45 transition-colors text-center">
              ← Torna al sito
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ── MAIN ADMIN ───────────────────────────────────────────
  return (
    <div className="min-h-screen bg-noir flex flex-col">
      {toast && <Toast msg={toast} onDone={() => setToast("")} />}

      {/* Top bar */}
      <header className="glass-dark border-b border-ivory/8 px-6 py-3 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-4">
          <div>
            <p className="font-display text-[1.1rem] text-ivory leading-none">Mazzini Glamour</p>
            <p className="font-mono text-[0.4rem] uppercase tracking-[0.28em] text-gold/45">Admin Panel</p>
          </div>
          <div className="hidden md:flex items-center gap-2 ml-4">
            <div className="w-2 h-2 rounded-full bg-[#4ade80] animate-pulse" />
            <span className="font-mono text-[0.48rem] text-[#4ade80]/70">Sistema attivo</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/" target="_blank" rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-1.5 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-ivory/30 hover:text-ivory/65 transition-colors">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"/></svg>
            Vedi sito
          </Link>
          <button onClick={() => setAuth(false)}
            className="font-mono text-[0.5rem] uppercase tracking-[0.14em] text-ivory/28 hover:text-red-400 transition-colors">
            Esci
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <nav className="w-52 glass-dark border-r border-ivory/6 flex flex-col py-4 flex-shrink-0">
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`admin-sidebar-btn ${tab === t.id ? "active" : ""}`}>
              <span className="text-base leading-none">{t.icon}</span>
              <span>{t.label}</span>
              {t.id === "reservations" && pending > 0 && (
                <span className="ml-auto text-[0.44rem] font-mono bg-rose/20 text-rose-light border border-rose/25 px-1.5 py-0.5 rounded-full">{pending}</span>
              )}
            </button>
          ))}
        </nav>

        {/* Content */}
        <main className="flex-1 overflow-auto p-6 md:p-8">

          {/* ── DASHBOARD ── */}
          {tab === "dash" && (
            <div className="flex flex-col gap-8 max-w-5xl">
              <div>
                <h2 className="font-display text-2xl text-ivory mb-1">Buonasera</h2>
                <p className="font-sans text-[0.82rem] text-ivory/38">Pannello di controllo · Mazzini Glamour Lounge Bar</p>
              </div>

              {/* KPI cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { v: String(reservations.length), l: "Prenotazioni totali",   color: "text-gold" },
                  { v: String(confirmed),            l: "Confermate",            color: "text-[#4ade80]" },
                  { v: String(pending),              l: "In attesa",             color: pending > 0 ? "text-rose-light" : "text-gold" },
                  { v: "4.2★",                       l: "Rating Google",         color: "text-gold" },
                ].map(s => (
                  <div key={s.l} className="glass-gold p-5 flex flex-col gap-1">
                    <p className={`font-display text-[2rem] leading-none ${s.color}`}>{s.v}</p>
                    <p className="font-mono text-[0.48rem] uppercase tracking-[0.12em] text-ivory/30 mt-1">{s.l}</p>
                  </div>
                ))}
              </div>

              {/* Pending reservations alert */}
              {pending > 0 && (
                <div className="glass p-5 border-l-2 border-rose/50">
                  <p className="font-mono text-[0.52rem] uppercase tracking-[0.18em] text-rose-light mb-1">Attenzione</p>
                  <p className="font-sans text-[0.86rem] text-ivory/60">
                    Hai <strong className="text-rose-light">{pending}</strong> {pending === 1 ? "prenotazione in attesa" : "prenotazioni in attesa"} di conferma.
                  </p>
                  <button onClick={() => setTab("reservations")} className="mt-3 font-mono text-[0.52rem] uppercase tracking-[0.16em] text-gold/60 hover:text-gold transition-colors">
                    Gestisci →
                  </button>
                </div>
              )}

              {/* Quick info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="glass p-6">
                  <p className="font-mono text-[0.5rem] uppercase tracking-[0.2em] text-gold/55 mb-4">Contatti</p>
                  <div className="flex flex-col gap-2 font-sans text-[0.82rem] text-ivory/50">
                    <p>📍 {site.locations[0].full}</p>
                    <p>📞 {site.contact.mobileFmt} · {site.contact.phoneFmt}</p>
                    <p>📧 {site.contact.email}</p>
                    <p>📸 {site.social.instagramHandle}</p>
                  </div>
                </div>
                <div className="glass p-6">
                  <p className="font-mono text-[0.5rem] uppercase tracking-[0.2em] text-gold/55 mb-4">Social Proof</p>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { v: "4.2★",    l: "Google" },
                      { v: "3.140+",  l: "Sluurpy" },
                      { v: "3.965",   l: "FB likes" },
                      { v: "5.300+",  l: "Instagram" },
                    ].map(s => (
                      <div key={s.l} className="text-center">
                        <p className="font-display text-[1.3rem] text-gold leading-none">{s.v}</p>
                        <p className="font-mono text-[0.46rem] text-ivory/28 mt-0.5">{s.l}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── RESERVATIONS ── */}
          {tab === "reservations" && (
            <div className="flex flex-col gap-6 max-w-5xl">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display text-2xl text-ivory mb-1">Prenotazioni</h2>
                  <p className="font-sans text-[0.78rem] text-ivory/35">{reservations.length} totali · {confirmed} confermate · {pending} in attesa</p>
                </div>
                <div className="flex gap-2">
                  <span className="tag">{confirmed} confermate</span>
                  {pending > 0 && <span className="tag tag-rose">{pending} in attesa</span>}
                </div>
              </div>

              <div className="flex flex-col gap-3">
                {reservations.length === 0 && (
                  <div className="glass p-8 text-center">
                    <p className="font-refined italic text-ivory/30 text-[1rem]">Nessuna prenotazione ancora.</p>
                  </div>
                )}
                {reservations.map(r => (
                  <div key={r.id} className="glass p-5 flex flex-col md:flex-row md:items-start gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <p className="font-sans text-[0.9rem] font-medium text-ivory/85">{r.name}</p>
                        <span className={`tag ${r.status === "confirmed" ? "tag-green" : r.status === "cancelled" ? "tag-rose" : ""}`}>
                          {r.status === "confirmed" ? "Confermata" : r.status === "cancelled" ? "Annullata" : "In attesa"}
                        </span>
                        <span className="tag">{r.occasion}</span>
                      </div>
                      <div className="flex flex-wrap gap-x-5 gap-y-1 font-sans text-[0.78rem] text-ivory/42">
                        <span>📅 {r.date} {r.time && `· ${r.time}`}</span>
                        <span>👥 {r.guests} persone</span>
                        <span>📞 {r.phone}</span>
                        {r.email && <span>📧 {r.email}</span>}
                      </div>
                      {r.note && (
                        <p className="mt-2 font-sans text-[0.76rem] text-ivory/32 italic">Note: {r.note}</p>
                      )}
                      <p className="mt-1 font-mono text-[0.44rem] text-ivory/18">
                        Ricevuta {new Date(r.createdAt).toLocaleDateString("it-IT", { day:"2-digit", month:"short", hour:"2-digit", minute:"2-digit" })}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap gap-2 flex-shrink-0">
                      <a
                        href={`https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(`Ciao ${r.name}! La tua prenotazione per il ${r.date} alle ${r.time || "sera"} per ${r.guests} persone al Mazzini Glamour è confermata. A presto! 🥂`)}`}
                        target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-[#25d366] border border-[#25d366]/25 px-3 py-1.5 hover:bg-[#25d366]/10 transition-colors"
                      >
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                        WhatsApp
                      </a>
                      {r.status === "pending" && (
                        <button onClick={() => updateReservationStatus(r.id, "confirmed")}
                          className="inline-flex items-center gap-1.5 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-[#4ade80] border border-[#4ade80]/25 px-3 py-1.5 hover:bg-[#4ade80]/10 transition-colors">
                          ✓ Conferma
                        </button>
                      )}
                      {r.status === "confirmed" && (
                        <button onClick={() => updateReservationStatus(r.id, "cancelled")}
                          className="inline-flex items-center gap-1.5 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-ivory/30 border border-ivory/12 px-3 py-1.5 hover:border-red-400/30 hover:text-red-400/60 transition-colors">
                          Annulla
                        </button>
                      )}
                      <button onClick={() => deleteReservation(r.id)}
                        className="inline-flex items-center font-mono text-[0.5rem] text-ivory/20 border border-ivory/8 px-2 py-1.5 hover:text-red-400 hover:border-red-400/25 transition-colors">
                        🗑
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── MENU EDITOR ── */}
          {tab === "menu" && (
            <div className="flex flex-col gap-6 max-w-4xl">
              <div>
                <h2 className="font-display text-2xl text-ivory mb-1">Menu</h2>
                <p className="font-sans text-[0.78rem] text-ivory/35">Modifica i piatti e le categorie. Le modifiche sono visibili immediatamente.</p>
              </div>

              {menuData.map((cat, ci) => (
                <div key={cat.id} className="glass p-6 flex flex-col gap-4">
                  {/* Category header */}
                  <div className="flex items-center gap-3 pb-3 border-b border-ivory/8">
                    <span className="text-xl">{cat.icon}</span>
                    <input
                      value={cat.label}
                      onChange={e => {
                        const updated = [...menuData];
                        updated[ci] = { ...cat, label: e.target.value };
                        saveMenu(updated);
                      }}
                      className="admin-field font-display text-[1rem] text-gold flex-1"
                    />
                  </div>

                  {/* Items */}
                  <div className="flex flex-col gap-3">
                    {cat.items.map((item, ii) => (
                      <div key={ii} className="grid grid-cols-1 md:grid-cols-[1fr_2fr_80px_70px_32px] gap-2 items-center py-2 border-b border-ivory/5">
                        <input
                          value={item.name}
                          onChange={e => {
                            const updated = [...menuData];
                            updated[ci].items[ii] = { ...item, name: e.target.value };
                            saveMenu(updated);
                          }}
                          className="admin-field font-sans text-[0.82rem] text-ivory/80"
                          placeholder="Nome piatto"
                        />
                        <input
                          value={item.desc}
                          onChange={e => {
                            const updated = [...menuData];
                            updated[ci].items[ii] = { ...item, desc: e.target.value };
                            saveMenu(updated);
                          }}
                          className="admin-field font-sans text-[0.78rem] text-ivory/45"
                          placeholder="Descrizione"
                        />
                        <input
                          value={item.price}
                          onChange={e => {
                            const updated = [...menuData];
                            updated[ci].items[ii] = { ...item, price: e.target.value };
                            saveMenu(updated);
                          }}
                          className="admin-field font-mono text-[0.78rem] text-gold text-right"
                          placeholder="€0"
                        />
                        <input
                          value={item.tag ?? ""}
                          onChange={e => {
                            const updated = [...menuData];
                            updated[ci].items[ii] = { ...item, tag: e.target.value || undefined };
                            saveMenu(updated);
                          }}
                          className="admin-field font-mono text-[0.62rem] text-ivory/35"
                          placeholder="tag"
                        />
                        <button
                          onClick={() => {
                            if (!confirm("Eliminare questo piatto?")) return;
                            const updated = [...menuData];
                            updated[ci].items = cat.items.filter((_, i) => i !== ii);
                            saveMenu(updated);
                          }}
                          className="w-8 h-8 flex items-center justify-center text-ivory/18 hover:text-red-400 transition-colors text-sm"
                        >×</button>
                      </div>
                    ))}
                  </div>

                  {/* Add item */}
                  <button
                    onClick={() => {
                      const updated = [...menuData];
                      updated[ci].items.push({ name: "Nuovo piatto", desc: "Descrizione", price: "€0" });
                      saveMenu(updated);
                    }}
                    className="self-start font-mono text-[0.52rem] uppercase tracking-[0.16em] text-gold/50 hover:text-gold transition-colors border border-gold/15 hover:border-gold/35 px-4 py-2"
                  >
                    + Aggiungi piatto
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* ── EVENTS EDITOR ── */}
          {tab === "events" && (
            <div className="flex flex-col gap-6 max-w-4xl">
              <div>
                <h2 className="font-display text-2xl text-ivory mb-1">Serate & Eventi</h2>
                <p className="font-sans text-[0.78rem] text-ivory/35">Modifica titoli, descrizioni e orari delle serate.</p>
              </div>
              {eventsData.map((ev, ei) => (
                <div key={ev.id} className="glass p-6 flex flex-col gap-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="field-label">Titolo</label>
                      <input value={ev.title}
                        onChange={e => { const u = [...eventsData]; u[ei] = { ...ev, title: e.target.value }; saveEvents(u); }}
                        className="admin-field font-display text-[0.95rem] text-ivory/85" />
                    </div>
                    <div>
                      <label className="field-label">Giorno</label>
                      <input value={ev.day}
                        onChange={e => { const u = [...eventsData]; u[ei] = { ...ev, day: e.target.value }; saveEvents(u); }}
                        className="admin-field" />
                    </div>
                    <div>
                      <label className="field-label">Orario</label>
                      <input value={ev.time}
                        onChange={e => { const u = [...eventsData]; u[ei] = { ...ev, time: e.target.value }; saveEvents(u); }}
                        className="admin-field" />
                    </div>
                    <div>
                      <label className="field-label">Tag</label>
                      <input value={ev.tag}
                        onChange={e => { const u = [...eventsData]; u[ei] = { ...ev, tag: e.target.value }; saveEvents(u); }}
                        className="admin-field" />
                    </div>
                  </div>
                  <div>
                    <label className="field-label">Descrizione</label>
                    <textarea value={ev.desc} rows={3}
                      onChange={e => { const u = [...eventsData]; u[ei] = { ...ev, desc: e.target.value }; saveEvents(u); }}
                      className="admin-field resize-none" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ── REVIEWS ── */}
          {tab === "reviews" && (
            <div className="flex flex-col gap-6 max-w-4xl">
              <div>
                <h2 className="font-display text-2xl text-ivory mb-1">Recensioni ({defaultReviews.length})</h2>
                <p className="font-sans text-[0.78rem] text-ivory/35">Tutte le recensioni reali verificate.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {defaultReviews.map(r => (
                  <div key={r.id} className="glass p-5 flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <p className="font-sans text-[0.84rem] font-medium text-ivory/80">{r.author}</p>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[0.52rem] text-gold">{"★".repeat(r.stars)}</span>
                        <span className="tag tag-blue">{r.src}</span>
                      </div>
                    </div>
                    <p className="font-refined italic text-[0.92rem] text-ivory/55 leading-[1.65]">&ldquo;{r.text}&rdquo;</p>
                    <p className="font-mono text-[0.46rem] text-ivory/22">{r.date}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── SETTINGS ── */}
          {tab === "settings" && (
            <div className="flex flex-col gap-8 max-w-2xl">
              <div>
                <h2 className="font-display text-2xl text-ivory mb-1">Impostazioni</h2>
                <p className="font-sans text-[0.78rem] text-ivory/35">Informazioni sul sistema e configurazione.</p>
              </div>

              <div className="glass p-6 flex flex-col gap-4">
                <p className="font-mono text-[0.5rem] uppercase tracking-[0.2em] text-gold/55">Dati del Locale</p>
                <div className="grid grid-cols-1 gap-3 font-sans text-[0.84rem] text-ivory/55">
                  <div className="flex justify-between py-2 border-b border-ivory/6">
                    <span className="text-ivory/35">Nome</span><span>{site.nameFull}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-ivory/6">
                    <span className="text-ivory/35">Indirizzo</span><span>{site.locations[0].full}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-ivory/6">
                    <span className="text-ivory/35">Telefono</span><span>{site.contact.mobileFmt}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-ivory/6">
                    <span className="text-ivory/35">Email</span><span>{site.contact.email}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-ivory/6">
                    <span className="text-ivory/35">Instagram</span><span>{site.social.instagramHandle}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-ivory/35">Fondato nel</span><span>{site.year}</span>
                  </div>
                </div>
                <p className="font-mono text-[0.48rem] text-ivory/22">Per modificare questi dati, aggiornare il file <code className="text-gold/60">data/index.ts</code></p>
              </div>

              <div className="glass p-6 flex flex-col gap-4">
                <p className="font-mono text-[0.5rem] uppercase tracking-[0.2em] text-gold/55">Orari di Apertura</p>
                <div className="flex flex-col gap-0">
                  {site.hours.map(h => (
                    <div key={h.day} className="flex justify-between items-center py-2.5 border-b border-ivory/6">
                      <span className="font-sans text-[0.84rem] text-ivory/55">{h.day}</span>
                      <span className="font-mono text-[0.78rem]" style={{ color: h.closed ? "rgba(244,240,232,.22)" : "rgba(200,169,110,.65)" }}>
                        {h.closed ? "Chiuso" : `${h.open} – ${h.close}`}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass p-6 flex flex-col gap-3">
                <p className="font-mono text-[0.5rem] uppercase tracking-[0.2em] text-gold/55">Gestione Dati</p>
                <button
                  onClick={() => {
                    if (!confirm("Ripristinare tutti i dati ai valori originali?")) return;
                    localStorage.removeItem(STORAGE_KEYS.reservations);
                    localStorage.removeItem(STORAGE_KEYS.menu);
                    localStorage.removeItem(STORAGE_KEYS.events);
                    setReservations(SEED_RESERVATIONS);
                    setMenuData(defaultMenu as MenuCategory[]);
                    setEventsData(defaultEvents as EventItem[]);
                    setToast("Dati ripristinati ✓");
                  }}
                  className="self-start font-mono text-[0.52rem] uppercase tracking-[0.16em] text-ivory/30 border border-ivory/12 px-4 py-2 hover:border-red-400/25 hover:text-red-400/50 transition-colors"
                >
                  Ripristina dati originali
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
