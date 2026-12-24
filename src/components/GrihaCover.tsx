import { motion } from 'framer-motion';
import { Home } from 'lucide-react';
import { HOUSE_WARMING_DATA } from '../data/houseWarmingData';
import { MarigoldToran, SacredKalash } from './SacredMotifs';

interface GrihaCoverProps {
  onOpen: () => void;
}

export function GrihaCover({ onOpen }: GrihaCoverProps) {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden px-4 py-10 bg-[#FFF9EE]">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-25"
        style={{ backgroundImage: `url(${HOUSE_WARMING_DATA.backgrounds.cover})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#FFF9EE]/90 via-[#FEF3C7]/75 to-[#FFF9EE]/95" />

      <div className="absolute top-0 left-0 right-0 z-10">
        <MarigoldToran />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 max-w-md w-full rounded-3xl border-2 border-[#D97706]/55 bg-[#FFFDF8]/95 backdrop-blur-md p-8 text-center shadow-[0_24px_64px_rgba(124,45,18,0.16)]"
      >
        <div className="flex justify-center mb-3">
          <SacredKalash className="w-16 h-16" />
        </div>

        <p className="text-xs uppercase tracking-[0.26em] text-[#15803D] font-semibold mb-2">
          Shubh Invitation
        </p>

        <h1 className="font-script text-5xl sm:text-6xl text-[#9A3412] leading-tight">
          {HOUSE_WARMING_DATA.ceremonyTitle}
        </h1>
        <p className="font-display text-sm sm:text-base tracking-[0.18em] text-[#4A1C0B] uppercase mt-2">
          {HOUSE_WARMING_DATA.hosts}
        </p>

        <div className="mx-auto my-5 w-36 h-44 arch-frame p-1.5 bg-gradient-to-b from-[#F59E0B] via-[#D97706] to-[#9A3412] shadow-md">
          <img
            src={HOUSE_WARMING_DATA.featuredImage}
            alt="New Home Blessings"
            className="w-full h-full object-cover arch-frame"
          />
        </div>

        <p className="text-sm text-[#7C2D12] font-medium mb-7">
          {HOUSE_WARMING_DATA.date} · {HOUSE_WARMING_DATA.city}
        </p>

        <button
          onClick={onOpen}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#9A3412] px-8 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#FFF9EE] shadow-lg hover:bg-[#7C2D12] hover:scale-105 active:scale-95 transition"
        >
          <Home className="w-4 h-4 text-[#FDE68A]" />
          Open Invitation
        </button>
      </motion.div>
    </div>
  );
}
