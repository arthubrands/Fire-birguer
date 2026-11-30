"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";

const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/** Verifica se a loja está aberta agora, considerando horários que passam da meia-noite. */
export function isOpenAt(date: Date) {
  const day = date.getDay();
  const minutes = date.getHours() * 60 + date.getMinutes();
  const today = siteConfig.hours.find((h) => h.day === day);
  const yesterday = siteConfig.hours.find((h) => h.day === (day + 6) % 7);

  if (today?.open && today.close) {
    const o = toMin(today.open);
    const c = toMin(today.close);
    if (c > o ? minutes >= o && minutes < c : minutes >= o) return true;
  }
  if (yesterday?.open && yesterday.close) {
    const o = toMin(yesterday.open);
    const c = toMin(yesterday.close);
    if (c <= o && minutes < c) return true;
  }
  return false;
}

/** null até montar no navegador (evita diferença entre servidor e cliente). */
export function useOpenStatus() {
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => {
    const tick = () => setOpen(isOpenAt(new Date()));
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);
  return open;
}

export const todayIndex = () => new Date().getDay();
