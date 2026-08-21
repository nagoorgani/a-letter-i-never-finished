import React from 'react';
import { motion } from 'framer-motion';

export const Screen03TheDate: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 text-center select-none overflow-hidden">
      {/* Background Volumetric Lighting Ray */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.12)_0%,transparent_70%)] pointer-events-none animate-pulse duration-1000"></div>

      <div className="w-full max-w-4xl mx-auto space-y-12 z-10">
        {/* Massive Editorial Date Typography */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative inline-block"
        >
          <div className="flex items-center justify-center gap-3 sm:gap-6 font-serif-title text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-gold-gradient font-bold tracking-tight py-4 drop-shadow-[0_10px_35px_rgba(212,175,55,0.3)]">
            <span>27</span>
            <span className="text-[#c88a8a] font-serif-editorial font-light text-4xl sm:text-6xl md:text-7xl">.</span>
            <span>08</span>
            <span className="text-[#c88a8a] font-serif-editorial font-light text-4xl sm:text-6xl md:text-7xl">.</span>
            <span>2023</span>
          </div>

          <div className="text-xs uppercase tracking-[0.4em] text-[#a39e93] font-sans-clean mt-2">
            The Wedding Day
          </div>
        </motion.div>

        {/* Emotional Statements */}
        <div className="space-y-6 max-w-2xl mx-auto font-serif-editorial text-xl sm:text-2xl md:text-3xl text-[#eae3d9] leading-relaxed">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1, delay: 0.3 }}
            className="font-light"
          >
            "The day two people became one story."
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1, delay: 0.6 }}
            className="font-normal text-[#f3e5ab]"
          >
            "The day I got to call you my wife."
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1, delay: 0.9 }}
            className="font-light italic text-[#eae3d9]/80 pt-2"
          >
            "And the day I unknowingly began one of the most beautiful chapters of my life."
          </motion.p>
        </div>
      </div>
    </section>
  );
};
