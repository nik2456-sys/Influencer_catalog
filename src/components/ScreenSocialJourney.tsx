import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Instagram, Twitter, Video, Globe, Bookmark, Youtube, ArrowUpRight, Check, Copy } from 'lucide-react';
import { SOCIAL_LINKS, BRAND_ASSETS } from '../data/catalog';

interface ScreenSocialJourneyProps {
  onOpenInquiry?: () => void;
}

export const ScreenSocialJourney: React.FC<ScreenSocialJourneyProps> = () => {
  const [copiedHandle, setCopiedHandle] = useState<string | null>(null);

  const getIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'instagram':
        return <Instagram className="w-8 h-8 text-[#735c00]" />;
      case 'x (twitter)':
      case 'twitter':
        return <Twitter className="w-8 h-8 text-[#735c00]" />;
      case 'tiktok':
        return <Video className="w-8 h-8 text-[#735c00]" />;
      case 'website':
        return <Globe className="w-8 h-8 text-[#735c00]" />;
      case 'pinterest':
        return <Bookmark className="w-8 h-8 text-[#735c00]" />;
      case 'youtube':
        return <Youtube className="w-8 h-8 text-[#735c00]" />;
      default:
        return <Globe className="w-8 h-8 text-[#735c00]" />;
    }
  };

  const handleCopy = (handle: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(handle);
    setCopiedHandle(handle);
    setTimeout(() => setCopiedHandle(null), 2000);
  };

  return (
    <section id="screen-social-journey" className="w-full py-24 md:py-32 px-5 md:px-12 lg:px-20 max-w-[1440px] mx-auto">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#735c00] mb-4 font-normal tracking-tight">
          Follow our journey
        </h2>
        <p className="font-sans text-sm sm:text-base md:text-lg text-[#4d4635] max-w-2xl mx-auto font-light leading-relaxed">
          Join our community and stay updated with the latest in modern editorial luxury.
        </p>
      </motion.header>

      {/* Social Grid (6 Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-4xl mx-auto">
        {SOCIAL_LINKS.map((item, index) => {
          const isCopied = copiedHandle === item.handle;
          return (
            <motion.a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative block bg-white rounded-lg p-8 shadow-[0_4px_25px_rgba(51,40,0,0.04)] border border-[#d0c5af]/30 hover:border-[#735c00]/40 transition-all duration-300 flex flex-col items-center justify-center text-center hover:-translate-y-1.5 hover:shadow-[0_12px_35px_rgba(51,40,0,0.08)] cursor-pointer"
            >
              {/* Corner External Link icon */}
              <div className="absolute top-4 right-4 text-[#d0c5af] group-hover:text-[#735c00] transition-colors">
                <ArrowUpRight className="w-4 h-4" />
              </div>

              {/* Icon */}
              <div className="mb-4 transform group-hover:scale-110 transition-transform duration-300">
                {getIcon(item.platform)}
              </div>

              {/* Platform Title */}
              <h3 className="font-sans text-xs font-semibold text-[#1b1c1c] uppercase tracking-[0.2em] mb-1.5">
                {item.platform}
              </h3>

              {/* Handle */}
              <p className="font-sans text-sm text-[#4d4635] font-light">
                {item.handle}
              </p>

              {/* Quick Copy Button */}
              <button
                onClick={(e) => handleCopy(item.handle, e)}
                className="mt-3 text-[11px] uppercase tracking-wider text-[#735c00] hover:text-[#554300] flex items-center gap-1 font-medium opacity-0 group-hover:opacity-100 transition-opacity"
              >
                {isCopied ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-600" />
                    <span className="text-emerald-700 font-semibold">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copy Handle</span>
                  </>
                )}
              </button>
            </motion.a>
          );
        })}
      </div>

      {/* Influencer Press Contact Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="mt-20 max-w-3xl mx-auto bg-gradient-to-r from-[#f6f3f2] via-white to-[#f6f3f2] p-8 sm:p-10 rounded-lg border border-[#d0c5af]/40 text-center shadow-xs"
      >
        <h4 className="font-serif text-2xl text-[#1b1c1c] mb-2 font-normal">
          Direct Influencer Relations & VIP Gifting
        </h4>
        <p className="font-sans text-sm text-[#4d4635] max-w-lg mx-auto font-light leading-relaxed mb-6">
          Are you a verified creator, fashion editor, or stylist? Connect with our private concierge for exclusive photoshoot loans and bespoke commissions.
        </p>
        <a
          href="https://www.instagram.com/gemonellc/"
          target="_blank"
          rel="noopener noreferrer"
          className="px-8 py-3.5 bg-[#735c00] hover:bg-[#554300] text-white text-xs uppercase tracking-[0.16em] font-medium rounded-[4px] shadow-sm transition-all inline-flex items-center gap-2 cursor-pointer hover:shadow-md"
        >
          <Instagram className="w-4 h-4 text-[#ffe088]" />
          <span>Direct Message @gemonellc on Instagram</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </motion.div>
    </section>
  );
};
