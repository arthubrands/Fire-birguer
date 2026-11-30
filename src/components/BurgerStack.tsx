"use client";

/**
 * Hambúrguer ilustrado em camadas. Cada ingrediente é uma camada que
 * "cai" sobre o lanche quando é adicionado. Com exploded=true as camadas
 * se afastam para mostrar a montagem.
 */

export type Layer =
  | "patty" | "pattySmall" | "cheddar" | "mussarela" | "bacon" | "egg" | "catupiry"
  | "lettuce" | "tomato" | "onion" | "banana" | "bbq";

/** Composição de cada lanche da casa (de baixo para cima). */
export const baseLayers: Record<string, Layer[]> = {
  kids: ["pattySmall", "cheddar", "mussarela"],
  salada: ["patty", "mussarela", "onion", "tomato", "lettuce"],
  "egg-burger": ["patty", "mussarela", "egg", "tomato", "lettuce"],
  "bacon-bbq": ["patty", "mussarela", "bacon", "bbq"],
  "banana-cheese": ["patty", "cheddar", "mussarela", "banana"],
  especial: ["patty", "mussarela", "bacon", "onion"],
  "cheddar-duplo": ["patty", "cheddar", "patty", "cheddar", "bacon", "onion"],
  "fire-supremo": ["patty", "mussarela", "patty", "cheddar", "bacon", "onion", "tomato", "lettuce"],
};

/** Camadas que cada adicional acrescenta. */
export const addonLayers: Record<string, Layer[]> = {
  carne: ["patty"],
  mussarela: ["mussarela"],
  bacon: ["bacon"],
  ovo: ["egg"],
  catupiry: ["catupiry"],
  cheddar: ["cheddar"],
  saladas: ["tomato", "lettuce"],
  "cebola-caramelizada": ["onion"],
};

const H: Record<Layer, number> = {
  patty: 30, pattySmall: 24, cheddar: 9, mussarela: 8, bacon: 11, egg: 14, catupiry: 10,
  lettuce: 11, tomato: 10, onion: 10, banana: 12, bbq: 5,
};

function LayerArt({ type }: { type: Layer }) {
  switch (type) {
    case "patty":
    case "pattySmall": {
      const h = H[type];
      const inset = type === "pattySmall" ? 22 : 6;
      return (
        <g>
          <rect x={70 + inset} y={0} width={260 - inset * 2} height={h} rx={h / 2} fill="url(#bs-patty)" />
          <path d={`M${86 + inset} ${h * 0.35} q55 -6 114 0 t${100 - inset} 0`} stroke="#7a3d1c" strokeWidth="3" fill="none" opacity="0.7" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <circle key={i} cx={100 + inset + i * (36 - inset / 4)} cy={h * 0.62 + (i % 2) * 3} r="1.8" fill="#1a0b05" opacity="0.7" />
          ))}
        </g>
      );
    }
    case "cheddar":
      return <path d="M68 0 H332 V8 H306 l-8 18 -8 -18 H236 l-8 22 -8 -22 H150 l-8 15 -8 -15 H68z" fill="#f5a516" />;
    case "mussarela":
      return <path d="M72 0 H328 V7 H290 l-7 14 -7 -14 H190 l-7 16 -7 -16 H110 l-6 11 -6 -11 H72z" fill="#fde9b0" />;
    case "bacon":
      return (
        <g strokeLinecap="round" fill="none">
          <path d="M80 6 q20 -9 40 0 t40 0 t40 0" stroke="#8e2a17" strokeWidth="9" />
          <path d="M80 6 q20 -9 40 0 t40 0 t40 0" stroke="#d9785a" strokeWidth="2.5" />
          <path d="M196 5 q20 -9 40 0 t40 0 t44 0" stroke="#8e2a17" strokeWidth="9" />
          <path d="M196 5 q20 -9 40 0 t40 0 t44 0" stroke="#d9785a" strokeWidth="2.5" />
        </g>
      );
    case "egg":
      return (
        <g>
          <path d="M84 8 q20 -12 60 -6 q40 -8 80 0 q40 -8 92 4 q8 10 -10 12 H96 q-20 -2 -12 -10z" fill="#fffaf0" />
          <ellipse cx="200" cy="5" rx="24" ry="9" fill="#f7b21a" />
          <ellipse cx="194" cy="3" rx="7" ry="3" fill="#fff" opacity="0.6" />
        </g>
      );
    case "catupiry":
      return (
        <g fill="#fffdf6">
          {[96, 140, 184, 228, 272, 306].map((x, i) => (
            <ellipse key={x} cx={x} cy={5 + (i % 2) * 2} rx="22" ry="7" />
          ))}
        </g>
      );
    case "lettuce":
      return <path d="M62 10 q13 -16 26 0 t26 0 t26 0 t26 0 t26 0 t26 0 t26 0 t26 0 t26 0 t26 0 v4 H62z" fill="#6fb53f" />;
    case "tomato":
      return (
        <g>
          <rect x="82" y="0" width="114" height="10" rx="5" fill="#d9442b" />
          <rect x="204" y="0" width="114" height="10" rx="5" fill="#c93a22" />
          <rect x="96" y="2" width="40" height="2" rx="1" fill="#fff" opacity="0.35" />
        </g>
      );
    case "onion":
      return (
        <g fill="none" strokeLinecap="round" stroke="#9a5a1c" strokeWidth="5">
          <path d="M86 6 q16 -10 32 0 q16 10 32 0 q16 -10 32 0 q16 10 32 0 q16 -10 32 0 q16 10 32 0 q16 -10 32 0" />
          <path d="M100 4 q18 8 36 0 q18 -8 36 0 q18 8 36 0 q18 -8 36 0 q18 8 36 0" stroke="#c98a3a" strokeWidth="3" />
        </g>
      );
    case "banana":
      return (
        <g>
          {[110, 160, 210, 260, 296].map((x) => (
            <g key={x}>
              <ellipse cx={x} cy="6" rx="22" ry="7" fill="#f2c14e" />
              <ellipse cx={x} cy="5" rx="12" ry="3" fill="#a0621f" opacity="0.55" />
            </g>
          ))}
        </g>
      );
    case "bbq":
      return <path d="M90 2 q30 6 60 0 t60 0 t60 0 t40 0 l-6 10 -6 -6 -10 12 -8 -10 -60 2 -8 12 -6 -12 -60 0 -6 8z" fill="#5a1208" opacity="0.9" />;
  }
}

function BunTop() {
  const seeds = [[150, 30, -20], [182, 18, 10], [214, 14, -8], [246, 22, 22], [270, 42, -30], [130, 54, 30], [168, 44, -12], [204, 38, 16], [236, 46, -20], [262, 62, 8]];
  return (
    <g>
      <path d="M76 92 C76 28 138 0 200 0 C262 0 324 28 324 92 Z" fill="url(#bs-bunTop)" />
      <ellipse cx="160" cy="28" rx="44" ry="12" fill="#fff" opacity="0.18" transform="rotate(-14 160 28)" />
      <g fill="#fff1cf" opacity="0.92">
        {seeds.map(([x, y, r], i) => (
          <ellipse key={i} cx={x} cy={y} rx="6" ry="2.6" transform={`rotate(${r} ${x} ${y})`} />
        ))}
      </g>
    </g>
  );
}

export function BurgerStack({ base, extras, exploded = false, className = "" }: { base: string; extras: Layer[]; exploded?: boolean; className?: string }) {
  const layers = [
    ...(baseLayers[base] ?? ["patty"]).map((t, i) => ({ t, key: `${base}-b${i}`, extra: false })),
    ...extras.map((t, i) => ({ t, key: `x${i}-${t}`, extra: true })),
  ];

  const VIEW_H = 400;
  const BOTTOM_BUN = 34;
  const TOP_BUN = 92;
  const gap = exploded ? 16 : 0;
  const overlap = 0.25;

  // posição de cada camada medida a partir da base
  let y = BOTTOM_BUN - 4 + gap;
  const placed = layers.map((l) => {
    const h = H[l.t];
    const pos = y;
    y += h * (1 - overlap) + gap;
    return { ...l, pos, h };
  });
  const stackTop = y + 4;
  const total = stackTop + TOP_BUN;
  const scale = Math.min(1, (VIEW_H - 40) / total);
  const groundY = VIEW_H - (VIEW_H - total * scale) / 2 - 12;

  return (
    <svg viewBox={`0 0 400 ${VIEW_H}`} className={className} role="img" aria-label="Montagem do seu hambúrguer">
      <defs>
        <linearGradient id="bs-bunTop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f6b862" />
          <stop offset="100%" stopColor="#c0712a" />
        </linearGradient>
        <linearGradient id="bs-bunLow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e9a250" />
          <stop offset="100%" stopColor="#a75d22" />
        </linearGradient>
        <linearGradient id="bs-patty" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5a2c14" />
          <stop offset="100%" stopColor="#2b140a" />
        </linearGradient>
        <radialGradient id="bs-glow" cx="50%" cy="60%" r="50%">
          <stop offset="0%" stopColor="#f5b51b" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#f5b51b" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="200" cy={VIEW_H / 2 + 40} r="240" fill="url(#bs-glow)" />
      <ellipse cx="200" cy={groundY + 6} rx={150 * scale} ry="12" fill="#000" opacity="0.5" />

      <g className="bs-scale" style={{ transform: `translate(200px, ${groundY}px) scale(${scale}) translate(-200px, 0)` }}>
        {/* pão de baixo */}
        <g style={{ transform: `translateY(${-BOTTOM_BUN}px)` }}>
          <path d="M82 0 h236 a10 10 0 0 1 10 10 v4 a18 18 0 0 1 -18 18 h-220 a18 18 0 0 1 -18 -18 v-4 a10 10 0 0 1 10 -10z" fill="url(#bs-bunLow)" />
        </g>
        {placed.map((l, i) => (
          <g key={l.key} className="bs-layer" style={{ transform: `translateY(${-(l.pos + l.h)}px)` }}>
            <g className="bs-drop" style={{ animationDelay: l.extra ? "0ms" : `${i * 70}ms` }}>
              <LayerArt type={l.t} />
            </g>
          </g>
        ))}
        {/* pão de cima */}
        <g className="bs-layer" style={{ transform: `translateY(${-(stackTop + TOP_BUN)}px)` }}>
          <g key={base} className="bs-drop" style={{ animationDelay: `${placed.length * 70}ms` }}>
            <BunTop />
          </g>
        </g>
      </g>
    </svg>
  );
}
