import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy",
  robots: { index: false },
};

export default function Cookie() {
  return (
    <div className="min-h-screen bg-noir pt-32 pb-20">
      <div className="wrap-tight">
        <Link href="/" className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-gold/50 hover:text-gold transition-colors mb-10 inline-block">
          ← Home
        </Link>
        <div className="mb-10">
          <div className="eyebrow justify-start mb-4">Documento Legale</div>
          <h1 className="font-display text-4xl text-ivory mb-2">Cookie Policy</h1>
          <p className="font-mono text-[0.5rem] text-ivory/25">Aggiornato: 2025 · D.Lgs. 196/2003 · GDPR</p>
        </div>
        <div className="line-gold mb-10" />
        <div className="font-sans text-[0.9rem] text-ivory/52 leading-[1.95] flex flex-col gap-8">
          <section>
            <h2 className="font-display text-xl text-ivory/82 mb-3">Cookie Tecnici</h2>
            <p className="mb-4">Non richiedono consenso (Art. 122 D.Lgs. 196/2003):</p>
            <div className="glass p-4 overflow-x-auto">
              <table className="w-full text-[0.78rem] text-ivory/45">
                <thead>
                  <tr className="border-b border-ivory/10 text-ivory/55 text-left">
                    <th className="pb-2 pr-6">Nome</th>
                    <th className="pb-2 pr-6">Finalità</th>
                    <th className="pb-2">Durata</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-ivory/6">
                    <td className="py-2 pr-6 font-mono text-[0.7rem] text-gold/65">gk</td>
                    <td className="py-2 pr-6">Consenso cookie</td>
                    <td className="py-2">Persistente</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
          <section>
            <h2 className="font-display text-xl text-ivory/82 mb-3">Cookie di Terze Parti</h2>
            <div className="glass p-4 overflow-x-auto">
              <table className="w-full text-[0.78rem] text-ivory/45">
                <thead>
                  <tr className="border-b border-ivory/10 text-ivory/55 text-left">
                    <th className="pb-2 pr-6">Servizio</th>
                    <th className="pb-2 pr-6">Finalità</th>
                    <th className="pb-2">Privacy</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-ivory/6">
                    <td className="py-2 pr-6">Google Maps</td>
                    <td className="py-2 pr-6">Mappa interattiva</td>
                    <td className="py-2"><a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-gold/60 underline">google.com</a></td>
                  </tr>
                  <tr className="border-b border-ivory/6">
                    <td className="py-2 pr-6">Google Fonts</td>
                    <td className="py-2 pr-6">Font tipografici</td>
                    <td className="py-2"><a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-gold/60 underline">google.com</a></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-[0.8rem] text-ivory/32">
              Questo sito NON usa Google Analytics, Meta Pixel o cookie di profilazione.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl text-ivory/82 mb-3">Gestire i Cookie</h2>
            <p>Puoi rifiutare i cookie tramite il banner. Per eliminarli: Chrome (Impostazioni → Privacy), Firefox (Opzioni → Privacy), Safari (Preferenze → Privacy).</p>
          </section>
          <div className="line-ivory" />
          <div className="flex gap-5">
            <Link href="/privacy" className="font-mono text-[0.55rem] text-ivory/28 underline hover:text-ivory/55 transition-colors">Privacy Policy</Link>
            <Link href="/" className="font-mono text-[0.55rem] text-ivory/28 hover:text-ivory/55 transition-colors">← Home</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
