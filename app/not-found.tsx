import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-noir flex flex-col items-center justify-center gap-8 px-6 text-center">
      <p className="font-mono text-[0.52rem] uppercase tracking-[0.3em] text-gold/55">404</p>
      <h1 className="font-display text-5xl text-ivory">Pagina non trovata</h1>
      <p className="font-sans text-[0.9rem] text-ivory/40 max-w-sm">
        La pagina che cerchi non esiste o è stata spostata.
      </p>
      <Link href="/" className="btn btn-ghost">
        ← Torna alla Home
      </Link>
    </div>
  );
}
