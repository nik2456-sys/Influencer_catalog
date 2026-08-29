import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { ScreenCover } from './components/ScreenCover';
import { ScreenMovalCut } from './components/ScreenMovalCut';
import { ScreenCushionCut } from './components/ScreenCushionCut';
import { ScreenRoundFloral } from './components/ScreenRoundFloral';
import { ScreenPrincessCut } from './components/ScreenPrincessCut';
import { ScreenEmeraldGreen } from './components/ScreenEmeraldGreen';
import { ScreenSocialJourney } from './components/ScreenSocialJourney';
import { ScreenThankYou } from './components/ScreenThankYou';
import { Footer } from './components/Footer';
import { LightboxModal } from './components/LightboxModal';
import { ScreenNavigator } from './components/ScreenNavigator';

export default function App() {
  const [currentScreenId, setCurrentScreenId] = useState('cover');

  // Lightbox state
  const [lightboxState, setLightboxState] = useState<{
    isOpen: boolean;
    imageUrl: string;
    title: string;
    sku: string;
  }>({
    isOpen: false,
    imageUrl: '',
    title: '',
    sku: '',
  });

  // Scroll spy to track currently active section in continuous lookbook view
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id.replace('screen-', '');
          setCurrentScreenId(id);
        }
      });
    }, observerOptions);

    const sectionElements = document.querySelectorAll('section[id^="screen-"]');
    sectionElements.forEach((el) => observer.observe(el));

    return () => {
      sectionElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const handleNavigate = (screenId: string) => {
    setCurrentScreenId(screenId);
    const targetElement = document.getElementById(`screen-${screenId}`);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenLightbox = (imageUrl: string, title: string, sku: string) => {
    setLightboxState({
      isOpen: true,
      imageUrl,
      title,
      sku,
    });
  };

  return (
    <div className="min-h-screen bg-[#fbf9f8] text-[#1b1c1c] font-sans selection:bg-[#d4af37]/30 selection:text-[#554300] relative">
      <div className="flex flex-col min-h-screen">
        {/* Header Navigation */}
        <Header
          currentScreenId={currentScreenId}
          onNavigate={handleNavigate}
        />

        {/* Main Lookbook Screens Flow */}
        <main className="flex-grow">
          {/* Screen 1: Cover */}
          <ScreenCover
            onExplore={() => handleNavigate('moval-cut')}
          />

          {/* Subtle Lookbook Divider */}
          <div className="w-full max-w-[1440px] mx-auto px-20">
            <div className="h-[1px] bg-[#d0c5af]/25" />
          </div>

          {/* Screen 2: Moval Cut Accent Ring (GD-LS-101) */}
          <ScreenMovalCut
            onOpenLightbox={handleOpenLightbox}
          />

          <div className="w-full max-w-[1440px] mx-auto px-20">
            <div className="h-[1px] bg-[#d0c5af]/25" />
          </div>

          {/* Screen 3: Cushion Cut Three Stone Ring (GD-EB-202) */}
          <ScreenCushionCut
            onOpenLightbox={handleOpenLightbox}
          />

          <div className="w-full max-w-[1440px] mx-auto px-20">
            <div className="h-[1px] bg-[#d0c5af]/25" />
          </div>

          {/* Screen 4: Round Cut with Floral Design Ring (GD-HE-404) */}
          <ScreenRoundFloral
            onOpenLightbox={handleOpenLightbox}
          />

          {/* Screen 5: Princess Cut Accent Ring (GD-MB-505) */}
          <ScreenPrincessCut
            onOpenLightbox={handleOpenLightbox}
          />

          {/* Screen 6: Emerald Cut Green Halo Ring (GD-CP-303) */}
          <ScreenEmeraldGreen
            onOpenLightbox={handleOpenLightbox}
          />

          <div className="w-full max-w-[1440px] mx-auto px-20">
            <div className="h-[1px] bg-[#d0c5af]/25" />
          </div>

          {/* Screen 7: Follow Our Journey (Social Channels) */}
          <ScreenSocialJourney />

          {/* Screen 8: Thank You / Closing */}
          <ScreenThankYou
            onReturnToStart={() => handleNavigate('cover')}
          />
        </main>

        {/* Footer Component */}
        <Footer
          onBackToTop={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          onNavigate={handleNavigate}
        />

        {/* Floating Screen Navigator & Back-to-Top */}
        <ScreenNavigator
          currentScreenId={currentScreenId}
          onNavigate={handleNavigate}
        />
      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={lightboxState.isOpen}
        imageUrl={lightboxState.imageUrl}
        title={lightboxState.title}
        sku={lightboxState.sku}
        onClose={() => setLightboxState((prev) => ({ ...prev, isOpen: false }))}
      />
    </div>
  );
}
