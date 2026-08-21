import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export const Screen04ThreeYears: React.FC = () => {
  const [activeYear, setActiveYear] = useState<number | null>(null);

  const timeline = [
    { year: '2023', subtitle: 'Year One', statement: 'The beginning.', detail: 'Two souls stepping into the unknown together, filled with hope, laughter, and endless dreams.' },
    { year: '2024', subtitle: 'Year Two', statement: 'We learned.', detail: 'Navigating life side by side, understanding each other deeper, finding rhythm in our quiet moments.' },
    { year: '2025', subtitle: 'Year Three', statement: 'We grew.', detail: 'Building our sanctuary, welcoming new blessings, strengthening the bond that binds our hearts.' },
    { year: '2026', subtitle: 'Forever Ahead', statement: "We're still choosing each other.", detail: 'After three years, through every season and transformation, my heart still chooses you every single day.' },
  ];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 py-20 text-center select-none">
      <div className="w-full max-w-4xl mx-auto space-y-12 z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif-title text-[#eae3d9]">
            Three Years of Us
          </h2>
          <p className="font-serif-editorial italic text-lg sm:text-xl text-[#a39e93] mt-2">
            A journey measured not in days, but in devotion.
          </p>
        </motion.div>

        {/* Timeline Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-4">
          {timeline.map((item, idx) => {
            const isHovered = activeYear === idx;
            return (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-50px" }}
                transition={{ duration: 0.8, delay: idx * 0.2 }}
                onMouseEnter={() => setActiveYear(idx)}
                onMouseLeave={() => setActiveYear(null)}
                onClick={() => setActiveYear(isHovered ? null : idx)}
                className={`relative rounded-2xl p-6 transition-all duration-500 cursor-pointer text-left border flex flex-col justify-between ${
                  isHovered
                    ? 'bg-[#181824] border-[#d4af37] shadow-[0_0_30px_rgba(212,175,55,0.2)] -translate-y-2'
                    : 'bg-[#121218]/80 border-white/10 hover:border-[#d4af37]/40'
                }`}
              >
                <div>
                  {/* Year Tag */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-serif-title text-3xl font-bold text-gold-gradient">
                      {item.year}
                    </span>
                    <span className="text-[10px] uppercase tracking-widest text-[#c88a8a] font-sans-clean font-semibold">
                      {item.subtitle}
                    </span>
                  </div>

                  {/* Short Statement */}
                  <h3 className="font-serif-editorial text-2xl text-[#eae3d9] font-normal mb-3">
                    "{item.statement}"
                  </h3>

                  {/* Expanded Detail */}
                  <p className="text-xs font-sans-clean text-[#a39e93] leading-relaxed transition-opacity duration-300">
                    {item.detail}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-end text-[11px] font-sans-clean text-[#d4af37]/70">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
