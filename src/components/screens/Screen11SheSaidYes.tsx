import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, Infinity as InfinityIcon } from 'lucide-react';

export const Screen11SheSaidYes: React.FC = () => {
  useEffect(() => {
    // Elegant luxury champagne confetti burst
    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
      colors: ['#d4af37', '#f3e5ab', '#ffffff', '#c88a8a', '#eae3d9'],
    };

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    }

    fire(0.25, {
      spread: 26,
      startVelocity: 55,
    });
    fire(0.2, {
      spread: 60,
    });
    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 0.8,
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      scalar: 1.2,
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 45,
    });
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 text-center select-none overflow-hidden bg-gradient-to-b from-[#18121f] via-[#121218] to-[#0a0a0d]">
      {/* Radiant Floating Light Orbs */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[450px] h-[450px] sm:w-[650px] sm:h-[650px] rounded-full bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.25)_0%,transparent_70%)] animate-pulse" />
      </div>

      <div className="w-full max-w-3xl mx-auto space-y-12 z-10">
        {/* Celebration Title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-4"
        >
          <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.45em] text-[#d4af37] font-sans-clean font-bold">
            <Sparkles className="w-4 h-4" />
            <span>Forever &amp; Always</span>
            <Sparkles className="w-4 h-4" />
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif-title font-bold text-gold-gradient tracking-wide leading-tight py-2 drop-shadow-[0_0_40px_rgba(212,175,55,0.5)]">
            She said YES. Again. ❤️
          </h1>
        </motion.div>

        {/* Date to Infinity Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-[#1c1828]/90 border border-[#d4af37]/40 shadow-[0_0_30px_rgba(212,175,55,0.2)] text-[#eae3d9] font-serif-title text-xl sm:text-2xl"
        >
          <span>27.08.2023</span>
          <span className="text-[#d4af37]">→</span>
          <InfinityIcon className="w-6 h-6 text-[#d4af37]" />
        </motion.div>

        {/* Nagoorgani + Ayeesha */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="pt-4"
        >
          <h3 className="font-serif-editorial italic text-3xl sm:text-4xl text-[#eae3d9]">
            Nagoorgani <span className="text-[#c88a8a] not-italic mx-2">+</span> Ayeesha
          </h3>
          <p className="text-xs uppercase tracking-widest text-[#a39e93] font-sans-clean mt-2">
            Bound by love • Blessed with Ihsaan
          </p>
        </motion.div>

        {/* Heart Emblem */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="pt-6"
        >
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-[#d4af37] to-[#8a1c1c] flex items-center justify-center mx-auto shadow-2xl animate-heart-pulse">
            <Heart className="w-8 h-8 sm:w-10 sm:h-10 text-white fill-white" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
