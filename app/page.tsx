import { Navbar }       from "@/components/layout/Navbar";
import { Footer }       from "@/components/layout/Footer";
import { Fab }          from "@/components/layout/Fab";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { Hero }         from "@/components/sections/Hero";
import { PressBanner }  from "@/components/sections/PressBanner";
import { About }        from "@/components/sections/About";
import { Experience }   from "@/components/sections/Experience";
import { MenuSection }  from "@/components/sections/MenuSection";
import { Gallery }      from "@/components/sections/Gallery";
import { Events }       from "@/components/sections/Events";
import { Reviews }      from "@/components/sections/Reviews";
import { Reserve }      from "@/components/sections/Reserve";
import { Contact }      from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PressBanner />
        <About />
        <Experience />
        <MenuSection />
        <Gallery />
        <Events />
        <Reviews />
        <Reserve />
        <Contact />
      </main>
      <Footer />
      <Fab />
      <CookieBanner />
    </>
  );
}
