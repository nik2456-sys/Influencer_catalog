import React from 'react';
import { ArrowUp, Instagram, Twitter, Video, Globe, Bookmark, Youtube } from 'lucide-react';
import { BRAND_ASSETS } from '../data/catalog';

interface FooterProps {
  onBackToTop?: () => void;
  onNavigate?: (screenId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onBackToTop, onNavigate }) => {
  return (
    <footer className="w-full bg-[#fbf9f8] border-t border-[#d0c5af]/30 transition-opacity duration-300">
      <div className="max-w-[1440px] mx-auto px-6 md:px-20 py-20 flex flex-col items-center gap-8 text-center">
        {/* Brand Logo in Footer */}
        <div className="h-16 md:h-20 flex items-center justify-center">
          <img
            src={BRAND_ASSETS.footerLogo}
            alt="Gemone Diamond"
            className="h-full w-auto object-contain cursor-pointer hover:opacity-90 transition-opacity"
            onClick={() => onBackToTop ? onBackToTop() : window.scrollTo({ top: 0, behavior: 'smooth' })}
          />
        </div>

        {/* Navigation Quick Links */}
        <nav className="flex flex-wrap justify-center gap-6 md:gap-10 font-body text-sm text-[#4d4635] uppercase tracking-[0.15em]">
          <a
            href="https://www.instagram.com/gemonellc/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#735c00] transition-colors duration-200"
          >
            Instagram (@gemonellc)
          </a>
          <a
            href="https://www.youtube.com/@GemoneDiamonds"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#735c00] transition-colors duration-200"
          >
            YouTube
          </a>
          <a
            href="https://in.pinterest.com/gemonediamonds"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#735c00] transition-colors duration-200"
          >
            Pinterest
          </a>
          <a
            href="https://x.com/GemoneDiamonds"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#735c00] transition-colors duration-200"
          >
            X.com
          </a>
          <a
            href="https://www.tiktok.com/@gemonellc?_r=1&_t=ZT-99HN3pxsJag"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#735c00] transition-colors duration-200"
          >
            TikTok
          </a>
          <a
            href="https://gemonediamond.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#735c00] transition-colors duration-200"
          >
            Official Website
          </a>
        </nav>

        {/* Social Icons row */}
        <div className="flex items-center gap-4 text-[#735c00]">
          <a
            href="https://www.instagram.com/gemonellc/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-white border border-[#d0c5af]/40 flex items-center justify-center hover:bg-[#ffe088]/20 transition-all"
            aria-label="Instagram"
          >
            <Instagram className="w-4 h-4" />
          </a>
          <a
            href="https://www.youtube.com/@GemoneDiamonds"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-white border border-[#d0c5af]/40 flex items-center justify-center hover:bg-[#ffe088]/20 transition-all"
            aria-label="YouTube"
          >
            <Youtube className="w-4 h-4" />
          </a>
          <a
            href="https://in.pinterest.com/gemonediamonds"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-white border border-[#d0c5af]/40 flex items-center justify-center hover:bg-[#ffe088]/20 transition-all"
            aria-label="Pinterest"
          >
            <Bookmark className="w-4 h-4" />
          </a>
          <a
            href="https://x.com/GemoneDiamonds"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-white border border-[#d0c5af]/40 flex items-center justify-center hover:bg-[#ffe088]/20 transition-all"
            aria-label="X Twitter"
          >
            <Twitter className="w-4 h-4" />
          </a>
          <a
            href="https://www.tiktok.com/@gemonellc?_r=1&_t=ZT-99HN3pxsJag"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-white border border-[#d0c5af]/40 flex items-center justify-center hover:bg-[#ffe088]/20 transition-all"
            aria-label="TikTok"
          >
            <Video className="w-4 h-4" />
          </a>
          <a
            href="https://gemonediamond.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-white border border-[#d0c5af]/40 flex items-center justify-center hover:bg-[#ffe088]/20 transition-all"
            aria-label="Official Website"
          >
            <Globe className="w-4 h-4" />
          </a>
        </div>

        {/* Copyright notice */}
        <div className="font-body text-xs text-[#4d4635]/60 tracking-[0.2em] uppercase mt-2">
          © {new Date().getFullYear()} GEMONE DIAMOND. ALL RIGHTS RESERVED. BESPOKE LAB-GROWN LUXURY.
        </div>
      </div>
    </footer>
  );
};
