import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ZoomIn, ZoomOut, RotateCw, Instagram } from 'lucide-react';

interface LightboxModalProps {
  isOpen: boolean;
  imageUrl: string;
  title: string;
  sku: string;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  isOpen,
  imageUrl,
  title,
  sku,
  onClose,
}) => {
  const [zoomLevel, setZoomLevel] = useState(1);

  if (!isOpen) return null;

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.5, 3));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.5, 1));
  const handleResetZoom = () => setZoomLevel(1);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 md:p-8">
        {/* Top Control Bar */}
        <div className="absolute top-4 left-4 right-4 md:top-6 md:left-8 md:right-8 flex items-center justify-between z-20 text-white">
          <div className="flex flex-col">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#d4af37] font-sans font-semibold">
              SKU: {sku}
            </span>
            <h3 className="font-serif text-lg md:text-xl text-white font-light">
              {title}
            </h3>
          </div>

          <div className="flex items-center gap-3">
            {/* Zoom Controls */}
            <div className="flex items-center bg-white/10 backdrop-blur-md rounded-full p-1 border border-white/20">
              <button
                onClick={handleZoomOut}
                disabled={zoomLevel <= 1}
                className="p-2 hover:bg-white/20 rounded-full transition-colors disabled:opacity-30 cursor-pointer"
                title="Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="px-2 text-xs font-mono">{Math.round(zoomLevel * 100)}%</span>
              <button
                onClick={handleZoomIn}
                disabled={zoomLevel >= 3}
                className="p-2 hover:bg-white/20 rounded-full transition-colors disabled:opacity-30 cursor-pointer"
                title="Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              {zoomLevel > 1 && (
                <button
                  onClick={handleResetZoom}
                  className="p-2 hover:bg-white/20 rounded-full transition-colors text-xs cursor-pointer"
                  title="Reset Zoom"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Instagram Contact Link */}
            <a
              href="https://www.instagram.com/gemonellc/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-[#d4af37] hover:bg-[#ffe088] text-[#1b1c1c] text-xs uppercase tracking-wider font-semibold rounded-full shadow transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Instagram className="w-3.5 h-3.5 text-[#554300]" />
              <span className="hidden sm:inline">Instagram</span>
            </a>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-2.5 bg-white/10 hover:bg-white/20 rounded-full transition-colors text-white cursor-pointer"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Center Main Stage */}
        <div className="relative w-full h-full flex items-center justify-center overflow-auto p-4 max-h-[85vh]">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: zoomLevel, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="flex items-center justify-center"
          >
            <img
              src={imageUrl}
              alt={title}
              className="max-h-[80vh] max-w-[90vw] object-contain rounded-[4px] shadow-2xl transition-transform duration-200"
              style={{ cursor: zoomLevel > 1 ? 'grab' : 'zoom-in' }}
              onClick={zoomLevel === 1 ? handleZoomIn : handleResetZoom}
            />
          </motion.div>
        </div>

        {/* Bottom Hint */}
        <div className="absolute bottom-4 text-center text-xs text-white/60 tracking-widest uppercase pointer-events-none">
          Click image or use controls to inspect facet precision • Press ESC to close
        </div>
      </div>
    </AnimatePresence>
  );
};
