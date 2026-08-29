import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Eye } from 'lucide-react';
import { CATALOG_PRODUCTS } from '../data/catalog';

interface ScreenMovalCutProps {
  onOpenLightbox: (imageUrl: string, title: string, sku: string) => void;
}

export const ScreenMovalCut: React.FC<ScreenMovalCutProps> = ({
  onOpenLightbox,
}) => {
  const product = CATALOG_PRODUCTS.find((p) => p.sku === 'GD-LS-101')!;

  return (
    <section id="screen-moval-cut" className="w-full py-16 md:py-24 px-5 md:px-12 lg:px-20 max-w-[1440px] mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Hero Image (8 columns) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
          className="md:col-span-8 relative aspect-[4/5] bg-white rounded-lg overflow-hidden group shadow-[0_4px_25px_rgba(51,40,0,0.06)] border border-[#d0c5af]/30 transition-all duration-500 cursor-pointer"
          onClick={() => onOpenLightbox(product.primaryImage, product.name, product.sku)}
        >
          <img
            src={product.primaryImage}
            alt="Moval Cut Accent Ring - Primary Hero View"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {/* Quick Hover Inspect Overlay */}
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <span className="px-5 py-2.5 bg-white/90 backdrop-blur-md rounded-full text-xs uppercase tracking-[0.16em] text-[#1b1c1c] font-medium shadow-md flex items-center gap-2">
              <Eye className="w-4 h-4 text-[#735c00]" /> Click to Inspect 4K Facets
            </span>
          </div>
        </motion.div>

        {/* Right Stacked Images & Details (4 columns) */}
        <div className="md:col-span-4 flex flex-col gap-6 justify-between">
          {/* Product Details Block */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-3 pt-2 order-last md:order-first"
          >
            <div className="flex items-center justify-between">
              <span className="font-sans text-xs uppercase tracking-[0.2em] text-[#7f7663] font-semibold">
                SKU: {product.sku}
              </span>
              <span className="text-xs uppercase tracking-wider text-[#735c00] font-medium">
                {product.carat} • {product.cut}
              </span>
            </div>

            <h2 className="font-serif text-3xl md:text-4xl text-[#1b1c1c] font-normal tracking-tight">
              {product.name}
            </h2>

            <p className="font-sans text-sm text-[#4d4635] leading-relaxed font-light mt-1">
              {product.description}
            </p>
          </motion.div>

          {/* Secondary Images Stack */}
          <div className="flex flex-col gap-6 flex-grow">
            {product.secondaryImages.map((imgUrl, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.1 * idx }}
                className="relative aspect-[4/5] bg-white rounded-lg overflow-hidden group shadow-[0_4px_20px_rgba(51,40,0,0.04)] border border-[#d0c5af]/25 cursor-pointer"
                onClick={() => onOpenLightbox(imgUrl, `${product.name} (View ${idx + 1})`, product.sku)}
              >
                <img
                  src={imgUrl}
                  alt={`${product.name} detail view ${idx + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full text-[11px] uppercase tracking-[0.15em] text-[#1b1c1c] font-medium shadow">
                    View Angle {idx + 1}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
