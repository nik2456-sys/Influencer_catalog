import React, { useState, useEffect } from 'react';
import { ArrowUp, ChevronLeft, ChevronRight, Layers, Sparkles, X } from 'lucide-react';
import { SCREENS } from '../data/catalog';

interface ScreenNavigatorProps {
  currentScreenId: string;
  onNavigate: (screenId: string) => void;
}

export const ScreenNavigator: React.FC<ScreenNavigatorProps> = ({
  currentScreenId,
  onNavigate,
}) => {
  const [showMenu, setShowMenu] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const currentIndex = SCREENS.findIndex((s) => s.id === currentScreenId);
  const prevScreen = currentIndex > 0 ? SCREENS[currentIndex - 1] : null;
  const nextScreen = currentIndex < SCREENS.length - 1 ? SCREENS[currentIndex + 1] : null;

  return (
    <>
      {/* Quick Screen Selector Modal / Sheet */}
      {showMenu && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-end sm:items-center justify-center p-4"
          onClick={() => setShowMenu(false)}
        >
          <div
            className="w-full max-w-md bg-[#fbf9f8] rounded-xl shadow-2xl border border-[#d0c5af]/50 p-6 animate-scale-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#d0c5af]/30 mb-4">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#735c00]" />
                <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#1b1c1c]">
                  Lookbook Screen Directory
                </span>
              </div>
              <button
                onClick={() => setShowMenu(false)}
                className="p-1 rounded-full text-[#7f7663] hover:text-[#1b1c1c]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1.5 max-h-[60vh] overflow-y-auto">
              {SCREENS.map((screen, idx) => {
                const isActive = currentScreenId === screen.id;
                return (
                  <button
                    key={screen.id}
                    onClick={() => {
                      onNavigate(screen.id);
                      setShowMenu(false);
                    }}
                    className={`w-full text-left px-3.5 py-2.5 rounded-[4px] text-xs flex items-center justify-between transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#ffe088]/30 text-[#735c00] font-semibold border border-[#735c00]/30'
                        : 'hover:bg-white text-[#4d4635]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] text-[#7f7663] font-mono w-4">
                        0{idx + 1}
                      </span>
                      <span>{screen.name}</span>
                    </div>
                    {screen.sku && (
                      <span className="text-[10px] uppercase tracking-wider text-[#7f7663] bg-white px-2 py-0.5 rounded border border-[#d0c5af]/40">
                        {screen.sku}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Floating Bottom Right Controls */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5">
        {/* Screen Directory Switcher Button */}
        <button
          onClick={() => setShowMenu(true)}
          className="h-11 px-3.5 rounded-full bg-white/95 backdrop-blur-md text-[#4d4635] hover:text-[#735c00] shadow-[0_4px_20px_rgba(51,40,0,0.08)] border border-[#d0c5af]/50 flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-medium transition-all hover:scale-105 cursor-pointer"
          title="Jump to Screen"
        >
          <Layers className="w-4 h-4 text-[#735c00]" />
          <span className="hidden sm:inline">
            {currentIndex + 1} / {SCREENS.length}
          </span>
        </button>

        {/* Previous Screen Jump */}
        {prevScreen && (
          <button
            onClick={() => onNavigate(prevScreen.id)}
            className="w-11 h-11 rounded-full bg-white/95 backdrop-blur-md text-[#4d4635] hover:text-[#735c00] shadow-[0_4px_20px_rgba(51,40,0,0.08)] border border-[#d0c5af]/50 flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
            title={`Previous: ${prevScreen.title}`}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        {/* Next Screen Jump */}
        {nextScreen && (
          <button
            onClick={() => onNavigate(nextScreen.id)}
            className="w-11 h-11 rounded-full bg-white/95 backdrop-blur-md text-[#4d4635] hover:text-[#735c00] shadow-[0_4px_20px_rgba(51,40,0,0.08)] border border-[#d0c5af]/50 flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
            title={`Next: ${nextScreen.title}`}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}

        {/* Back to top button */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={`w-11 h-11 rounded-full bg-white/95 backdrop-blur-md text-[#735c00] hover:text-[#554300] shadow-[0_4px_20px_rgba(51,40,0,0.08)] border border-[#d0c5af]/50 flex items-center justify-center transition-all duration-300 hover:scale-110 cursor-pointer ${
            showBackToTop ? 'opacity-100' : 'opacity-80'
          }`}
          aria-label="Back to Top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      </div>
    </>
  );
};
