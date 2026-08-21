import React from 'react';
import { motion } from 'framer-motion';

export const ProposalVectorAnimation: React.FC = () => {
  return (
    <div className="relative w-full max-w-lg mx-auto py-6 flex items-center justify-center select-none">
      {/* Background Soft Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.2)_0%,transparent_70%)] rounded-full animate-pulse pointer-events-none" />

      {/* SVG Silhouette Animation of Groom Kneeling Offering Rose to Bride in Wedding Dress */}
      <motion.svg
        viewBox="0 0 500 350"
        className="w-full h-auto max-h-[280px] sm:max-h-[340px] drop-shadow-[0_0_25px_rgba(212,175,55,0.4)]"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <defs>
          {/* Gold Metallic Gradient */}
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fff" />
            <stop offset="35%" stopColor="#f3e5ab" />
            <stop offset="70%" stopColor="#d4af37" />
            <stop offset="100%" stopColor="#aa820a" />
          </linearGradient>

          {/* Bride Dress Ivory Gradient */}
          <linearGradient id="brideDressGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="60%" stopColor="#eae3d9" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#d4af37" stopOpacity="0.4" />
          </linearGradient>

          {/* Rose Red Glow Gradient */}
          <radialGradient id="roseGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ff4d6d" />
            <stop offset="50%" stopColor="#c88a8a" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>

        {/* Floor Horizon Glow Line */}
        <line x1="40" y1="290" x2="460" y2="290" stroke="url(#goldGradient)" strokeWidth="1.5" strokeOpacity="0.4" strokeDasharray="6 6" />

        {/* ================= MAN KNEELING (GROOM IN WEDDING SUIT) ================= */}
        <g id="groom">
          {/* Left Leg (Knee Resting on Ground) */}
          <path
            d="M 170 240 L 140 290 L 190 290 Z"
            fill="url(#goldGradient)"
            opacity="0.9"
          />

          {/* Right Leg (Bended Knee Upward at 90 Deg) */}
          <path
            d="M 190 230 L 220 230 L 220 290 L 205 290 Z"
            fill="url(#goldGradient)"
            opacity="0.8"
          />

          {/* Groom Torso (Wedding Tuxedo Jacket) */}
          <path
            d="M 165 170 L 195 170 L 205 235 L 165 240 Z"
            fill="url(#goldGradient)"
          />

          {/* Suit Collar & Bowtie Detail */}
          <polygon points="180,170 185,182 175,182" fill="#fff" />
          <polygon points="178,175 182,175 180,178" fill="#8a1c1c" />

          {/* Head & Groom Hair */}
          <circle cx="178" cy="148" r="16" fill="url(#goldGradient)" />
          <path d="M 164 146 C 168 132, 190 134, 192 148 C 182 140, 168 140, 164 146 Z" fill="#0a0a0d" />

          {/* Left Arm Rested on Thigh */}
          <path d="M 168 175 Q 155 200, 175 220" stroke="url(#goldGradient)" strokeWidth="6" strokeLinecap="round" fill="none" />

          {/* Right Arm Extended Holding Rose */}
          <path d="M 190 175 Q 220 185, 250 190" stroke="url(#goldGradient)" strokeWidth="6" strokeLinecap="round" fill="none" />
          <circle cx="250" cy="190" r="4" fill="url(#goldGradient)" />
        </g>

        {/* ================= THE ROSE OFFERED ================= */}
        <g id="rose">
          {/* Rose Stem */}
          <path d="M 250 190 L 270 182" stroke="#4a7c59" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 258 188 Q 256 182, 260 180" stroke="#4a7c59" strokeWidth="1.5" fill="none" />

          {/* Rose Petals & Red Glow */}
          <circle cx="273" cy="180" r="14" fill="url(#roseGlow)" opacity="0.85" className="animate-pulse" />
          <path d="M 268 182 Q 272 170, 277 182 Q 272 188, 268 182 Z" fill="#e63946" />
          <path d="M 270 178 Q 274 172, 276 178 Z" fill="#ff4d6d" />
        </g>

        {/* ================= WOMAN (BRIDE IN ELEGANT WEDDING GOWN) ================= */}
        <g id="bride">
          {/* Flowing Wedding Dress Skirt */}
          <path
            d="M 330 180 Q 295 240, 280 290 L 395 290 Q 375 230, 350 180 Z"
            fill="url(#brideDressGrad)"
          />

          {/* Wedding Dress Train Tail */}
          <path
            d="M 370 270 Q 420 285, 455 290 L 385 290 Z"
            fill="url(#brideDressGrad)"
            opacity="0.75"
          />

          {/* Bride Corset / Bodice */}
          <path
            d="M 330 145 L 350 145 L 352 180 L 328 180 Z"
            fill="url(#brideDressGrad)"
          />

          {/* Bride Head & Hair Updo */}
          <circle cx="340" cy="125" r="14" fill="url(#goldGradient)" />
          {/* Hair Bun */}
          <circle cx="348" cy="120" r="7" fill="#aa820a" />

          {/* Flowing Bridal Veil */}
          <path
            d="M 346 118 Q 380 140, 375 220 Q 360 170, 342 135 Z"
            fill="#ffffff"
            opacity="0.45"
          />

          {/* Left Arm Reaching Down to Take Rose */}
          <path d="M 332 150 Q 295 168, 275 178" stroke="url(#goldGradient)" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <circle cx="273" cy="179" r="3" fill="url(#goldGradient)" />

          {/* Right Arm Gently Placed near Chest */}
          <path d="M 348 152 Q 338 165, 335 162" stroke="url(#goldGradient)" strokeWidth="4" strokeLinecap="round" fill="none" />
        </g>

        {/* ================= FLOATING SPARKLES & HEART PARTICLES ================= */}
        <g id="sparkles">
          {/* Sparkle 1 */}
          <motion.path
            d="M 272 145 L 274 150 L 279 152 L 274 154 L 272 159 L 270 154 L 265 152 L 270 150 Z"
            fill="#f3e5ab"
            animate={{ scale: [0.8, 1.3, 0.8], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Sparkle 2 */}
          <motion.path
            d="M 215 130 L 217 134 L 221 135 L 217 136 L 215 140 L 213 136 L 209 135 L 213 134 Z"
            fill="#d4af37"
            animate={{ scale: [1, 0.6, 1], opacity: [0.3, 0.9, 0.3] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
          />

          {/* Sparkle 3 */}
          <motion.path
            d="M 315 105 L 317 108 L 321 109 L 317 110 L 315 113 L 313 110 L 309 109 L 313 108 Z"
            fill="#ffffff"
            animate={{ scale: [0.7, 1.2, 0.7], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.8, repeat: Infinity, delay: 1 }}
          />

          {/* Floating Rose Petal 1 */}
          <motion.path
            d="M 260 170 Q 255 165, 252 172 Q 258 175, 260 170 Z"
            fill="#e63946"
            animate={{ y: [-5, 15], x: [0, -10], rotate: [0, 45], opacity: [1, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          />

          {/* Floating Rose Petal 2 */}
          <motion.path
            d="M 285 175 Q 290 170, 294 176 Q 288 180, 285 175 Z"
            fill="#ff4d6d"
            animate={{ y: [0, 20], x: [0, 12], rotate: [0, -60], opacity: [1, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, delay: 1.2, ease: 'linear' }}
          />
        </g>
      </motion.svg>
    </div>
  );
};
