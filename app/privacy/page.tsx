import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  robots: { index: false },
};

export default function Privacy() {
  return (
    <div className="min-h-screen bg-noir pt-32 pb-20">
      <div className="wrap-tight">
        <Link href="/" className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-gold/50 hover:text-gold transition-colors mb-10 inline-block">
          ← Home
        </Link>
        <div className="mb-10">
          <div className="eyebrow justify-start mb-4">Documento Legale</div>
          <h1 className="font-display text-4xl text-ivory mb-2">Privacy Policy</h1>
          <p className="font-mono text-[0.5rem] text-ivory/25">Aggiornato: 2025 · GDPR Reg. UE 2016/679</p>
        </div>
        <div className="line-gold mb-10" />
        <div className="font-sans text-[0.9rem] text-ivory/52 leading-[1.95] flex flex-col gap-8">
          <section>
            <h2 className="font-display text-xl text-ivory/82 mb-3">1. Titolare del Trattamento</h2>
            <div className="glass-gold p-5 flex flex-col gap-1">
              <p><strong className="text-ivory/75">Mazzini Glamour Lounge Bar</strong></p>
              <p>Via Giuseppe Mazzini, 36 — 81100 Caserta (CE)</p>
              <p>Email: <a href="mailto:info@mazziniglamour.it" className="text-gold/65 underline hover:text-gold">info@mazziniglamour.it</a></p>
              <p>Tel: <a href="tel:+393459574903" className="text-gold/65 underline hover:text-gold">+39 345 957 4903</a></p>
            </div>
          </section>
          <section>
            <h2 className="font-display text-xl text-ivory/82 mb-3">2. Dati Raccolti</h2>
            <p>Raccogliamo solo i dati forniti volontariamente tramite il modulo di prenotazione (nome, telefono, email opzionale) e i dati tecnici di navigazione per il funzionamento del sito, conservati per un massimo di 12 mesi.</p>
          </section>
          <section>
            <h2 className="font-display text-xl text-ivory/82 mb-3">3. Base Giuridica</h2>
            <p>Il trattamento si basa su <strong className="text-ivory/68">consenso</strong> (Art. 6(1)(a) GDPR) per i dati di prenotazione e <strong className="text-ivory/68">legittimo interesse</strong> (Art. 6(1)(f) GDPR) per i dati tecnici.</p>
          </section>
          <section>
            <h2 className="font-display text-xl text-ivory/82 mb-3">4. Terze Parti</h2>
            <ul className="flex flex-col gap-2 ml-4">
              <li>• <strong className="text-ivory/65">WhatsApp / Meta</strong> — per prenotazioni</li>
              <li>• <strong className="text-ivory/65">Google Maps / Google</strong> — per la mappa interattiva</li>
              <li>• <strong className="text-ivory/65">Google Fonts</strong> — per i caratteri tipografici</li>
            </ul>
            <p className="mt-3">Non vendiamo né cediamo dati a terze parti commerciali.</p>
          </section>
          <section>
            <h2 className="font-display text-xl text-ivory/82 mb-3">5. I Tuoi Diritti (GDPR)</h2>
            <p>Hai diritto di accesso, rettifica, cancellazione, portabilità e opposizione. Scrivi a: <a href="mailto:info@mazziniglamour.it" className="text-gold/65 underline hover:text-gold">info@mazziniglamour.it</a>. Reclami al <a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer" className="text-gold/65 underline">Garante Privacy</a>.</p>
          </section>
          <div className="line-ivory" />
          <div className="flex gap-5">
            <Link href="/cookie" className="font-mono text-[0.55rem] text-ivory/28 underline hover:text-ivory/55 transition-colors">Cookie Policy</Link>
            <Link href="/" className="font-mono text-[0.55rem] text-ivory/28 hover:text-ivory/55 transition-colors">← Home</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
