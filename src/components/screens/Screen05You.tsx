import React from 'react';
import { motion } from 'framer-motion';

export const Screen05You: React.FC = () => {
  const qualities = [
    "Your patience.",
    "Your smile.",
    "Your kindness.",
    "Your presence.",
    "Your love.",
  ];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24 text-center select-none">
      <div className="w-full max-w-3xl mx-auto space-y-12 z-10">
        {/* Massive Centered YOU Header */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <h2 className="text-6xl sm:text-8xl md:text-9xl font-serif-title font-bold text-gold-gradient tracking-widest drop-shadow-[0_0_40px_rgba(212,175,55,0.3)]">
            YOU
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-[#c88a8a] to-transparent mx-auto mt-4"></div>
        </motion.div>

        {/* Breathing Word-by-Word Reveal */}
        <div className="space-y-6 sm:space-y-8 font-serif-editorial text-2xl sm:text-3xl md:text-4xl text-[#eae3d9] leading-relaxed">
          {qualities.map((item, idx) => (
            <motion.p
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-60px" }}
              transition={{
                duration: 1,
                delay: idx * 0.25,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="font-light tracking-wide hover:text-[#f3e5ab] transition-colors"
            >
              {item}
            </motion.p>
          ))}
        </div>

        {/* Follow-up Emotional Statements */}
        <div className="pt-8 space-y-4 font-serif-editorial text-xl sm:text-2xl italic text-[#a39e93]">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1, delay: 1.5 }}
          >
            "Maybe I don't say it enough..."
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1, delay: 1.8 }}
            className="text-[#f3e5ab] font-normal not-italic text-2xl sm:text-3xl text-glow-ivory"
          >
            "But I notice more than you think."
          </motion.p>
        </div>
      </div>
    </section>
  );
};
