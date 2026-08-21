import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { ProposalVectorAnimation } from '../ProposalVectorAnimation';

export const FinalScreenILoveYou: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24 text-center select-none overflow-hidden bg-[#050508]">
      {/* Calm Starry Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08)_0%,transparent_70%)] pointer-events-none" />

      <div className="w-full max-w-2xl mx-auto space-y-8 z-10">
        {/* Animated Vector Illustration: Man Kneeling Offering Rose to Bride */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 1.5 }}
        >
          <ProposalVectorAnimation />
        </motion.div>

        {/* Main Final Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-4"
        >
          <div className="w-8 h-8 rounded-full bg-[#d4af37]/20 border border-[#d4af37]/40 flex items-center justify-center mx-auto mb-2">
            <Heart className="w-4 h-4 text-[#d4af37] fill-[#d4af37]" />
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif-title font-bold text-gold-gradient tracking-wide leading-tight text-glow-gold py-2">
            I Love You, Ayeesha. ❤️
          </h1>
        </motion.div>

        {/* Signature */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 1.8, delay: 1.2 }}
          className="space-y-2 pt-8 border-t border-[#d4af37]/20 max-w-md mx-auto"
        >
          <p className="font-serif-editorial italic text-2xl sm:text-3xl text-[#eae3d9]/90">
            Forever yours,
          </p>
          <p className="font-serif-title text-2xl sm:text-3xl font-bold text-[#d4af37] tracking-wider">
            Nagoorgani
          </p>
          <div className="text-[11px] font-sans-clean tracking-[0.3em] uppercase text-[#a39e93] pt-4">
            27 August 2026 • 3 Years &amp; Eternity
          </div>
        </motion.div>
      </div>
    </section>
  );
};
