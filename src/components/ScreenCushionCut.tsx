import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Eye } from 'lucide-react';
import { CATALOG_PRODUCTS } from '../data/catalog';

interface ScreenCushionCutProps {
  onOpenLightbox: (imageUrl: string, title: string, sku: string) => void;
}

export const ScreenCushionCut: React.FC<ScreenCushionCutProps> = ({
  onOpenLightbox,
}) => {
  const product = CATALOG_PRODUCTS.find((p) => p.sku === 'GD-EB-202')!;

  return (
    <section id="screen-cushion-cut" className="w-full py-16 md:py-24 px-5 md:px-12 lg:px-20 max-w-[1440px] mx-auto">
      {/* Top Editorial Hero Image */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-8 w-full"
      >
        <div
          className="relative w-full aspect-[4/5] md:aspect-[16/11] max-h-[720px] overflow-hidden rounded-[4px] bg-[#f6f3f2] shadow-[0_4px_25px_rgba(51,40,0,0.06)] border border-[#d0c5af]/30 transition-all duration-500 group cursor-pointer"
          onClick={() => onOpenLightbox(product.primaryImage, product.name, product.sku)}
        >
          <img
            src={product.primaryImage}
            alt="Cushion Cut Three Stone Ring - Hero Front Reflection"
            className="w-full h-full object-cover object-center scale-100 transition-transform duration-700 hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <span className="px-5 py-2.5 bg-white/90 backdrop-blur-md rounded-full text-xs uppercase tracking-[0.16em] text-[#1b1c1c] font-medium shadow-md flex items-center gap-2">
              <Eye className="w-4 h-4 text-[#735c00]" /> Inspect 3.20 CT Center Cushion
            </span>
          </div>
        </div>
      </motion.div>

      {/* Secondary Imagery (Side-by-Side 2 columns) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-12">
        {product.secondaryImages.map((imgUrl, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: index * 0.15 }}
            className="relative aspect-[4/5] overflow-hidden rounded-[4px] bg-[#f6f3f2] shadow-[0_4px_20px_rgba(51,40,0,0.04)] border border-[#d0c5af]/30 group cursor-pointer"
            onClick={() => onOpenLightbox(imgUrl, `${product.name} (Angle ${index + 1})`, product.sku)}
          >
            <img
              src={imgUrl}
              alt={`${product.name} perspective ${index + 1}`}
              className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full text-[11px] uppercase tracking-[0.15em] text-[#1b1c1c] font-medium shadow">
                {index === 0 ? 'Side Profile & Gallery' : 'Under-Basket Craftsmanship'}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Product Details (Centered Layout) */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl mx-auto text-center flex flex-col items-center"
      >
        {/* SKU Pill */}
        <div className="inline-block px-4 py-1 mb-3 border border-[#7f7663]/25 rounded-full font-sans text-xs text-[#4d4635] tracking-[0.2em] uppercase bg-[#fbf9f8] shadow-xs font-semibold">
          SKU: {product.sku}
        </div>

        {/* Title */}
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#735c00] mb-3 font-normal tracking-tight">
          {product.name}
        </h2>

        {/* Description */}
        <p className="font-sans text-sm sm:text-base text-[#4d4635] leading-relaxed max-w-xl font-light">
          {product.description}
        </p>
      </motion.section>
    </section>
  );
};
