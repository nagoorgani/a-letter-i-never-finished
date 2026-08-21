import React from 'react';
import { motion } from 'framer-motion';

export const Screen08ThingsINeverSaid: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24 text-center select-none">
      <div className="w-full max-w-2xl mx-auto space-y-10 z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-4xl sm:text-5xl font-serif-title text-[#eae3d9]">
            Ayeesha,
          </h2>
          <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto mt-4"></div>
        </motion.div>

        {/* Honest Confessions */}
        <div className="space-y-6 font-serif-editorial text-xl sm:text-2xl md:text-3xl text-[#eae3d9]/85 leading-relaxed font-light">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            "I know I am not perfect."
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            "I know there have been days when I didn't say the right thing."
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            "Days when I could have loved you better."
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1, delay: 1.1 }}
            className="italic text-[#a39e93] pt-2"
          >
            "But through every version of us..."
          </motion.p>
        </div>

        {/* Visually Powerful Center Statement */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 1.3, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="py-8 my-4 rounded-2xl bg-gradient-to-r from-transparent via-[#181824] to-transparent border-y border-[#d4af37]/30"
        >
          <p className="font-serif-editorial text-3xl sm:text-4xl md:text-5xl text-gold-gradient font-bold leading-tight px-4 text-glow-gold">
            "I have never stopped choosing you."
          </p>
        </motion.div>

        {/* Conclusion */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 1, delay: 1.9 }}
          className="font-serif-editorial text-2xl sm:text-3xl text-[#eae3d9] italic"
        >
          "And I would choose you again."
        </motion.p>
      </div>
    </section>
  );
};
