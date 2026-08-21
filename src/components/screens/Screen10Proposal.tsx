import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

interface Screen10ProposalProps {
  onAcceptProposal: () => void;
}

export const Screen10Proposal: React.FC<Screen10ProposalProps> = ({
  onAcceptProposal,
}) => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 text-center select-none overflow-hidden bg-gradient-to-b from-[#0a0a0d] via-[#121018] to-[#0a0a0d]">
      {/* Volumetric Glowing Ring Aura */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[350px] h-[350px] sm:w-[550px] sm:h-[550px] rounded-full bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.18)_0%,transparent_70%)] animate-pulse duration-1000" />
      </div>

      <div className="w-full max-w-3xl mx-auto space-y-10 z-10">
        {/* Her Name Slowly Appearing */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-6xl sm:text-8xl md:text-9xl font-serif-title font-bold text-gold-gradient tracking-wide drop-shadow-[0_0_50px_rgba(212,175,55,0.4)]">
            Ayeesha
          </h2>
        </motion.div>

        {/* Lead-in Lines */}
        <div className="space-y-6 font-serif-editorial text-2xl sm:text-3xl md:text-4xl text-[#eae3d9] leading-relaxed">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1, delay: 0.5 }}
            className="font-light"
          >
            "Three years ago, you became my wife."
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 1, delay: 1.0 }}
            className="italic text-[#a39e93]"
          >
            "But today..."
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1.2, delay: 1.6 }}
            className="font-normal text-[#f3e5ab]"
          >
            "I want to ask you again."
          </motion.p>
        </div>

        {/* Proposal Title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 1.5, delay: 2.2, ease: [0.16, 1, 0.3, 1] }}
          className="pt-6 pb-4"
        >
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif-title font-bold text-[#eae3d9] tracking-wider leading-tight text-glow-ivory">
            WILL YOU MARRY ME AGAIN?
          </h1>
        </motion.div>

        {/* Elegant Minimal 3D Glowing Ring Illustration */}
        <motion.div
          initial={{ opacity: 0, rotate: -15 }}
          whileInView={{ opacity: 1, rotate: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 1.5, delay: 2.6 }}
          className="relative w-28 h-28 sm:w-36 sm:h-36 mx-auto my-6 flex items-center justify-center"
        >
          {/* Outer Solitaire Glow */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-[#fff] shadow-[0_0_30px_#fff,0_0_60px_#d4af37] animate-pulse" />

          {/* SVG Luxury Diamond Ring */}
          <svg viewBox="0 0 100 100" className="w-full h-full text-[#d4af37] drop-shadow-[0_0_20px_rgba(212,175,55,0.6)]">
            <defs>
              <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fff" />
                <stop offset="50%" stopColor="#f3e5ab" />
                <stop offset="100%" stopColor="#d4af37" />
              </linearGradient>
            </defs>

            {/* Ring Band */}
            <circle cx="50" cy="55" r="32" fill="none" stroke="url(#goldGrad)" strokeWidth="4.5" />
            <circle cx="50" cy="55" r="28" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />

            {/* Diamond Setting */}
            <polygon points="50,14 42,26 58,26" fill="url(#goldGrad)" />
            <polygon points="50,14 45,26 55,26" fill="#ffffff" />
            <circle cx="50" cy="14" r="5" fill="#ffffff" />
          </svg>
        </motion.div>

        {/* Single YES Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 1, delay: 3.0 }}
          className="pt-4"
        >
          <motion.button
            onClick={onAcceptProposal}
            whileHover={{ scale: 1.06, boxShadow: "0 0 45px rgba(212,175,55,0.6)" }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-5 rounded-full bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#d4af37] text-[#0a0a0d] font-sans-clean font-bold tracking-widest text-base sm:text-lg shadow-[0_0_35px_rgba(212,175,55,0.4)] flex items-center justify-center gap-3 mx-auto transition-all duration-300 border-2 border-[#fff]/40 cursor-pointer"
          >
            <span>YES, NAGOORGANI</span>
            <Heart className="w-5 h-5 text-[#8a1c1c] fill-[#8a1c1c] animate-bounce" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};
