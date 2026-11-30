import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { InstagramIcon } from "./BrandIcons";
import { Reveal } from "./Reveal";

export function InstagramCta() {
  return (
    <section className="bg-ink pb-20 sm:pb-28">
      <div className="section">
        <Reveal>
          <a
            href={siteConfig.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-col items-start justify-between gap-8 overflow-hidden rounded-[2rem] bg-fire p-8 text-ink sm:flex-row sm:items-center sm:p-12"
          >
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border-[28px] border-ink/10 transition-transform duration-700 group-hover:scale-125" />
            <div className="relative flex items-center gap-5">
              <span className="grid h-16 w-16 flex-none place-items-center rounded-2xl bg-ink text-fire transition-transform duration-500 group-hover:rotate-[-8deg]">
                <InstagramIcon className="h-8 w-8" />
              </span>
              <div>
                <p className="font-bold">Siga no Instagram</p>
                <p className="font-display text-4xl uppercase leading-none sm:text-5xl">{siteConfig.instagram.handle}</p>
              </div>
            </div>
            <span className="relative inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-bold uppercase text-white transition group-hover:gap-3">
              Ver novidades <ArrowUpRight className="h-5 w-5 text-fire" />
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
