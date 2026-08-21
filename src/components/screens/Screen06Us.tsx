import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

interface Screen06UsProps {
  onComplete?: () => void;
}

export const Screen06Us: React.FC<Screen06UsProps> = ({ onComplete }) => {
  const [tapIndex, setTapIndex] = useState<number>(0);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  const phrases = [
    "Tap the heart to uncover what you are to me...",
    "You became my person.",
    "My comfort.",
    "My home.",
    "My favorite human.",
    "My wife. ❤️"
  ];

  const handleHeartClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    // Visual ripple effect at click coordinates
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setRipples((prev) => [...prev.slice(-4), { id: Date.now(), x, y }]);

    if (tapIndex < phrases.length - 1) {
      const nextIdx = tapIndex + 1;
      setTapIndex(nextIdx);
      if (nextIdx === phrases.length - 1 && onComplete) {
        setTimeout(onComplete, 2500);
      }
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 text-center select-none overflow-hidden">
      <div className="w-full max-w-2xl mx-auto space-y-10 z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-5xl sm:text-7xl font-serif-title font-bold text-[#eae3d9] tracking-wider">
            US
          </h2>
          <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto mt-4"></div>
        </motion.div>

        {/* Central Interactive Heart Object */}
        <div className="relative flex flex-col items-center justify-center py-6">
          <motion.button
            onClick={handleHeartClick}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            className="relative p-8 rounded-full bg-gradient-to-br from-[#1c141d] to-[#121218] border border-[#d4af37]/40 shadow-[0_0_50px_rgba(212,175,55,0.25)] group transition-all duration-500 focus:outline-none"
          >
            {/* Visual Ripples */}
            {ripples.map((r) => (
              <span
                key={r.id}
                style={{ left: r.x, top: r.y }}
                className="absolute w-4 h-4 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#d4af37] animate-[ping_1s_cubic-bezier(0,0,0.2,1)_infinite] pointer-events-none"
              />
            ))}

            {/* Glowing Heart Icon */}
            <Heart
              className={`w-16 h-16 sm:w-20 sm:h-20 transition-all duration-500 ${
                tapIndex > 0
                  ? 'text-[#c88a8a] fill-[#c88a8a] animate-heart-pulse drop-shadow-[0_0_20px_#c88a8a]'
                  : 'text-[#d4af37] fill-transparent group-hover:text-[#f3e5ab]'
              }`}
            />

            {/* Tap Badge */}
            {tapIndex < phrases.length - 1 && (
              <span className="absolute -bottom-2 bg-[#d4af37] text-[#0a0a0d] text-[10px] font-sans-clean font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-md">
                Tap me
              </span>
            )}
          </motion.button>

          {/* Progress dots for 5 taps */}
          <div className="flex gap-2 mt-6">
            {[1, 2, 3, 4, 5].map((step) => (
              <span
                key={step}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  tapIndex >= step ? 'bg-[#d4af37] shadow-[0_0_8px_#d4af37]' : 'bg-white/10'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Revealed Animated Text */}
        <div className="min-h-[90px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={tapIndex}
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 0.95 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className={`font-serif-editorial text-2xl sm:text-3xl md:text-4xl leading-relaxed ${
                tapIndex === 0
                  ? 'text-[#a39e93] text-lg sm:text-xl font-sans-clean font-light italic'
                  : tapIndex === phrases.length - 1
                  ? 'text-[#f3e5ab] font-bold text-glow-gold'
                  : 'text-[#eae3d9]'
              }`}
            >
              {phrases[tapIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        {tapIndex === phrases.length - 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex items-center justify-center gap-2 text-xs font-sans-clean text-[#d4af37] tracking-widest uppercase"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Forever locked in my heart</span>
            <Sparkles className="w-3.5 h-3.5" />
          </motion.div>
        )}
      </div>
    </section>
  );
};
