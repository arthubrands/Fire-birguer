import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { BestSellers } from "@/components/BestSellers";
import { MenuSection } from "@/components/MenuSection";
import { BuildYourBurger } from "@/components/BuildYourBurger";
import { AcaiShowcase } from "@/components/AcaiShowcase";
import { Preloader } from "@/components/Preloader";
import { ScrollFx } from "@/components/ScrollFx";
import { About } from "@/components/About";
import { Differentials } from "@/components/Differentials";
import { Gallery } from "@/components/Gallery";
import { Reviews } from "@/components/Reviews";
import { LocationHours } from "@/components/LocationHours";
import { InstagramCta } from "@/components/InstagramCta";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { ProductModal } from "@/components/ProductModal";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { Toast } from "@/components/Toast";
import { MobileCartBar } from "@/components/MobileCartBar";

export default function Home() {
  return (
    <>
      <Preloader />
      <ScrollFx />
      <Header />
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
      <Footer />

      <ProductModal />
      <CartDrawer />
      <MobileCartBar />
      <WhatsAppFloat />
      <Toast />
    </>
  );
}
