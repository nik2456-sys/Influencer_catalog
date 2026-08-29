import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Gem, Check, ShieldCheck, Printer, Sparkles, Share2 } from 'lucide-react';
import { CATALOG_PRODUCTS } from '../data/catalog';

interface SpecSheetDrawerProps {
  productId: string | null;
  onClose: () => void;
  onOpenInquiry: (sku: string) => void;
}

export const SpecSheetDrawer: React.FC<SpecSheetDrawerProps> = ({
  productId,
  onClose,
  onOpenInquiry,
}) => {
  if (!productId) return null;

  const product = CATALOG_PRODUCTS.find((p) => p.id === productId);
  if (!product) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          className="w-full max-w-lg bg-[#fbf9f8] h-full shadow-2xl border-l border-[#d0c5af]/50 p-6 md:p-8 overflow-y-auto flex flex-col justify-between"
        >
          <div>
            {/* Top Bar */}
            <div className="flex items-center justify-between pb-4 border-b border-[#d0c5af]/30">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-[#d4af37] rounded-full animate-pulse" />
                <span className="text-[11px] uppercase tracking-[0.2em] font-sans font-semibold text-[#735c00]">
                  Technical Diamond Dossier
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-[#f0eded] text-[#7f7663] hover:text-[#1b1c1c] transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Product Title & SKU */}
            <div className="my-6">
              <div className="text-xs uppercase tracking-[0.2em] text-[#7f7663] mb-1">
                SKU: {product.sku}
              </div>
              <h3 className="font-serif text-2xl md:text-3xl text-[#1b1c1c] font-normal">
                {product.name}
              </h3>
              <p className="text-xs uppercase tracking-widest text-[#735c00] font-medium mt-1">
                {product.category}
              </p>
            </div>

            {/* Product Image Thumbnail */}
            <div className="relative aspect-[16/10] bg-white rounded-[4px] overflow-hidden border border-[#d0c5af]/40 mb-6 shadow-xs">
              <img
                src={product.primaryImage}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* 4Cs Diamond Matrix */}
            <div className="mb-6">
              <h4 className="text-xs uppercase tracking-[0.16em] font-semibold text-[#1b1c1c] mb-3 flex items-center gap-1.5">
                <Gem className="w-4 h-4 text-[#735c00]" />
                <span>The 4Cs Diamond Standards</span>
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className="bg-white p-3 rounded-[3px] border border-[#d0c5af]/40 text-center">
                  <div className="text-[10px] uppercase text-[#7f7663] tracking-wider">Carat</div>
                  <div className="text-xs font-semibold text-[#1b1c1c] mt-0.5">{product.carat}</div>
                </div>
                <div className="bg-white p-3 rounded-[3px] border border-[#d0c5af]/40 text-center">
                  <div className="text-[10px] uppercase text-[#7f7663] tracking-wider">Cut</div>
                  <div className="text-xs font-semibold text-[#1b1c1c] mt-0.5">{product.cut.split(' ')[0]}</div>
                </div>
                <div className="bg-white p-3 rounded-[3px] border border-[#d0c5af]/40 text-center">
                  <div className="text-[10px] uppercase text-[#7f7663] tracking-wider">Color</div>
                  <div className="text-xs font-semibold text-[#1b1c1c] mt-0.5">{product.color.split(' ')[0]}</div>
                </div>
                <div className="bg-white p-3 rounded-[3px] border border-[#d0c5af]/40 text-center">
                  <div className="text-[10px] uppercase text-[#7f7663] tracking-wider">Clarity</div>
                  <div className="text-xs font-semibold text-[#1b1c1c] mt-0.5">{product.clarity}</div>
                </div>
              </div>
            </div>

            {/* Comprehensive Specifications Table */}
            <div className="mb-6 bg-white rounded-[4px] border border-[#d0c5af]/40 p-4 shadow-xs">
              <h4 className="text-xs uppercase tracking-[0.15em] font-semibold text-[#1b1c1c] mb-3">
                Mounting & Architecture
              </h4>
              <dl className="divide-y divide-[#d0c5af]/25 text-xs">
                <div className="py-2 flex justify-between">
                  <dt className="text-[#7f7663]">Precious Metal</dt>
                  <dd className="font-medium text-[#1b1c1c]">{product.metal}</dd>
                </div>
                {product.specs.map((item, idx) => (
                  <div key={idx} className="py-2 flex justify-between">
                    <dt className="text-[#7f7663]">{item.label}</dt>
                    <dd className="font-medium text-[#1b1c1c]">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Certification Badge */}
            <div className="bg-[#f6f3f2] p-4 rounded-[4px] border border-[#d0c5af]/30 flex items-start gap-3 mb-6">
              <ShieldCheck className="w-5 h-5 text-[#735c00] shrink-0 mt-0.5" />
              <div className="text-xs">
                <span className="font-semibold text-[#1b1c1c] block mb-0.5">
                  IGI / GIA Laboratory Authenticity
                </span>
                <span className="text-[#4d4635] font-light leading-relaxed">
                  Each GEMONE diamond is laser inscribed with a unique serial number verifying ethical origin and conflict-free lab creation.
                </span>
              </div>
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-4 border-t border-[#d0c5af]/30 space-y-2.5">
            <button
              onClick={() => {
                onClose();
                onOpenInquiry(product.sku);
              }}
              className="w-full py-3 bg-[#735c00] hover:bg-[#554300] text-white text-xs uppercase tracking-[0.2em] font-medium rounded-[4px] shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#ffe088]" />
              <span>Inquire Loan for SKU: {product.sku}</span>
            </button>

            <button
              onClick={() => window.print()}
              className="w-full py-2.5 bg-white border border-[#d0c5af] hover:border-[#735c00] text-[#4d4635] text-xs uppercase tracking-[0.14em] font-medium rounded-[4px] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print Spec Card</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
