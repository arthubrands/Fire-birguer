import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileCartBar } from "@/components/MobileCartBar";
import { ProductModal } from "@/components/ProductModal";
import { ScrollFx } from "@/components/ScrollFx";
import { Toast } from "@/components/Toast";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

/** Moldura das páginas do cliente: topo, rodapé, carrinho e botões flutuantes. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ScrollFx />
      <Header />
      {children}
      <Footer />

      <ProductModal />
      <CartDrawer />
      <MobileCartBar />
      <WhatsAppFloat />
      <Toast />
    </>
  );
}
