export function MarigoldToran() {
  const loops = [0, 1, 2, 3, 4, 5];
  return (
    <div className="w-full overflow-hidden pointer-events-none select-none">
      <svg viewBox="0 0 1200 100" className="w-full h-14 sm:h-20 drop-shadow-[0_6px_12px_rgba(0,0,0,0.5)]" preserveAspectRatio="none">
        {loops.map((i) => {
          const x0 = i * 200;
          const xMid = x0 + 100;
          const x1 = x0 + 200;
          return (
            <g key={i}>
              <path
                d={`M ${x0} 0 Q ${xMid} 68 ${x1} 0`}
                fill="none"
                stroke="#F59E0B"
                strokeWidth="5"
                strokeLinecap="round"
              />
              {[0.25, 0.5, 0.75].map((t, idx) => {
                const lx = x0 + t * 200;
                const ly = t === 0.5 ? 36 : 26;
                return (
                  <path
                    key={idx}
                    d={`M ${lx} ${ly} Q ${lx - 8} ${ly + 16} ${lx} ${ly + 28} Q ${lx + 8} ${ly + 16} ${lx} ${ly} Z`}
                    fill="#15803D"
                    stroke="#4ADE80"
                    strokeWidth="0.7"
                  />
                );
              })}
              <circle cx={x0 + 50} cy={22} r={9} fill="#EA580C" stroke="#FDE68A" strokeWidth="1.5" />
              <circle cx={xMid} cy={35} r={11} fill="#F59E0B" stroke="#FEF3C7" strokeWidth="1.5" />
              <circle cx={x0 + 150} cy={22} r={9} fill="#EA580C" stroke="#FDE68A" strokeWidth="1.5" />
              <circle cx={xMid} cy={62} r={5} fill="#FDE68A" />
              <line x1={xMid} y1={46} x2={xMid} y2={58} stroke="#FCD34D" strokeWidth="1.5" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function SacredKalash({ className = 'w-16 h-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none">
      {/* Mango leaves */}
      <path d="M50 28 Q32 14 26 26 Q38 30 50 32 Z" fill="#16A34A" stroke="#86EFAC" strokeWidth="1" />
      <path d="M50 28 Q68 14 74 26 Q62 30 50 32 Z" fill="#16A34A" stroke="#86EFAC" strokeWidth="1" />
      {/* Coconut */}
      <circle cx="50" cy="28" r="11" fill="#78350F" stroke="#F59E0B" strokeWidth="1.5" />
      {/* Brass pot */}
      <path
        d="M34 38 Q24 58 34 78 Q50 86 66 78 Q76 58 66 38 Z"
        fill="url(#kalashGrad)"
        stroke="#FDE68A"
        strokeWidth="1.8"
      />
      <rect x="33" y="34" width="34" height="6" rx="3" fill="#FDE68A" />
      <path d="M40 78 L60 78 L63 85 L37 85 Z" fill="#B45309" stroke="#FDE68A" strokeWidth="1" />
      <defs>
        <linearGradient id="kalashGrad" x1="30" y1="38" x2="70" y2="80" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FDE68A" />
          <stop offset="0.5" stopColor="#D97706" />
          <stop offset="1" stopColor="#92400E" />
        </linearGradient>
      </defs>
    </svg>
  );
}
