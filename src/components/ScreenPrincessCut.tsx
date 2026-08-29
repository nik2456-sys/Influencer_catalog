import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Eye } from 'lucide-react';
import { CATALOG_PRODUCTS } from '../data/catalog';

interface ScreenPrincessCutProps {
  onOpenLightbox: (imageUrl: string, title: string, sku: string) => void;
}

export const ScreenPrincessCut: React.FC<ScreenPrincessCutProps> = ({
  onOpenLightbox,
}) => {
  const product = CATALOG_PRODUCTS.find((p) => p.sku === 'GD-MB-505')!;
  const [activeMainImage, setActiveMainImage] = useState(product.primaryImage);

  return (
    <section
      id="screen-princess-cut"
      className="w-full min-h-[85vh] lg:min-h-screen relative overflow-hidden flex flex-col justify-between py-16 md:py-24 my-8"
    >
      {/* Full Bleed Dominant Detail Image */}
      <div className="absolute inset-0 w-full h-full bg-[#f0eded]">
        <img
          src={activeMainImage}
          alt="Princess Cut Accent Ring Master Reflection"
          className="w-full h-full object-cover object-center transition-all duration-700"
        />
        {/* Ambient gradient for typography legibility */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#fbf9f8]/85 via-transparent to-black/30 pointer-events-none" />
      </div>

      {/* Top Left Anchored Product Information */}
      <div className="relative z-10 max-w-lg px-6 md:px-16 lg:px-24 pt-8 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white/90 backdrop-blur-md p-6 sm:p-8 rounded-[4px] border border-[#d0c5af]/40 shadow-[0_8px_30px_rgba(51,40,0,0.06)] pointer-events-auto transition-all duration-300"
        >
          <div className="flex items-center justify-between mb-2.5">
            <span className="inline-block px-3 py-0.5 bg-[#ffe088]/30 border border-[#735c00]/30 rounded text-[11px] uppercase tracking-[0.2em] font-sans font-semibold text-[#735c00]">
              SKU: {product.sku}
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1b1c1c] font-normal leading-tight mb-3">
            {product.name}
          </h2>

          <p className="font-sans text-sm text-[#4d4635] leading-relaxed font-light mb-6">
            {product.description}
          </p>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenLightbox(activeMainImage, product.name, product.sku)}
              className="px-5 py-3 bg-[#735c00] hover:bg-[#554300] text-white text-xs uppercase tracking-wider rounded-[4px] shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-all"
              title="Inspect Image Fullscreen"
            >
              <Eye className="w-4 h-4" />
              <span>Inspect 4K Facets</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Right Floating Secondary Thumbnails */}
      <div className="relative z-10 self-end px-6 md:px-16 lg:px-24 pb-8 flex flex-col items-end gap-3">
        <div className="flex gap-4">
          {[product.primaryImage, ...product.secondaryImages].map((imgUrl, index) => {
            const isThumbActive = activeMainImage === imgUrl;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onClick={() => setActiveMainImage(imgUrl)}
                className={`w-20 h-28 sm:w-28 sm:h-36 bg-white rounded-[4px] shadow-[0_8px_30px_rgba(51,40,0,0.15)] overflow-hidden border transition-all duration-300 cursor-pointer hover:-translate-y-1 group ${
                  isThumbActive ? 'border-[#d4af37] ring-2 ring-[#d4af37]' : 'border-white/80 opacity-90'
                }`}
              >
                <img
                  src={imgUrl}
                  alt={`Thumbnail perspective ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
