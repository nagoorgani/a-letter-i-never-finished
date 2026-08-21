import React from 'react';
import { motion } from 'framer-motion';
import { Heart, ChevronDown } from 'lucide-react';

interface Screen01EnvelopeProps {
  isOpen: boolean;
  onOpen: () => void;
}

export const Screen01Envelope: React.FC<Screen01EnvelopeProps> = ({
  isOpen,
  onOpen,
}) => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-12 select-none overflow-hidden">
      {/* Central Envelope Wrapper */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md flex flex-col items-center text-center z-10"
      >
        {/* Header Names */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mb-8"
        >
          <div className="text-xs uppercase tracking-[0.35em] text-[#d4af37] font-sans-clean font-medium mb-2">
            Private Anniversary Letter
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif-title tracking-wider text-[#eae3d9]">
            Nagoorgani <span className="text-[#d4af37] text-xl sm:text-2xl font-sans font-light mx-2">→</span> Ayeesha
          </h1>
          <p className="italic font-serif-editorial text-lg sm:text-xl text-[#a39e93] mt-2 tracking-wide">
            A letter I never finished...
          </p>
        </motion.div>

        {/* 3D Envelope Visual */}
        <div className="relative w-64 h-48 sm:w-72 sm:h-52 my-6 perspective-1000 group cursor-pointer" onClick={!isOpen ? onOpen : undefined}>
          {/* Main Envelope Body */}
          <div
            className={`w-full h-full relative rounded-lg bg-gradient-to-b from-[#181822] to-[#111118] border border-[#d4af37]/30 shadow-2xl transition-all duration-1000 transform-style-3d ${
              isOpen ? 'scale-105 shadow-[#d4af37]/20 border-[#d4af37]/60' : 'group-hover:border-[#d4af37]/60 group-hover:scale-102'
            }`}
          >
            {/* Inner Fold Lines */}
            <div className="absolute inset-0 border-t border-[#d4af37]/15 rounded-lg"></div>

            {/* Triangular Top Flap */}
            <motion.div
              animate={{
                rotateX: isOpen ? 180 : 0,
                transformOrigin: 'top',
              }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
              className="absolute top-0 left-0 right-0 h-28 bg-gradient-to-b from-[#20202d] to-[#15151e] border-b border-[#d4af37]/25 rounded-t-lg z-20 flex items-center justify-center"
              style={{
                clipPath: 'polygon(0 0, 50% 100%, 100% 0)',
                backfaceVisibility: 'hidden',
              }}
            >
              {/* Wax Seal Symbol */}
              {!isOpen && (
                <div className="mb-8 w-11 h-11 rounded-full bg-gradient-to-br from-[#d4af37] to-[#aa820a] flex items-center justify-center shadow-lg border border-[#fff]/40 text-[#0a0a0d] font-serif-title font-bold text-xs tracking-tighter">
                  N ♡ A
                </div>
              )}
            </motion.div>

            {/* Letter Paper inside Envelope */}
            <motion.div
              animate={{
                y: isOpen ? -30 : 0,
                opacity: isOpen ? 1 : 0.8,
              }}
              transition={{ duration: 0.8, delay: isOpen ? 0.4 : 0 }}
              className="absolute inset-x-3 bottom-3 top-8 bg-[#eae3d9]/95 rounded-sm p-4 text-[#1a1a24] text-left shadow-inner flex flex-col justify-between border border-[#d4af37]/20"
            >
              <div className="space-y-1">
                <div className="w-16 h-0.5 bg-[#d4af37]/60 rounded"></div>
                <div className="text-[11px] font-serif-editorial italic text-[#333]">
                  "There are some things I've never been able to put into words..."
                </div>
              </div>

              <div className="text-[9px] font-sans-clean tracking-widest text-[#666] uppercase text-right">
                27.08.2026 • 3rd Anniversary
              </div>
            </motion.div>
          </div>
        </div>

        {/* Action Button */}
        {!isOpen ? (
          <motion.button
            onClick={onOpen}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="mt-6 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#d4af37] text-[#0a0a0d] font-sans-clean font-semibold tracking-wider text-sm shadow-[0_0_25px_rgba(212,175,55,0.35)] flex items-center gap-2 group transition-all duration-300"
          >
            <span>Open my letter</span>
            <Heart className="w-4 h-4 text-[#8a1c1c] fill-[#8a1c1c] group-hover:scale-125 transition-transform" />
          </motion.button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-8 flex flex-col items-center gap-2 text-[#a39e93]"
          >
            <span className="text-xs font-sans-clean tracking-widest uppercase text-[#d4af37]">
              Scroll down to read
            </span>
            <ChevronDown className="w-4 h-4 animate-bounce text-[#d4af37]" />
          </motion.div>
        )}
      </motion.div>
    </section>
  );
};
