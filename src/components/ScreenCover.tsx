import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import { BRAND_ASSETS } from '../data/catalog';

interface ScreenCoverProps {
  onExplore: () => void;
}

export const ScreenCover: React.FC<ScreenCoverProps> = ({
  onExplore,
}) => {
  return (
    <section
      id="screen-cover"
      className="relative w-full min-h-screen flex flex-col justify-center items-center overflow-hidden pt-20"
    >
      {/* Background Silk Texture Layer */}
      <div
        className="absolute inset-0 z-0 opacity-85"
        style={{
          backgroundImage: `url("${BRAND_ASSETS.coverSilkBg}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#fbf9f8]/40 via-transparent to-[#fbf9f8]/80" />
      </div>

      {/* Content Canvas */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 md:px-20 max-w-4xl mt-12 mb-16">
        {/* Main Big Logo Display */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-8"
        >
          <img
            src={BRAND_ASSETS.coverBigLogo}
            alt="Gemone Diamond"
            className="w-[320px] sm:w-[460px] md:w-[600px] h-auto mx-auto object-contain drop-shadow-[0_4px_16px_rgba(51,40,0,0.08)]"
          />
        </motion.div>

        {/* Catalog Title */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#1b1c1c] tracking-[0.08em] uppercase font-light"
        >
          Influencer Catalog
        </motion.h1>

        {/* Elegant Gold Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="w-20 sm:w-24 h-[1.5px] bg-[#735c00]/60 my-6"
        />

        {/* Subtitle & Curated Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-sans text-sm sm:text-base md:text-lg text-[#4d4635] max-w-2xl leading-relaxed tracking-wide font-light"
        >
          Explore the curated collection of master rings for photoshoots, red carpet styling, and editorial features.
        </motion.p>

        {/* Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10 flex items-center justify-center"
        >
          <button
            id="cover-begin-lookbook-btn"
            onClick={onExplore}
            className="px-9 py-4 bg-[#735c00] hover:bg-[#554300] text-white tracking-[0.18em] uppercase font-medium text-xs sm:text-sm rounded-[4px] shadow-md transition-all duration-300 flex items-center gap-3 cursor-pointer hover:shadow-xl hover:-translate-y-0.5"
          >
            <span>Explore Collection</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};
