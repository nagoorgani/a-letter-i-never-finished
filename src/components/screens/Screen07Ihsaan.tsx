import React from 'react';
import { motion } from 'framer-motion';

export const Screen07Ihsaan: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24 text-center select-none overflow-hidden">
      {/* Background Heartbeat Pulse Waves */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] rounded-full border border-[#d4af37]/15 animate-[ping_4s_cubic-bezier(0,0,0.2,1)_infinite]" />
        <div className="absolute w-[200px] h-[200px] sm:w-[350px] sm:h-[350px] rounded-full border border-[#c88a8a]/20 animate-[ping_4s_cubic-bezier(0,0,0.2,1)_infinite_1.5s]" />
      </div>

      <div className="w-full max-w-3xl mx-auto space-y-10 z-10">
        {/* Intro Lines */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="space-y-4 font-serif-editorial text-2xl sm:text-3xl text-[#eae3d9]/90 font-light"
        >
          <span className="text-xs uppercase tracking-[0.4em] text-[#d4af37] font-sans-clean font-medium block mb-2">
            The Blessing
          </span>
          <p>"It was never going to be just about us."</p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 1, delay: 0.5 }}
            className="italic text-[#a39e93] text-xl sm:text-2xl"
          >
            "Somewhere along the way..."
          </motion.p>
        </motion.div>

        {/* Abstract Glowing Constellation Orbit around Name */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 1.4, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative inline-block my-6"
        >
          {/* Orbiting Stardust Rings */}
          <div className="absolute -inset-8 rounded-full border border-dashed border-[#d4af37]/30 animate-[spin_20s_linear_infinite]" />
          <div className="absolute -inset-16 rounded-full border border-dotted border-[#c88a8a]/20 animate-[spin_35s_linear_infinite_reverse]" />

          {/* Name IHSAAN */}
          <div className="relative px-8 py-4">
            <h2 className="text-6xl sm:text-8xl md:text-9xl font-serif-title font-bold text-gold-gradient tracking-wider drop-shadow-[0_0_50px_rgba(212,175,55,0.4)]">
              Ihsaan
            </h2>
            <div className="text-[11px] font-sans-clean uppercase tracking-[0.35em] text-[#c88a8a] mt-1 font-semibold">
              Son • Our Miracle
            </div>
          </div>
        </motion.div>

        {/* Heartbeat Reveal Sentences */}
        <div className="space-y-4 font-serif-editorial text-2xl sm:text-3xl text-[#eae3d9] leading-relaxed">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1, delay: 1.2 }}
            className="font-light"
          >
            "Our little piece of both of us."
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1, delay: 1.6 }}
            className="font-normal text-[#f3e5ab] text-glow-ivory"
          >
            "And suddenly, our love had a name."
          </motion.p>
        </div>
      </div>
    </section>
  );
};
