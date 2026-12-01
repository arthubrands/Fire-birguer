import { About } from "@/components/About";
import { AcaiShowcase } from "@/components/AcaiShowcase";
import { BestSellers } from "@/components/BestSellers";
import { BuildYourBurger } from "@/components/BuildYourBurger";
import { Differentials } from "@/components/Differentials";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { InstagramCta } from "@/components/InstagramCta";
import { LocationHours } from "@/components/LocationHours";
import { Marquee } from "@/components/Marquee";
import { MenuSection } from "@/components/MenuSection";
import { Preloader } from "@/components/Preloader";
import { Reviews } from "@/components/Reviews";

export default function Home() {
  return (
    <>
      <Preloader />
      <main>
        <Hero />
        <Marquee />
        <BestSellers />
        <MenuSection />
        <BuildYourBurger />
        <AcaiShowcase />
        <About />
        <Differentials />
        <Gallery />
        <Reviews />
        <LocationHours />
        <InstagramCta />
      </main>
    </>
  );
}
