import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, CheckCircle2, Flame, MapPin, Sparkles, Utensils, Volume2, VolumeX, X } from 'lucide-react';
import { HOUSE_WARMING_DATA } from '../data/houseWarmingData';
import { MarigoldToran, SacredKalash } from './SacredMotifs';
import { bellEngine } from '../utils/bellEngine';

export function HouseWarmingMain() {
  const [muted, setMuted] = useState(bellEngine.isMuted());
  const [rsvpOpen, setRsvpOpen] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [guestCount, setGuestCount] = useState('2');
  const [submitted, setSubmitted] = useState(false);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    bellEngine.setMuted(next);
    if (!next) bellEngine.playTempleBell();
  };

  const handleRsvp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;
    setSubmitted(true);
    bellEngine.playTempleBell();
  };

  const getIcon = (name: 'flame' | 'sparkles' | 'utensils') => {
    if (name === 'flame') return <Flame className="w-6 h-6 text-[#FDE68A]" />;
    if (name === 'sparkles') return <Sparkles className="w-6 h-6 text-[#FDE68A]" />;
    return <Utensils className="w-6 h-6 text-[#FDE68A]" />;
  };

  return (
    <div className="relative min-h-screen w-full text-[#FFFBF2]">
      <button
        onClick={toggleMute}
        aria-label="Toggle sound"
        className="fixed bottom-5 right-5 z-40 rounded-full border border-[#F59E0B]/50 bg-[#2A0D0A]/85 p-3 text-[#FDE68A] backdrop-blur-md shadow-lg hover:scale-105 transition"
      >
        {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
      </button>

      {/* 1. HERO WITH BACKGROUND IMAGE */}
      <section className="relative min-h-[92vh] flex flex-col items-center justify-center px-4 py-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${HOUSE_WARMING_DATA.backgrounds.hero})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1E0806]/80 via-[#2E0E0A]/75 to-[#240B08]" />

        <div className="absolute top-0 left-0 right-0 z-10">
          <MarigoldToran />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 max-w-2xl w-full text-center flex flex-col items-center"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-[#FDE68A] mb-4">
            Welcome To {HOUSE_WARMING_DATA.homeName}
          </p>

          <div className="w-44 h-56 sm:w-52 sm:h-64 arch-frame p-1.5 bg-gradient-to-b from-[#FDE68A] via-[#F59E0B] to-[#B45309] shadow-[0_16px_50px_rgba(245,158,11,0.3)] mb-6">
            <img
              src={HOUSE_WARMING_DATA.featuredImage}
              alt={HOUSE_WARMING_DATA.hosts}
              className="w-full h-full object-cover arch-frame"
            />
          </div>

          <h1 className="font-script text-6xl sm:text-7xl text-gold-gradient leading-none">
            {HOUSE_WARMING_DATA.ceremonyTitle}
          </h1>
          <p className="font-display text-lg sm:text-xl tracking-[0.22em] uppercase text-[#FFFBF2] mt-2">
            {HOUSE_WARMING_DATA.hosts}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/40 bg-[#1E0806]/75 px-4 py-2 backdrop-blur-sm">
              <Calendar className="w-4 h-4 text-[#F59E0B]" />
              {HOUSE_WARMING_DATA.date} · {HOUSE_WARMING_DATA.time}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/40 bg-[#1E0806]/75 px-4 py-2 backdrop-blur-sm">
              <MapPin className="w-4 h-4 text-[#F59E0B]" />
              {HOUSE_WARMING_DATA.venue}, {HOUSE_WARMING_DATA.city}
            </span>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => {
                setSubmitted(false);
                setRsvpOpen(true);
              }}
              className="rounded-full bg-gradient-to-r from-[#F59E0B] to-[#FBBF24] px-7 py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#240B08] shadow-lg hover:scale-105 transition"
            >
              Confirm RSVP
            </button>
            <a
              href={HOUSE_WARMING_DATA.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[#FDE68A]/50 bg-[#1E0806]/60 px-7 py-3 text-xs sm:text-sm font-medium uppercase tracking-[0.18em] text-[#FDE68A] hover:bg-[#1E0806]/90 transition"
            >
              Directions
            </a>
          </div>
        </motion.div>
      </section>

      {/* 2. RITUALS WITH MARIGOLD BACKGROUND */}
      <section className="relative py-16 px-4 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${HOUSE_WARMING_DATA.backgrounds.rituals})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#240B08] via-[#2A0D0A]/85 to-[#240B08]" />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-8">
            <SacredKalash className="w-10 h-10" />
            <h2 className="font-display text-2xl sm:text-3xl text-gold-gradient tracking-wider uppercase">
              Auspicious Moments
            </h2>
            <SacredKalash className="w-10 h-10" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {HOUSE_WARMING_DATA.rituals.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="rounded-2xl border border-[#F59E0B]/35 bg-[#1E0806]/75 backdrop-blur-md p-6 flex flex-col items-center gap-2.5 shadow-lg"
              >
                <div className="w-12 h-12 rounded-full bg-[#F59E0B]/15 border border-[#F59E0B]/40 flex items-center justify-center">
                  {getIcon(item.icon)}
                </div>
                <h3 className="font-display text-base tracking-wide text-[#FFFBF2]">
                  {item.title}
                </h3>
                <p className="text-xs uppercase tracking-[0.2em] text-[#FDE68A]">
                  {item.time}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. GALLERY WITH FESTIVAL LIGHTS BACKGROUND */}
      <section className="relative py-16 px-4 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: `url(${HOUSE_WARMING_DATA.backgrounds.gallery})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#240B08] via-[#1E0806]/90 to-[#1A0604]" />

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <h2 className="font-display text-2xl sm:text-3xl text-gold-gradient tracking-wider uppercase mb-10">
            Warmth &amp; Blessings
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {HOUSE_WARMING_DATA.gallery.map((photo, idx) => (
              <motion.div
                key={photo.caption}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="group"
              >
                <div className="aspect-[3/4] arch-frame p-1 bg-gradient-to-b from-[#FDE68A]/75 to-[#F59E0B]/40 overflow-hidden shadow-xl">
                  <img
                    src={photo.url}
                    alt={photo.caption}
                    loading="lazy"
                    className="w-full h-full object-cover arch-frame group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <p className="mt-2.5 text-xs uppercase tracking-[0.18em] text-[#FDE68A]/90">
                  {photo.caption}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. MINIMAL FOOTER */}
      <footer className="bg-[#1A0604] border-t border-[#F59E0B]/25 py-8 px-4 text-center">
        <p className="font-script text-3xl text-gold-gradient">
          Bless Our New Home
        </p>
        <p className="text-xs uppercase tracking-[0.22em] text-[#FDE68A]/75 mt-2">
          {HOUSE_WARMING_DATA.hosts}
        </p>
      </footer>

      {/* RSVP MODAL */}
      <AnimatePresence>
        {rsvpOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              className="relative w-full max-w-sm rounded-3xl border border-[#F59E0B]/50 bg-[#2A0D0A] p-7 text-center shadow-2xl"
            >
              <button
                onClick={() => setRsvpOpen(false)}
                className="absolute top-4 right-4 text-[#FDE68A]/70 hover:text-[#FDE68A]"
              >
                <X className="w-5 h-5" />
              </button>

              {submitted ? (
                <div className="py-4">
                  <CheckCircle2 className="w-12 h-12 text-[#4ADE80] mx-auto mb-3" />
                  <h3 className="font-display text-xl text-[#FDE68A]">Thank You!</h3>
                  <p className="text-sm text-[#FFFBF2]/85 mt-2">
                    We look forward to welcoming you.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleRsvp} className="space-y-4">
                  <h3 className="font-display text-xl text-gold-gradient uppercase tracking-wider">
                    RSVP
                  </h3>
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full rounded-xl border border-[#F59E0B]/40 bg-[#1E0806] px-4 py-2.5 text-sm text-[#FFFBF2] placeholder:text-[#FFFBF2]/45 focus:outline-none focus:border-[#F59E0B]"
                  />
                  <select
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    className="w-full rounded-xl border border-[#F59E0B]/40 bg-[#1E0806] px-4 py-2.5 text-sm text-[#FFFBF2] focus:outline-none focus:border-[#F59E0B]"
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4+ Guests</option>
                  </select>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-gradient-to-r from-[#F59E0B] to-[#FBBF24] py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#240B08]"
                  >
                    Confirm
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
