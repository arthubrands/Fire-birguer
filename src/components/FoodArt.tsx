import type { Illustration } from "@/data/menu";

/**
 * Ilustrações vetoriais da marca. Aparecem enquanto a foto carrega
 * e substituem a foto caso ela não esteja disponível.
 */

function Seeds() {
  const seeds = [
    [150, 100, -20], [182, 84, 10], [214, 80, -8], [246, 90, 22], [270, 112, -30],
    [130, 128, 30], [168, 116, -12], [204, 108, 16], [236, 118, -20], [264, 136, 8],
  ];
  return (
    <g fill="#fff1cf" opacity="0.92">
      {seeds.map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx="6" ry="2.6" transform={`rotate(${r} ${x} ${y})`} />
      ))}
    </g>
  );
}

function Burger({ double = false }: { double?: boolean }) {
  const lift = double ? 40 : 0;
  return (
    <g>
      <ellipse cx="200" cy="262" rx="140" ry="12" fill="#000" opacity="0.45" />
      {/* pão de baixo */}
      <path d="M82 222 h236 a10 10 0 0 1 10 10 v4 a18 18 0 0 1 -18 18 h-220 a18 18 0 0 1 -18 -18 v-4 a10 10 0 0 1 10 -10z" fill="url(#bunLow)" />
      {/* carne(s) */}
      {double && (
        <g>
          <rect x="70" y="186" width="260" height="36" rx="18" fill="url(#patty)" />
          <path d="M84 196 q60 -6 116 0 t116 0" stroke="#7a3d1c" strokeWidth="3" fill="none" opacity="0.7" />
          <path d="M68 180 H332 V190 H306 l-8 22 -8 -22 H236 l-8 26 -8 -26 H150 l-8 18 -8 -18 H68z" fill="#f5b51b" />
        </g>
      )}
      <rect x="70" y={186 - lift} width="260" height="36" rx="18" fill="url(#patty)" />
      <path d={`M84 ${196 - lift} q60 -6 116 0 t116 0`} stroke="#7a3d1c" strokeWidth="3" fill="none" opacity="0.7" />
      {/* queijo */}
      <path
        d={`M68 ${180 - lift} H332 V${190 - lift} H306 l-8 22 -8 -22 H236 l-8 26 -8 -26 H150 l-8 18 -8 -18 H68z`}
        fill="#f5b51b"
      />
      {/* alface e tomate */}
      <path
        d={`M66 ${178 - lift} q14 -14 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 v-10 H66z`}
        fill="#6fb53f"
      />
      <rect x="84" y={156 - lift} width="232" height="14" rx="7" fill="#d9442b" />
      {/* pão de cima */}
      <g transform={`translate(0 ${-lift})`}>
        <path d="M76 160 C76 92 138 60 200 60 C262 60 324 92 324 160 Z" fill="url(#bunTop)" />
        <ellipse cx="160" cy="92" rx="46" ry="14" fill="#fff" opacity="0.16" transform="rotate(-14 160 92)" />
        <Seeds />
      </g>
    </g>
  );
}

function Fries() {
  const sticks = [
    [150, 70, -12], [172, 52, -5], [194, 46, 2], [216, 56, 8], [238, 66, 14],
    [162, 84, -8], [206, 74, 4], [228, 86, 10], [184, 80, -2],
  ];
  return (
    <g>
      <ellipse cx="200" cy="262" rx="100" ry="10" fill="#000" opacity="0.45" />
      {sticks.map(([x, y, r], i) => (
        <rect key={i} x={x - 9} y={y} width="18" height="120" rx="4" fill="#f7cf5e" stroke="#d99a05" strokeWidth="2"
          transform={`rotate(${r} ${x} ${y + 120})`} />
      ))}
      <path d="M124 134 H276 L258 258 H142 Z" fill="#e2541b" />
      <path d="M124 134 H276 L272 160 Q200 176 128 160 Z" fill="#c8431a" />
      <circle cx="200" cy="208" r="26" fill="#171717" />
      <path d="M200 188 c10 10 14 18 6 28 c8 -2 10 -10 8 -16 c8 8 8 22 -6 28 h-16 c-14 -6 -14 -20 -4 -30 c0 6 2 10 6 12 c-4 -8 0 -16 6 -22z" fill="#f5b51b" />
    </g>
  );
}

function Drink() {
  return (
    <g>
      <ellipse cx="200" cy="262" rx="70" ry="9" fill="#000" opacity="0.45" />
      <rect x="158" y="70" width="84" height="190" rx="14" fill="url(#can)" />
      <ellipse cx="200" cy="74" rx="40" ry="8" fill="#9a9a9a" />
      <ellipse cx="200" cy="72" rx="30" ry="5" fill="#6b6b6b" />
      <rect x="158" y="130" width="84" height="70" fill="#f5b51b" />
      <path d="M200 146 c8 8 12 14 5 22 c6 -2 8 -8 6 -13 c7 7 7 18 -5 23 h-12 c-12 -5 -12 -16 -3 -24 c0 5 2 8 5 10 c-3 -7 0 -13 4 -18z" fill="#171717" />
      <rect x="168" y="80" width="10" height="170" rx="5" fill="#fff" opacity="0.18" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={176 + i * 22} cy={104 + (i % 2) * 8} r="3" fill="#fff" opacity="0.5" />
      ))}
    </g>
  );
}

function Acai() {
  return (
    <g>
      <ellipse cx="200" cy="262" rx="90" ry="10" fill="#000" opacity="0.45" />
      <path d="M118 120 H282 L262 256 H138 Z" fill="url(#cup)" />
      <path d="M112 116 q88 -64 176 0 z" fill="#5a2266" />
      <path d="M132 108 q30 -30 68 -26 q40 4 64 26" stroke="#7c3a8a" strokeWidth="8" fill="none" strokeLinecap="round" />
      {[[150, 104], [176, 92], [222, 94], [248, 106]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="9" fill="#fbe7a1" stroke="#e8c45a" strokeWidth="2" />
      ))}
      {[[164, 112], [200, 100], [236, 112], [188, 112], [212, 114]].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="7" height="5" rx="2" fill="#c98b3a" />
      ))}
      <path d="M200 76 c4 -14 16 -20 26 -18" stroke="#f5b51b" strokeWidth="5" fill="none" strokeLinecap="round" />
      <rect x="138" y="170" width="124" height="34" fill="#171717" opacity="0.55" />
      <text x="200" y="194" textAnchor="middle" fontFamily="Anton, Impact, sans-serif" fontSize="18" fill="#f5b51b" letterSpacing="2">
        AÇAÍ
      </text>
    </g>
  );
}

function Combo() {
  return (
    <g>
      <g transform="translate(-40 40) scale(0.78)">
        <Burger />
      </g>
      <g transform="translate(210 92) scale(0.62)">
        <Fries />
      </g>
      <g transform="translate(250 112) scale(0.55)">
        <Drink />
      </g>
    </g>
  );
}

export function FoodArt({ kind, className = "" }: { kind: Illustration; className?: string }) {
  return (
    <svg viewBox="0 0 400 300" className={className} role="img" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <defs>
        <radialGradient id="glow" cx="50%" cy="55%" r="55%">
          <stop offset="0%" stopColor="#f5b51b" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#f5b51b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="bunTop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f6b862" />
          <stop offset="100%" stopColor="#c0712a" />
        </linearGradient>
        <linearGradient id="bunLow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e9a250" />
          <stop offset="100%" stopColor="#a75d22" />
        </linearGradient>
        <linearGradient id="patty" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5a2c14" />
          <stop offset="100%" stopColor="#2b140a" />
        </linearGradient>
        <linearGradient id="can" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1b1b1b" />
          <stop offset="50%" stopColor="#3a3a3a" />
          <stop offset="100%" stopColor="#141414" />
        </linearGradient>
        <linearGradient id="cup" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3a1342" />
          <stop offset="50%" stopColor="#5e2369" />
          <stop offset="100%" stopColor="#30103a" />
        </linearGradient>
      </defs>
      <circle cx="200" cy="165" r="170" fill="url(#glow)" />
      {kind === "burger" && <Burger />}
      {kind === "double" && (
        <g transform="translate(0 20)">
          <Burger double />
        </g>
      )}
      {kind === "fries" && <Fries />}
      {kind === "drink" && <Drink />}
      {kind === "acai" && <Acai />}
      {kind === "combo" && <Combo />}
    </svg>
  );
}
