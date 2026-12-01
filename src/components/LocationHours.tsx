"use client";

import { Bike, Clock, MapPin, Navigation, Phone, Store } from "lucide-react";
import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { formatBRL } from "@/lib/format";
import { useOpenStatus } from "@/lib/hours";
import { whatsappChatUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./BrandIcons";
import { Reveal } from "./Reveal";
import { SectionTitle } from "./SectionTitle";

export function LocationHours() {
  const open = useOpenStatus();
  const [today, setToday] = useState<number | null>(null);
  useEffect(() => setToday(new Date().getDay()), []);
  const { address, hours, delivery } = siteConfig;

  return (
    <section id="contato" className="relative bg-ink py-20 sm:py-28">
      <div className="section">
        <SectionTitle eyebrow="Localização e horários" title={<>Vem pra <span className="text-fire">Fire</span></>} />

        <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
          <Reveal className="flex flex-col overflow-hidden rounded-[2rem] border border-white/[0.07] bg-graphite">
            {address.mapsEmbedUrl ? (
              <iframe
                src={address.mapsEmbedUrl}
                title="Mapa da Fire Burger"
                className="min-h-72 w-full flex-1 grayscale invert-[0.92]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="relative grid min-h-72 flex-1 place-items-center overflow-hidden bg-[#1d1d1d]" aria-hidden="true">
                <svg className="absolute inset-0 h-full w-full opacity-60" viewBox="0 0 600 320" preserveAspectRatio="xMidYMid slice">
                  <g stroke="#2f2f2f" strokeWidth="14" fill="none">
                    <path d="M-20 80 H620" /><path d="M-20 220 H620" /><path d="M120 -20 V340" /><path d="M420 -20 V340" />
                  </g>
                  <g stroke="#2a2a2a" strokeWidth="6" fill="none">
                    <path d="M-20 150 Q300 120 620 170" /><path d="M260 -20 L330 340" /><path d="M520 -20 L480 340" />
                  </g>
                  <path d="M-20 290 Q200 250 620 300" stroke="#f5b51b" strokeOpacity="0.35" strokeWidth="5" fill="none" />
                </svg>
                <span className="relative grid place-items-center">
                  <span className="absolute h-24 w-24 animate-ping rounded-full bg-fire/20" />
                  <span className="relative grid h-16 w-16 place-items-center rounded-full bg-fire text-ink shadow-[0_0_40px_rgba(245,181,27,0.6)]">
                    <MapPin className="h-8 w-8" />
                  </span>
                </span>
              </div>
            )}
            <div className="grid gap-5 p-6 sm:grid-cols-[1fr_auto] sm:items-center sm:p-7">
              <div>
                <p className="font-display text-2xl uppercase tracking-wide">{address.street}</p>
                <p className="text-smoke">
                  {address.district} · {address.city}
                </p>
              </div>
              <a href={address.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost !py-3">
                <Navigation className="h-4 w-4" /> Como chegar
              </a>
            </div>
          </Reveal>

          <Reveal delay={120} className="flex flex-col gap-6">
            <div className="rounded-[2rem] border border-white/[0.07] bg-graphite p-6 sm:p-7">
              <div className="mb-4 flex items-center justify-between gap-3">
                <h3 className="flex items-center gap-2 font-display text-2xl uppercase tracking-wide">
                  <Clock className="h-6 w-6 text-fire" /> Horários
                </h3>
                {open !== null && (
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${open ? "bg-emerald-400/15 text-emerald-300" : "bg-white/10 text-smoke"}`}>
                    {open ? "Aberto agora" : "Fechado agora"}
                  </span>
                )}
              </div>
              <ul className="divide-y divide-white/5">
                {hours.map((h) => (
                  <li key={h.day} className={`flex justify-between py-2.5 ${today === h.day ? "font-bold text-fire" : ""}`}>
                    <span>
                      {h.label}
                      {today === h.day && <span className="ml-2 text-xs font-semibold">(hoje)</span>}
                    </span>
                    <span className={`tabular-nums ${h.open ? "" : "text-ash"}`}>{h.open ? `${h.open} às ${h.close}` : "Fechado"}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-graphite p-4">
                <Bike className="h-6 w-6 flex-none text-fire" />
                <div>
                  <p className="font-bold">Entrega</p>
                  <p className="text-sm text-smoke">
                    {delivery.estimate}
                    {delivery.fee !== null && <> · taxa {formatBRL(delivery.fee)}</>}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-graphite p-4">
                <Store className="h-6 w-6 flex-none text-fire" />
                <div>
                  <p className="font-bold">Retirada</p>
                  <p className="text-sm text-smoke">{delivery.pickupEstimate}</p>
                </div>
              </div>
              <a
                href={whatsappChatUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-graphite p-4 transition hover:border-fire/50 sm:col-span-2"
              >
                <WhatsAppIcon className="h-6 w-6 flex-none text-fire" />
                <div className="flex-1">
                  <p className="font-bold">WhatsApp</p>
                  <p className="text-sm text-smoke">{siteConfig.phoneDisplay}</p>
                </div>
                <Phone className="h-5 w-5 text-smoke" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
