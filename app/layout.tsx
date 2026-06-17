import type { Metadata, Viewport } from "next";
import "@/styles/globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#06050a",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.mazziniglamour.it"),
  title: {
    default: "Mazzini Glamour Lounge Bar · Caserta",
    template: "%s · Mazzini Glamour",
  },
  description:
    "Il lounge bar più glamour di Caserta — cocktail d'autore, sushi, pesce fresco, DJ set e giardino con palme. Via G. Mazzini 36 · Mar–Dom dalle 17:00 · ☎ 345 957 4903",
  keywords: [
    "Mazzini Glamour Caserta","lounge bar Caserta","cocktail bar Caserta",
    "aperitivo Caserta","sushi Caserta","pesce fresco Caserta","DJ set Caserta",
    "festa di laurea Caserta","eventi privati Caserta","Via Mazzini Caserta",
    "Capodrise lounge bar","migliori bar Caserta",
  ],
  openGraph: {
    title: "Mazzini Glamour Lounge Bar · Caserta",
    description: "Il salotto più glamour di Caserta — cocktail d'autore, pesce fresco, DJ set.",
    type: "website",
    locale: "it_IT",
    url: "https://www.mazziniglamour.it",
    images: [{
      url: "https://www.mazziniglamour.it/images/hero.jpg",
      width: 1080, height: 1350,
      alt: "Mazzini Glamour Lounge Bar Caserta",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mazzini Glamour · Caserta",
    images: ["https://www.mazziniglamour.it/images/hero.jpg"],
  },
  alternates: { canonical: "https://www.mazziniglamour.it" },
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  appleWebApp: { capable: true, statusBarStyle: "black-translucent" },
};

const schema = {
  "@context": "https://schema.org",
  "@type": ["BarOrPub", "Restaurant"],
  "@id": "https://www.mazziniglamour.it",
  name: "Mazzini Glamour Lounge Bar",
  description: "Il lounge bar più glamour di Caserta — cocktail d'autore, sushi e pesce fresco, DJ set e giardino con palme.",
  url: "https://www.mazziniglamour.it",
  telephone: "+393459574903",
  email: "info@mazziniglamour.it",
  image: [
    "https://www.mazziniglamour.it/images/hero.jpg",
    "https://www.mazziniglamour.it/images/gallery/bar-red-wall.jpg",
    "https://www.mazziniglamour.it/images/gallery/entrance-chandelier.jpg",
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Via Giuseppe Mazzini, 36",
    addressLocality: "Caserta",
    postalCode: "81100",
    addressRegion: "Campania",
    addressCountry: "IT",
  },
  geo: { "@type": "GeoCoordinates", latitude: 41.0737, longitude: 14.33138 },
  openingHoursSpecification: [{
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
    opens: "17:00", closes: "02:00",
  }],
  priceRange: "€€",
  servesCuisine: ["Cocktail Bar","Sushi","Seafood","Italian","Aperitivo"],
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.2", reviewCount: "1030", bestRating: "5" },
  sameAs: [
    "https://www.instagram.com/glamourlounge.bar",
    "https://www.facebook.com/MazziniGlamourLounge",
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    { "@type": "Question", name: "Dove si trova il Mazzini Glamour Lounge Bar?",
      acceptedAnswer: { "@type": "Answer", text: "Via Giuseppe Mazzini 36, 81100 Caserta (CE) — nel cuore dello shopping cittadino." }},
    { "@type": "Question", name: "Quando è aperto il Mazzini Glamour?",
      acceptedAnswer: { "@type": "Answer", text: "Dal Martedì alla Domenica, dalle 17:00 alle 02:00. Chiuso il Lunedì." }},
    { "@type": "Question", name: "Come prenotare al Mazzini Glamour?",
      acceptedAnswer: { "@type": "Answer", text: "WhatsApp: +39 345 957 4903 oppure chiama lo 0823 555807. Risposta entro 1 ora." }},
    { "@type": "Question", name: "Cosa si mangia al Mazzini Glamour?",
      acceptedAnswer: { "@type": "Answer", text: "Sushi, sashimi, tartare di tonno e salmone, crudo di mare, taglieri, pinsa romana." }},
    { "@type": "Question", name: "Fanno eventi privati?",
      acceptedAnswer: { "@type": "Answer", text: "Sì: lauree, compleanni, addii al celibato, cene aziendali. Spazi dedicati e menu personalizzato." }},
    { "@type": "Question", name: "C'è il DJ set?",
      acceptedAnswer: { "@type": "Answer", text: "Sì, ogni venerdì e sabato sera." }},
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400;1,500&family=Jost:wght@200;300;400;500;600&family=DM+Mono:wght@300;400&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </head>
      <body className="bg-noir text-ivory font-sans overflow-x-hidden antialiased">
        {children}
      </body>
    </html>
  );
}
