"use client";

/**
 * Copo de açaí ilustrado e animado: o açaí enche o copo com ondas,
 * e cada cobertura cai por cima quando é escolhida.
 */
export function AcaiCup({ size, toppings, className = "" }: { size: "300" | "500"; toppings: Record<string, number>; className?: string }) {
  const big = size === "500";
  const powder = toppings["leite-po"] ?? 0;
  const milk = toppings["leite-condensado"] ?? 0;
  const malt = toppings["ovomaltine"] ?? 0;

  // copo: topo largo, base estreita
  const top = big ? 96 : 150;
  const bottom = 430;
  const cup = `M${big ? 98 : 112} ${top} L${big ? 302 : 288} ${top} L${big ? 272 : 262} ${bottom} Q200 ${bottom + 12} ${big ? 128 : 138} ${bottom} Z`;

  return (
    <svg viewBox="0 0 400 480" className={className} role="img" aria-label={`Copo de açaí de ${size}ml`}>
      <defs>
        <clipPath id="acai-clip">
          <path d={cup} style={{ transition: "d .6s cubic-bezier(.34,1.56,.64,1)" }} />
        </clipPath>
        <linearGradient id="acai-fill" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1c0521" />
          <stop offset="45%" stopColor="#3d0c45" />
          <stop offset="100%" stopColor="#160418" />
        </linearGradient>
        <radialGradient id="acai-glow" cx="50%" cy="55%" r="55%">
          <stop offset="0%" stopColor="#d07ae6" stopOpacity="0.6" />
          <stop offset="60%" stopColor="#9a3cb8" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#9a3cb8" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="200" cy="260" r="188" fill="url(#acai-glow)" />
      <ellipse cx="200" cy="446" rx="110" ry="12" fill="#000" opacity="0.5" />

      {/* conteúdo do copo */}
      <g clipPath="url(#acai-clip)">
        <rect x="80" y="80" width="240" height="380" fill="#2a0830" />
        {/* açaí enchendo, com onda */}
        <g className="acai-rise">
          <g style={{ transform: `translateY(${top - 6}px)`, transition: "transform .6s cubic-bezier(.34,1.56,.64,1)" }}>
            <path className="acai-wave" d="M0 0 q25 -12 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 V500 H0z" fill="url(#acai-fill)" />
          </g>
        </g>
        {/* faixas de creme marmorizado */}
        <g className="acai-rise" fill="#f3e3c3">
          {/* creme marmorizado, como no copo de verdade */}
          <path d={`M80 ${bottom - 64} q50 -34 100 -10 q60 28 140 -16 V${bottom + 30} H80z`} />
          <path d={`M110 ${bottom - 120} q30 -18 60 6 q30 22 70 -4`} stroke="#f3e3c3" strokeWidth="7" fill="none" strokeLinecap="round" opacity="0.7" />
        </g>
      </g>

      {/* plástico do copo */}
      <path d={cup} fill="none" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="3" style={{ transition: "d .6s cubic-bezier(.34,1.56,.64,1)" }} />
      <path d={`M${big ? 116 : 128} ${top + 20} L${big ? 138 : 146} ${bottom - 20}`} stroke="#fff" strokeOpacity="0.25" strokeWidth="6" strokeLinecap="round" />
      <rect x={big ? 92 : 106} y={top - 8} width={big ? 216 : 188} height="12" rx="6" fill="#fff" opacity="0.4" style={{ transition: "all .6s cubic-bezier(.34,1.56,.64,1)" }} />

      {/* selo Fire Burger */}
      <g style={{ transform: `translate(200px, ${big ? 270 : 300}px)`, transition: "transform .6s" }}>
        <rect x="-46" y="-34" width="92" height="68" rx="8" fill="#171717" opacity="0.85" />
        <path d="M0 -24 c6 6 9 11 6 17 c4 -1 5 -5 4 -8 c5 5 5 14 -3 18 h-14 c-8 -4 -8 -13 -2 -18 c0 4 1 6 3 7 c-2 -6 0 -11 6 -16z" fill="#f5b51b" />
        <text x="0" y="22" textAnchor="middle" fontFamily="Anton, Impact, sans-serif" fontSize="13" fill="#fff" letterSpacing="1">FIRE BURGER</text>
      </g>

      {/* coberturas */}
      <g style={{ transform: `translateY(${top - 10}px)`, transition: "transform .6s cubic-bezier(.34,1.56,.64,1)" }}>
        {/* leite em pó: montinho branco que cresce + grãos caindo */}
        {powder > 0 && (
          <g key={`p${powder}`}>
            <ellipse cx="200" cy="0" rx={40 + powder * 18} ry={8 + powder * 4} fill="#fffaf0" className="top-grow" />
            {Array.from({ length: 14 }, (_, i) => (
              <circle key={i} cx={150 + ((i * 37) % 100)} cy={-10} r="3" fill="#fffaf0" className="top-fall" style={{ animationDelay: `${i * 40}ms` }} />
            ))}
          </g>
        )}
        {/* ovomaltine: farelos marrons */}
        {malt > 0 && (
          <g key={`m${malt}`}>
            {Array.from({ length: 10 + malt * 8 }, (_, i) => (
              <rect
                key={i}
                x={130 + ((i * 53) % 140)}
                y={-6 - ((i * 7) % 12)}
                width={5 + (i % 3) * 2}
                height={4 + (i % 2) * 2}
                rx="1.5"
                fill={i % 2 ? "#7a4a1e" : "#a86b2d"}
                className="top-fall"
                style={{ animationDelay: `${i * 30}ms` }}
              />
            ))}
          </g>
        )}
        {/* leite condensado: fio que se desenha e escorre */}
        {milk > 0 && (
          <g key={`c${milk}`} fill="none" stroke="#fff4d6" strokeLinecap="round">
            <path className="drizzle" d="M120 -4 q20 -14 40 0 t40 0 t40 0 t40 0" strokeWidth={5 + milk * 2} />
            <path className="drizzle" style={{ animationDelay: "250ms" }} d="M140 -12 q30 10 60 0 t60 0" strokeWidth={4 + milk} />
            <path className="drip" d="M168 0 v26" strokeWidth="5" />
            <path className="drip" style={{ animationDelay: "500ms" }} d="M232 0 v36" strokeWidth="5" />
          </g>
        )}
      </g>
    </svg>
  );
}
