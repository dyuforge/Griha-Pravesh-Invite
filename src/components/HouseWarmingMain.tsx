import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, ExternalLink, Flame, Heart, MapPin, RotateCcw, Sparkles, Utensils, Volume2, VolumeX, X } from 'lucide-react';
import { HOUSE_WARMING_DATA } from '../data/houseWarmingData';
import { MarigoldToran, SacredKalash, TraditionalHomeIllustration } from './SacredMotifs';
import { bellEngine } from '../utils/bellEngine';

interface HouseWarmingMainProps {
  onReplayCover: () => void;
}

export function HouseWarmingMain({ onReplayCover }: HouseWarmingMainProps) {
  const [muted, setMuted] = useState(bellEngine.isMuted());
  const [selectedPhoto, setSelectedPhoto] = useState<{ url: string; caption: string } | null>(null);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const target = new Date('2026-12-27T09:00:00+05:30').getTime();
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    bellEngine.setMuted(next);
    if (!next) bellEngine.playTempleBell();
  };

  const getIcon = (name: 'flame' | 'sparkles' | 'utensils') => {
    if (name === 'flame') return <Flame className="w-6 h-6 text-[#9A3412]" />;
    if (name === 'sparkles') return <Sparkles className="w-6 h-6 text-[#15803D]" />;
    return <Utensils className="w-6 h-6 text-[#B45309]" />;
  };

  return (
    <div className="relative min-h-screen w-full bg-[#FFF9EE] text-[#4A1C0B] overflow-x-hidden">
      <button
        onClick={toggleMute}
        aria-label="Toggle sound"
        className="fixed bottom-5 right-5 z-40 rounded-full border-2 border-[#D97706] bg-[#FFFDF8] p-3 text-[#9A3412] shadow-lg hover:scale-105 transition"
      >
        {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
      </button>

      {/* 1. HERO WITH ARCHITECTURAL HOME ILLUSTRATION & WARM IVORY/TERRACOTTA */}
      <section className="relative pt-2 pb-16 px-4 bg-gradient-to-b from-[#FEF3C7]/60 via-[#FFF9EE] to-[#FFF9EE] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{ backgroundImage: `url(${HOUSE_WARMING_DATA.backgrounds.hero})` }}
        />
        <MarigoldToran />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 max-w-3xl mx-auto mt-6 rounded-3xl border-2 border-[#D97706]/50 bg-[#FFFDF8]/92 backdrop-blur-md p-7 sm:p-12 text-center shadow-[0_20px_60px_rgba(124,45,18,0.1)]"
        >
          <div className="flex justify-center mb-3">
            <TraditionalHomeIllustration className="w-56 sm:w-64 h-32" />
          </div>

          <p className="text-xs uppercase tracking-[0.26em] text-[#15803D] font-semibold">
            Welcome To {HOUSE_WARMING_DATA.homeName}
          </p>

          <h1 className="font-script text-6xl sm:text-7xl text-[#9A3412] mt-2 leading-none">
            {HOUSE_WARMING_DATA.ceremonyTitle}
          </h1>
          <p className="font-display text-lg sm:text-xl tracking-[0.18em] uppercase text-[#4A1C0B] mt-2">
            {HOUSE_WARMING_DATA.hosts}
          </p>

          <div className="mx-auto my-6 w-40 h-48 sm:w-44 sm:h-52 arch-frame p-1.5 bg-gradient-to-b from-[#F59E0B] via-[#D97706] to-[#9A3412] shadow-lg">
            <img
              src={HOUSE_WARMING_DATA.featuredImage}
              alt={HOUSE_WARMING_DATA.hosts}
              className="w-full h-full object-cover arch-frame"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D97706]/45 bg-[#FEF3C7]/70 px-4 py-2 font-medium text-[#7C2D12]">
              <Calendar className="w-4 h-4 text-[#B45309]" />
              {HOUSE_WARMING_DATA.date} · {HOUSE_WARMING_DATA.time}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#15803D]/40 bg-[#DCFCE7]/70 px-4 py-2 font-medium text-[#14532D]">
              <MapPin className="w-4 h-4 text-[#15803D]" />
              {HOUSE_WARMING_DATA.venue}, {HOUSE_WARMING_DATA.city}
            </span>
          </div>

          {/* Live Pooja Countdown */}
          <div className="grid grid-cols-4 gap-2.5 sm:gap-4 max-w-md mx-auto mt-7">
            {[
              { l: 'Days', v: timeLeft.days },
              { l: 'Hrs', v: timeLeft.hours },
              { l: 'Min', v: timeLeft.minutes },
              { l: 'Sec', v: timeLeft.seconds },
            ].map((b) => (
              <div
                key={b.l}
                className="rounded-2xl border border-[#D97706]/40 bg-[#FFF9EE] py-3 px-2 shadow-sm"
              >
                <div className="font-display text-2xl sm:text-3xl text-[#9A3412]">
                  {String(b.v).padStart(2, '0')}
                </div>
                <div className="text-[10px] uppercase tracking-wider text-[#15803D] font-semibold">
                  {b.l}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 2. POOJA & CEREMONY SCHEDULE */}
      <section className="relative py-14 px-4 bg-[#9A3412] text-[#FFF9EE] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{ backgroundImage: `url(${HOUSE_WARMING_DATA.backgrounds.rituals})` }}
        />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-8">
            <SacredKalash className="w-10 h-10" />
            <h2 className="font-display text-2xl sm:text-3xl text-[#FDE68A] tracking-wider uppercase">
              Auspicious Moments
            </h2>
            <SacredKalash className="w-10 h-10" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {HOUSE_WARMING_DATA.rituals.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="rounded-2xl border border-[#FDE68A]/45 bg-[#FFFDF8] text-[#4A1C0B] p-6 flex flex-col items-center gap-2.5 shadow-lg"
              >
                <div className="w-12 h-12 rounded-full bg-[#FEF3C7] border border-[#D97706]/40 flex items-center justify-center">
                  {getIcon(item.icon)}
                </div>
                <h3 className="font-display text-base font-bold text-[#7C2D12]">{item.title}</h3>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#15803D]">
                  {item.time}
                </p>
                <p className="text-xs text-[#5C2B1A] leading-relaxed mt-1">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WARMTH & BLESSINGS GALLERY */}
      <section className="relative py-16 px-4 bg-[#FFF9EE] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: `url(${HOUSE_WARMING_DATA.backgrounds.gallery})` }}
        />

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <h2 className="font-display text-2xl sm:text-3xl text-[#9A3412] tracking-wider uppercase mb-10">
            Warmth &amp; Blessings
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {HOUSE_WARMING_DATA.gallery.map((photo, idx) => (
              <motion.button
                type="button"
                key={photo.caption}
                onClick={() => setSelectedPhoto(photo)}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.07 }}
                className="group text-center rounded-2xl bg-[#FFFDF8] p-2.5 border border-[#D97706]/45 shadow-md hover:-translate-y-1 transition"
              >
                <div className="aspect-[3/4] arch-frame overflow-hidden">
                  <img
                    src={photo.url}
                    alt={photo.caption}
                    loading="lazy"
                    className="w-full h-full object-cover arch-frame group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <p className="mt-2.5 mb-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#7C2D12]">
                  {photo.caption}
                </p>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. VENUE DIRECTIONS & FOOTER (STATIC ONLY) */}
      <section className="py-12 px-4 bg-[#FEF3C7]/45 text-center">
        <div className="max-w-xl mx-auto rounded-3xl border-2 border-[#D97706]/50 bg-[#FFFDF8] p-8 shadow-sm">
          <p className="text-xs uppercase tracking-[0.22em] text-[#15803D] font-semibold">
            Our New Home
          </p>
          <h3 className="font-display text-xl text-[#9A3412] mt-1">
            {HOUSE_WARMING_DATA.homeName} · {HOUSE_WARMING_DATA.venue}
          </h3>
          <p className="text-sm text-[#7C2D12] mt-1">
            {HOUSE_WARMING_DATA.city} · {HOUSE_WARMING_DATA.date}
          </p>
          <a
            href={HOUSE_WARMING_DATA.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#15803D] px-7 py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-white shadow hover:bg-[#166534] transition"
          >
            <MapPin className="w-4 h-4" />
            Google Maps Directions
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      <footer className="bg-[#4A1C0B] text-[#FFF9EE] py-10 px-4 text-center">
        <p className="font-script text-4xl text-[#FDE68A]">Bless Our New Home</p>
        <p className="text-xs uppercase tracking-[0.22em] text-[#FFF9EE]/80 mt-2">
          {HOUSE_WARMING_DATA.hosts}
        </p>

        <button
          type="button"
          onClick={onReplayCover}
          className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#FDE68A]/40 px-5 py-2 text-xs uppercase tracking-wider text-[#FDE68A] hover:bg-white/10 transition"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Replay Invite
        </button>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#FFF9EE]/65">
          <span className="inline-flex items-center gap-1.5">
            Crafted with <Heart className="w-3 h-3 text-[#F59E0B] fill-[#F59E0B]" />
          </span>
          <a
            href="https://github.com/dyuforge"
            target="_blank"
            rel="noreferrer"
            className="text-[#FDE68A] hover:underline font-semibold"
          >
            DYUFORGE
          </a>
          <span>·</span>
          <a href="tel:+918088387310" className="text-[#FDE68A] hover:underline">
            8088387310
          </a>
        </div>
      </footer>

      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md w-full rounded-3xl bg-[#FFFDF8] p-4 text-center shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-3 right-3 rounded-full bg-[#FEF3C7] p-1.5 text-[#9A3412]"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={selectedPhoto.url}
                alt={selectedPhoto.caption}
                className="w-full max-h-[70vh] object-contain rounded-2xl"
              />
              <p className="font-display text-lg text-[#9A3412] mt-3">
                {selectedPhoto.caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
