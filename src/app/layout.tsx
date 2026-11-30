import type { Metadata, Viewport } from "next";
import { Anton, Barlow } from "next/font/google";
import { CartProvider } from "@/context/CartContext";
import "./globals.css";

const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton", display: "swap" });
const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-barlow",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Fire Burger — Hamburgueria Artesanal",
  description:
    "O verdadeiro sabor do hambúrguer artesanal. Ingredientes selecionados, combinações especiais e muito sabor em cada mordida. Peça pelo site e finalize no WhatsApp.",
  openGraph: {
    title: "Fire Burger — Hamburgueria Artesanal",
    description: "Monte seu pedido pelo site e finalize no WhatsApp.",
    type: "website",
    locale: "pt_BR",
  },
};

export const viewport: Viewport = {
  themeColor: "#171717",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${anton.variable} ${barlow.variable}`}>
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
