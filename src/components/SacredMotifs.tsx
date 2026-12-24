export function MarigoldToran() {
  const loops = [0, 1, 2, 3, 4, 5];
  return (
    <div className="w-full overflow-hidden pointer-events-none select-none">
      <svg viewBox="0 0 1200 96" className="w-full h-14 sm:h-20 drop-shadow-sm" preserveAspectRatio="none">
        {loops.map((i) => {
          const x0 = i * 200;
          const xMid = x0 + 100;
          const x1 = x0 + 200;
          return (
            <g key={i}>
              <path
                d={`M ${x0} 0 Q ${xMid} 64 ${x1} 0`}
                fill="none"
                stroke="#D97706"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              {[0.25, 0.5, 0.75].map((t, idx) => {
                const lx = x0 + t * 200;
                const ly = t === 0.5 ? 34 : 24;
                return (
                  <path
                    key={idx}
                    d={`M ${lx} ${ly} Q ${lx - 8} ${ly + 15} ${lx} ${ly + 26} Q ${lx + 8} ${ly + 15} ${lx} ${ly} Z`}
                    fill="#15803D"
                    stroke="#86EFAC"
                    strokeWidth="0.7"
                  />
                );
              })}
              <circle cx={x0 + 50} cy={20} r={8.5} fill="#EA580C" stroke="#FEF3C7" strokeWidth="1.4" />
              <circle cx={xMid} cy={33} r={10.5} fill="#F59E0B" stroke="#FEF3C7" strokeWidth="1.4" />
              <circle cx={x0 + 150} cy={20} r={8.5} fill="#EA580C" stroke="#FEF3C7" strokeWidth="1.4" />
              <circle cx={xMid} cy={58} r={4.5} fill="#FDE68A" />
              <line x1={xMid} y1={43} x2={xMid} y2={54} stroke="#D97706" strokeWidth="1.4" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function SacredKalash({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none">
      <path d="M50 28 Q32 14 26 26 Q38 30 50 32 Z" fill="#15803D" stroke="#86EFAC" strokeWidth="1" />
      <path d="M50 28 Q68 14 74 26 Q62 30 50 32 Z" fill="#15803D" stroke="#86EFAC" strokeWidth="1" />
      <circle cx="50" cy="28" r="10.5" fill="#7C2D12" stroke="#D97706" strokeWidth="1.5" />
      <path
        d="M34 38 Q24 58 34 78 Q50 86 66 78 Q76 58 66 38 Z"
        fill="#D97706"
        fillOpacity="0.88"
        stroke="#9A3412"
        strokeWidth="1.6"
      />
      <rect x="33" y="34" width="34" height="6" rx="3" fill="#FDE68A" stroke="#B45309" strokeWidth="1" />
      <path d="M40 78 L60 78 L63 85 L37 85 Z" fill="#9A3412" />
    </svg>
  );
}

export function TraditionalHomeIllustration({ className = 'w-64 h-36' }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 150" className={className} fill="none">
      {/* Ground & Rangoli courtyard */}
      <ellipse cx="140" cy="138" rx="120" ry="7" fill="#D97706" fillOpacity="0.22" />
      {/* Terracotta Sloped Roof */}
      <polygon points="140,18 32,70 248,70" fill="#9A3412" stroke="#7C2D12" strokeWidth="2" />
      <polygon points="140,26 52,66 228,66" fill="#C2410C" opacity="0.55" />
      {/* Kalash Finial on Roof */}
      <circle cx="140" cy="13" r="4.5" fill="#F59E0B" />
      {/* Warm Ivory Walls */}
      <rect x="52" y="70" width="176" height="64" fill="#FFFDF8" stroke="#9A3412" strokeWidth="2" />
      {/* Carved Wooden Pillars */}
      {[72, 102, 178, 208].map((px) => (
        <rect key={px} x={px} y="70" width="8" height="64" fill="#7C2D12" rx="1.5" />
      ))}
      {/* Arched Main Door */}
      <path d="M122 134 L122 95 Q140 78 158 95 L158 134 Z" fill="#7C2D12" stroke="#D97706" strokeWidth="2" />
      {/* Mango Leaf Toran over Door */}
      <path d="M122 92 Q140 100 158 92" stroke="#15803D" strokeWidth="3" fill="none" />
      {/* Lit Brass Diyas on Steps */}
      <circle cx="114" cy="130" r="3" fill="#F59E0B" />
      <circle cx="166" cy="130" r="3" fill="#F59E0B" />
    </svg>
  );
}
