import React from 'react';
import { Instagram } from 'lucide-react';
import { BRAND_ASSETS, SCREENS } from '../data/catalog';

interface HeaderProps {
  currentScreenId: string;
  onNavigate: (screenId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentScreenId,
  onNavigate,
}) => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#fbf9f8]/90 backdrop-blur-md border-b border-[#d0c5af]/25 transition-all duration-300">
      <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-20 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          id="nav-brand-logo-btn"
          onClick={() => onNavigate('cover')}
          className="flex items-center cursor-pointer transition-transform duration-300 hover:opacity-90 group focus:outline-none"
          aria-label="Gemone Diamond Home"
        >
          <img
            src={BRAND_ASSETS.headerLogo}
            alt="Gemone Diamond Logo"
            className="h-10 sm:h-12 md:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </button>

        {/* Center Screen Quick Selector (Desktop) */}
        <nav className="hidden lg:flex items-center space-x-6 text-[13px] tracking-[0.18em] uppercase text-[#4d4635] font-body">
          {SCREENS.map((screen) => {
            const isActive = currentScreenId === screen.id;
            return (
              <button
                key={screen.id}
                id={`nav-link-${screen.id}`}
                onClick={() => onNavigate(screen.id)}
                className={`transition-all duration-200 py-1 relative cursor-pointer ${
                  isActive
                    ? 'text-[#735c00] font-semibold'
                    : 'text-[#4d4635]/80 hover:text-[#735c00]'
                }`}
              >
                {screen.title}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#d4af37] animate-fade-in" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Action Controls */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          {/* Direct Instagram Link Button */}
          <a
            id="header-instagram-contact-btn"
            href="https://www.instagram.com/gemonellc/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 text-xs tracking-[0.14em] uppercase font-medium rounded-[4px] bg-[#735c00] hover:bg-[#554300] text-white shadow-xs transition-all duration-300 flex items-center gap-2 cursor-pointer"
          >
            <Instagram className="w-3.5 h-3.5 text-[#ffe088]" />
            <span>@gemonellc</span>
          </a>
        </div>
      </div>
    </header>
  );
};
