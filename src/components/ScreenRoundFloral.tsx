import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Eye } from 'lucide-react';
import { CATALOG_PRODUCTS } from '../data/catalog';

interface ScreenRoundFloralProps {
  onOpenLightbox: (imageUrl: string, title: string, sku: string) => void;
}

export const ScreenRoundFloral: React.FC<ScreenRoundFloralProps> = ({
  onOpenLightbox,
}) => {
  const product = CATALOG_PRODUCTS.find((p) => p.sku === 'GD-HE-404')!;

  const allImages = [
    product.secondaryImages[0], // Left
    product.primaryImage,       // Center (Primary)
    product.secondaryImages[1], // Right
  ];

  return (
    <section id="screen-round-floral" className="w-full py-16 md:py-24 px-5 md:px-12 lg:px-20 max-w-[1440px] mx-auto">
      {/* Editorial Triptych Layout */}
      <div className="mb-14">
        {/* Triptych Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {allImages.map((imgUrl, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              className={`relative bg-white aspect-[4/5] flex items-center justify-center p-4 sm:p-6 lg:p-8 rounded-[4px] shadow-[0_4px_25px_rgba(51,40,0,0.04)] border transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_12px_35px_rgba(51,40,0,0.08)] cursor-pointer group ${
                index === 1 ? 'border-[#d0c5af]/50' : 'border-[#d0c5af]/30'
              }`}
              onClick={() => onOpenLightbox(imgUrl, `${product.name} (Triptych ${index + 1})`, product.sku)}
            >
              <img
                src={imgUrl}
                alt={`${product.name} editorial photograph ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Hover Inspect Cue */}
              <div className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="px-4 py-2 bg-white/95 rounded-full text-[11px] uppercase tracking-[0.15em] text-[#1b1c1c] font-medium shadow flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5 text-[#735c00]" /> Inspect Sapphire Petals
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Clean Caption Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto flex flex-col items-center gap-3"
        >
          <div className="flex items-center gap-3 text-sm">
            <span className="font-sans text-xs uppercase tracking-[0.2em] text-[#735c00] font-semibold">
              SKU: {product.sku}
            </span>
            <span className="w-1.5 h-1.5 bg-[#d0c5af] rounded-full" />
            <span className="font-sans text-xs uppercase tracking-[0.15em] text-[#4d4635]">
              Royal Blue Sapphires & Floral Milgrain
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#735c00] font-normal tracking-tight">
            {product.name}
          </h2>

          <p className="font-sans text-sm text-[#4d4635] max-w-lg leading-relaxed font-light mt-1">
            {product.description}
          </p>
        </motion.div>
      </div>
    </section>
  );
};
