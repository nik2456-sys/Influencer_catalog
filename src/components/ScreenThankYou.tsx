import React from 'react';
import { motion } from 'motion/react';
import { RefreshCw, Instagram } from 'lucide-react';
import { BRAND_ASSETS } from '../data/catalog';

interface ScreenThankYouProps {
  onReturnToStart: () => void;
}

export const ScreenThankYou: React.FC<ScreenThankYouProps> = ({
  onReturnToStart,
}) => {
  return (
    <section
      id="screen-thank-you"
      className="relative w-full min-h-screen flex flex-col justify-center items-center px-6 md:px-20 py-24 text-center overflow-hidden bg-[#fbf9f8]"
    >
      {/* Subtle Background Glow */}
      <div className="absolute inset-0 flex justify-center items-center pointer-events-none opacity-25">
        <div className="w-[600px] sm:w-[800px] h-[600px] sm:h-[800px] bg-[#d4af37] rounded-full blur-[140px]" />
      </div>

      {/* Main Canvas Content */}
      <div className="relative z-10 flex flex-col items-center gap-6 max-w-2xl mx-auto">
        {/* Brand Gold Logo / Emblem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-2"
        >
          <img
            src={BRAND_ASSETS.goldEmblemLogo}
            alt="Gemone Diamond"
            className="h-20 sm:h-24 w-auto object-contain mx-auto drop-shadow-sm"
          />
        </motion.div>

        {/* Thank You Message */}
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#1b1c1c] font-light leading-snug"
        >
          Thank you for being part of our story
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-sans text-sm sm:text-base text-[#4d4635] max-w-md font-light leading-relaxed"
        >
          For custom requests, editorial high-res assets, or private salon appointments, our bespoke concierge is at your service.
        </motion.p>

        {/* Gold Accent Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="h-[1.5px] w-24 bg-[#d4af37] mx-auto my-6"
        />

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="https://www.instagram.com/gemonellc/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 bg-[#735c00] hover:bg-[#554300] text-white text-xs uppercase tracking-[0.2em] font-medium rounded-[4px] shadow-sm transition-all flex items-center gap-2 cursor-pointer hover:shadow-md"
          >
            <Instagram className="w-4 h-4 text-[#ffe088]" />
            <span>DM on Instagram (@gemonellc)</span>
          </a>

          <button
            onClick={onReturnToStart}
            className="px-8 py-3.5 bg-white border border-[#d0c5af] hover:border-[#735c00] text-[#1b1c1c] hover:text-[#735c00] text-xs uppercase tracking-[0.2em] font-medium rounded-[4px] shadow-xs transition-all flex items-center gap-2 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Return to Start</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};
