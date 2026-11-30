import { navLinks, siteConfig } from "@/config/site";
import { whatsappChatUrl } from "@/lib/whatsapp";
import { InstagramIcon, WhatsAppIcon } from "./BrandIcons";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-coal pb-28 pt-14 sm:pb-12">
      <div className="section grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-smoke">O verdadeiro sabor do hambúrguer artesanal. Peça pelo site e finalize no WhatsApp.</p>
          <div className="mt-5 flex gap-3">
            <a href={siteConfig.instagram.url} target="_blank" rel="noopener noreferrer" className="grid h-11 w-11 place-items-center rounded-full border border-white/10 transition hover:border-fire hover:text-fire" aria-label="Instagram">
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a href={whatsappChatUrl()} target="_blank" rel="noopener noreferrer" className="grid h-11 w-11 place-items-center rounded-full border border-white/10 transition hover:border-fire hover:text-fire" aria-label="WhatsApp">
              <WhatsAppIcon className="h-5 w-5" />
            </a>
          </div>
        </div>
        <nav aria-label="Rodapé">
          <p className="mb-3 font-bold">Navegação</p>
          <ul className="space-y-2 text-smoke">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition hover:text-fire">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="mb-3 font-bold">Contato</p>
          <ul className="space-y-2 text-smoke">
            <li>{siteConfig.address.street}</li>
            <li>
              {siteConfig.address.district} · {siteConfig.address.city}
            </li>
            <li>{siteConfig.phoneDisplay}</li>
            <li>{siteConfig.instagram.handle}</li>
          </ul>
        </div>
      </div>
      <div className="section mt-12 flex flex-col justify-between gap-2 border-t border-white/5 pt-6 text-sm text-ash sm:flex-row">
        <p>© {new Date().getFullYear()} Fire Burger — Hamburgueria Artesanal.</p>
        <p>Preços sujeitos a alteração sem aviso prévio.</p>
      </div>
    </footer>
  );
}
