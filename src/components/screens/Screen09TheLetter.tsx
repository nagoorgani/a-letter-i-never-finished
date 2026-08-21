import React from 'react';
import { motion } from 'framer-motion';

export const Screen09TheLetter: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24 text-center select-none overflow-hidden">
      {/* Background vignette fading into deep shadow */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a0d]/90 to-[#050508] pointer-events-none" />

      <div className="w-full max-w-3xl mx-auto space-y-12 z-10">
        {/* Header divider */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 1 }}
        >
          <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto mt-4"></div>
        </motion.div>

        {/* Four Anchors */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4">
          {[
            { title: "Three years.", icon: "✨" },
            { title: "Thousands of moments.", icon: "🕊️" },
            { title: "One family.", icon: "🏡" },
            { title: "One love.", icon: "🤍" },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              className="p-4 rounded-xl bg-[#121218]/60 border border-white/5 backdrop-blur-sm"
            >
              <div className="text-xl mb-2">{item.icon}</div>
              <div className="font-serif-editorial text-lg sm:text-xl text-[#eae3d9]">
                {item.title}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Suspense Lead-in */}
        <div className="space-y-6 font-serif-editorial text-2xl sm:text-3xl md:text-4xl text-[#eae3d9] leading-relaxed pt-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1, delay: 0.8 }}
            className="italic text-[#a39e93] text-xl sm:text-2xl"
          >
            "But there is something I've always wanted to do..."
          </motion.p>

          <motion.p
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 1.2, delay: 1.4 }}
            className="font-normal text-[#f3e5ab] text-glow-ivory"
          >
            "I wanted to propose to you properly."
          </motion.p>
        </div>
      </div>
    </section>
  );
};
