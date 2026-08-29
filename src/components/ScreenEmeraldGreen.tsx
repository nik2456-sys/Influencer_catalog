import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Eye } from 'lucide-react';
import { CATALOG_PRODUCTS } from '../data/catalog';

interface ScreenEmeraldGreenProps {
  onOpenLightbox: (imageUrl: string, title: string, sku: string) => void;
}

export const ScreenEmeraldGreen: React.FC<ScreenEmeraldGreenProps> = ({
  onOpenLightbox,
}) => {
  const product = CATALOG_PRODUCTS.find((p) => p.sku === 'GD-CP-303')!;

  const mainPhoto = product.primaryImage;
  const bottomPhoto = product.secondaryImages[0];
  const bgPhoto = product.secondaryImages[1];

  return (
    <section id="screen-emerald-green" className="w-full py-16 md:py-24 px-5 md:px-12 lg:px-20 max-w-[1440px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Left: Asymmetric Magazine Collage (7 columns) */}
        <div className="lg:col-span-7 relative h-[520px] sm:h-[620px] lg:h-[700px] w-full">
          {/* Secondary Photo 2: Top Left Background (Rotated -4deg) */}
          <motion.div
            initial={{ opacity: 0, rotate: -8, scale: 0.95 }}
            whileInView={{ opacity: 1, rotate: -4, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="absolute top-[8%] left-[4%] w-[42%] aspect-[4/5] z-0 bg-white p-2 rounded-[2px] shadow-[0_6px_25px_rgba(51,40,0,0.06)] border border-[#d0c5af]/40 cursor-pointer hover:rotate-0 hover:z-30 transition-all duration-500"
            onClick={() => onOpenLightbox(bgPhoto, `${product.name} (Lifestyle Frame)`, product.sku)}
          >
            <img
              src={bgPhoto}
              alt="Emerald Cut Lifestyle Profile"
              className="w-full h-full object-cover rounded-[1px]"
            />
          </motion.div>

          {/* Main Large Angled Photo: Center-Right (Rotated -2deg) */}
          <motion.div
            initial={{ opacity: 0, y: 30, rotate: 0 }}
            whileInView={{ opacity: 1, rotate: -2, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="absolute top-0 right-[6%] w-[70%] sm:w-[68%] aspect-[3/4] z-10 bg-white p-3 sm:p-4 rounded-[4px] shadow-[0_12px_35px_rgba(51,40,0,0.1)] border border-[#d0c5af]/50 cursor-pointer hover:rotate-0 hover:-translate-y-2 hover:shadow-[0_18px_45px_rgba(51,40,0,0.15)] transition-all duration-700 group"
            onClick={() => onOpenLightbox(mainPhoto, product.name, product.sku)}
          >
            <img
              src={mainPhoto}
              alt="Emerald Cut Green Halo Master View"
              className="w-full h-full object-cover rounded-[2px] group-hover:scale-[1.02] transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="px-4 py-2 bg-white/95 rounded-full text-xs uppercase tracking-[0.16em] text-[#1b1c1c] font-medium shadow flex items-center gap-2">
                <Eye className="w-3.5 h-3.5 text-[#735c00]" /> Inspect Green Chroma
              </span>
            </div>
          </motion.div>

          {/* Secondary Photo 1: Bottom Left (Rotated +3deg) */}
          <motion.div
            initial={{ opacity: 0, y: 30, rotate: 0 }}
            whileInView={{ opacity: 1, rotate: 3, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="absolute bottom-[2%] left-0 w-[48%] sm:w-[46%] aspect-square z-20 bg-white p-2.5 sm:p-3 rounded-[3px] shadow-[0_8px_30px_rgba(51,40,0,0.12)] border border-[#d0c5af]/50 cursor-pointer hover:rotate-0 hover:-translate-y-1 hover:shadow-[0_14px_40px_rgba(51,40,0,0.16)] transition-all duration-500 group"
            onClick={() => onOpenLightbox(bottomPhoto, `${product.name} (Gallery Detail)`, product.sku)}
          >
            <img
              src={bottomPhoto}
              alt="Emerald Cut Green Halo Detail"
              className="w-full h-full object-cover rounded-[2px] group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="px-3 py-1.5 bg-white/95 rounded-full text-[10px] uppercase tracking-[0.14em] text-[#1b1c1c] font-medium shadow">
                Gallery Angle
              </span>
            </div>
          </motion.div>
        </div>

        {/* Right: Product Details & Selection (5 columns) */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 flex flex-col justify-center"
        >
          {/* SKU Pill */}
          <div className="flex items-center gap-3 mb-3">
            <span className="font-sans text-xs uppercase tracking-[0.2em] font-semibold text-[#735c00] bg-[#ffe088]/25 px-3 py-1 rounded-[3px] border border-[#735c00]/30">
              SKU: {product.sku}
            </span>
            <span className="text-xs uppercase tracking-wider text-[#7f7663]">
              • High Jewelry Edition
            </span>
          </div>

          {/* Product Title */}
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1b1c1c] font-normal leading-tight mb-4">
            {product.name}
          </h2>

          {/* Description */}
          <p className="font-sans text-sm sm:text-base text-[#4d4635] leading-relaxed font-light">
            {product.description}
          </p>
        </motion.div>
      </div>
    </section>
  );
};
