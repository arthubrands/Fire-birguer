import { FlameMark } from "./BrandIcons";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <a href="/#inicio" className="group flex items-center gap-2.5" aria-label="Fire Burger — início">
      <FlameMark className="h-10 w-10 transition-transform duration-500 group-hover:rotate-[-10deg] group-hover:scale-110" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-2xl tracking-wide text-white">
          FIRE <span className="text-fire">BURGER</span>
        </span>
        {!compact && <span className="mt-1 text-[11px] font-semibold text-smoke">Hamburgueria Artesanal</span>}
      </span>
    </a>
  );
}
