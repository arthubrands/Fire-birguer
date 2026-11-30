"use client";

import { useCart } from "@/context/CartContext";
import { whatsappChatUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./BrandIcons";

export function WhatsAppFloat() {
  const { isOpen, activeProductId, count } = useCart();
  if (isOpen || activeProductId) return null;
  return (
    <a
      href={whatsappChatUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a Fire Burger no WhatsApp"
      className={`group fixed right-5 z-30 flex items-center gap-2 rounded-full bg-[#25D366] p-4 text-white shadow-[0_12px_30px_-6px_rgba(37,211,102,0.6)] transition-all duration-300 hover:scale-105 hover:pr-6 sm:bottom-6 ${
        count > 0 ? "bottom-24" : "bottom-5"
      }`}
      data-testid="whatsapp-float"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/40" />
      <WhatsAppIcon className="h-7 w-7" />
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap font-bold transition-all duration-300 group-hover:max-w-40 sm:inline">
        Fale conosco
      </span>
    </a>
  );
}
