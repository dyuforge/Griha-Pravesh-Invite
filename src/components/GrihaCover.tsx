import { motion } from 'framer-motion';
import { Home } from 'lucide-react';
import { HOUSE_WARMING_DATA } from '../data/houseWarmingData';
import { MarigoldToran, SacredKalash } from './SacredMotifs';

interface GrihaCoverProps {
  onOpen: () => void;
}

export function GrihaCover({ onOpen }: GrihaCoverProps) {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden px-4 py-10">
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: `url(${HOUSE_WARMING_DATA.backgrounds.cover})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#1E0806]/85 via-[#2E0E0A]/80 to-[#1A0604]/95" />

      <div className="absolute top-0 left-0 right-0 z-10">
        <MarigoldToran />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 max-w-md w-full rounded-3xl border border-[#F59E0B]/45 bg-[#2A0D0A]/80 backdrop-blur-md p-8 text-center shadow-[0_24px_80px_rgba(0,0,0,0.7)]"
      >
        <div className="flex justify-center mb-3">
          <SacredKalash className="w-16 h-16" />
        </div>

        <p className="text-xs uppercase tracking-[0.28em] text-[#FDE68A] mb-2">
          Shubh Invitation
        </p>

        <h1 className="font-script text-5xl sm:text-6xl text-gold-gradient leading-tight">
          {HOUSE_WARMING_DATA.ceremonyTitle}
        </h1>
        <p className="font-display text-sm sm:text-base tracking-[0.2em] text-[#FFFBF2]/90 uppercase mt-2">
          {HOUSE_WARMING_DATA.hosts}
        </p>

        <div className="mx-auto my-5 w-36 h-44 arch-frame p-1 bg-gradient-to-b from-[#FDE68A] via-[#F59E0B] to-[#B45309] shadow-lg">
          <img
            src={HOUSE_WARMING_DATA.featuredImage}
            alt="New Home Blessings"
            className="w-full h-full object-cover arch-frame"
          />
        </div>

        <p className="text-sm text-[#FDE68A]/85 mb-7">
          {HOUSE_WARMING_DATA.date} · {HOUSE_WARMING_DATA.city}
        </p>

        <button
          onClick={onOpen}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F59E0B] via-[#FBBF24] to-[#F59E0B] px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.18em] text-[#240B08] shadow-[0_0_30px_rgba(245,158,11,0.45)] hover:scale-105 active:scale-95 transition-transform"
        >
          <Home className="w-4 h-4" />
          Open Invitation
        </button>
      </motion.div>
    </div>
  );
}
