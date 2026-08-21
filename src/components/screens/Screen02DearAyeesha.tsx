import React from 'react';
import { motion } from 'framer-motion';

export const Screen02DearAyeesha: React.FC = () => {
  const lines = [
    "There are some things I have said.",
    "There are some things I have felt.",
    "And there are some things I've never been able to put into words.",
    "So this time...",
    "I decided to write them down."
  ];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 text-center select-none">
      <div className="w-full max-w-2xl mx-auto space-y-10 z-10">
        {/* Salutation */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif-title font-normal text-[#eae3d9] tracking-wide">
            Dear Ayeesha,
          </h2>
          <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto mt-6"></div>
        </motion.div>

        {/* Gradual Editorial Letter Sentences */}
        <div className="space-y-6 sm:space-y-8 font-serif-editorial text-xl sm:text-2xl md:text-3xl text-[#eae3d9]/90 leading-relaxed font-light">
          {lines.map((line, idx) => (
            <motion.p
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-80px" }}
              transition={{
                duration: 1,
                delay: idx * 0.3,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={idx === lines.length - 1 ? 'text-[#f3e5ab] font-normal italic pt-4 text-glow-ivory' : ''}
            >
              {line}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
};
