"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
export function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => { if (!localStorage.getItem("gk")) setShow(true); }, []);
  const accept = () => { localStorage.setItem("gk","1"); setShow(false); };
  if (!show) return null;
  return (
    <div className="fixed bottom-24 left-4 right-4 z-[9996] max-w-lg mx-auto glass-gold p-5 flex flex-col gap-3">
      <p className="font-sans text-[0.8rem] text-ivory/55 leading-relaxed">
        Utilizziamo cookie tecnici per il funzionamento del sito.{" "}
        <Link href="/cookie" className="underline text-gold/70 hover:text-gold">Cookie Policy</Link>{" "}·{" "}
        <Link href="/privacy" className="underline text-gold/70 hover:text-gold">Privacy Policy</Link>
      </p>
      <div className="flex gap-3">
        <button onClick={accept} className="flex-1 py-2.5 bg-gold/85 text-noir font-mono text-[0.55rem] uppercase tracking-[0.16em] hover:bg-gold transition-colors">Accetta</button>
        <button onClick={accept} className="flex-1 py-2.5 border border-ivory/12 text-ivory/45 font-mono text-[0.55rem] uppercase tracking-[0.16em] hover:border-ivory/25 transition-colors">Solo tecnici</button>
      </div>
    </div>
  );
}
