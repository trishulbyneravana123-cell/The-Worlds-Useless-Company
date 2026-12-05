import React from 'react';
import { FlaskConical, ShieldAlert, Star, X } from 'lucide-react';
import { LabType, UselessProduct } from '../data/products';
import { ProductIllustration } from './ProductIllustration';
import { audioEngine } from '../utils/audioEngine';
import { formatINR } from '../utils/currency';

interface ProductModalProps {
  product: UselessProduct | null;
  onClose: () => void;
  onAddToCart: (product: UselessProduct) => void;
  onOpenLab: (lab: LabType) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onOpenLab,
}) => {
  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl rounded-3xl border border-zinc-800 bg-zinc-950 p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid md:grid-cols-12 gap-7">
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="h-64 rounded-2xl border border-zinc-800 bg-gradient-to-b from-zinc-900 to-zinc-950 flex items-center justify-center p-6">
              <div className="w-48 h-48">
                <ProductIllustration type={product.visualType} />
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                audioEngine.playLuxuryClick(620);
                onClose();
                onOpenLab(product.labType);
              }}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl border border-zinc-800 bg-zinc-900/70 text-xs font-tech text-zinc-200 hover:border-[#B4F000] hover:text-[#B4F000] cursor-pointer"
            >
              <FlaskConical className="w-4 h-4" />
              Open in Live R&D Simulator
            </button>
          </div>

          <div className="md:col-span-7 flex flex-col justify-between space-y-5">
            <div>
              <div className="flex items-center gap-2 font-tech text-[11px] text-zinc-500 uppercase tracking-widest">
                <span>{product.sku}</span>
                <span>·</span>
                <span className="text-[#B4F000]">{product.edition}</span>
              </div>

              <h3 className="text-3xl font-bold text-white mt-2">{product.name}</h3>
              <p className="font-editorial italic text-xl text-zinc-400">{product.subtitle}</p>

              <p className="mt-4 text-sm text-zinc-300 leading-relaxed">{product.description}</p>

              <div className="mt-4 p-3.5 rounded-xl bg-[#B4F000]/5 border border-[#B4F000]/25">
                <span className="font-tech text-[10px] uppercase tracking-wider text-[#B4F000] block mb-1">
                  Why Buy Something You Don’t Need?
                </span>
                <p className="text-xs text-zinc-200 leading-relaxed">{product.whyBuyIt}</p>
              </div>

              {/* Specs */}
              <div className="mt-5 grid grid-cols-2 gap-2.5">
                {product.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-xl bg-zinc-900/60 border border-zinc-800/80 p-2.5"
                  >
                    <span className="block font-tech text-[9px] uppercase text-zinc-500">
                      {spec.label}
                    </span>
                    <span className="font-tech text-xs text-zinc-100">{spec.value}</span>
                  </div>
                ))}
              </div>

              {/* Review */}
              {product.reviews[0] && (
                <div className="mt-5 p-3.5 rounded-xl bg-zinc-900/40 border border-zinc-800/80">
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-1 text-[#B4F000]">
                      {Array.from({ length: product.reviews[0].rating }).map((_, idx) => (
                        <Star key={idx} className="w-3 h-3 fill-current" />
                      ))}
                    </div>
                    <span className="font-tech text-[10px] text-zinc-500">
                      Verified Waste: {product.reviews[0].verifiedWaste}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-300 italic">“{product.reviews[0].quote}”</p>
                  <p className="font-tech text-[10px] text-zinc-500 mt-1.5">
                    — {product.reviews[0].author}, {product.reviews[0].role}
                  </p>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-zinc-800 flex items-center justify-between gap-4">
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-white">{formatINR(product.price)}</span>
                  <span className="font-tech text-xs text-zinc-500 line-through">
                    {formatINR(product.compareAtPrice)}
                  </span>
                </div>
                <div className="inline-flex items-center gap-1 font-tech text-[10px] text-zinc-500">
                  <ShieldAlert className="w-3 h-3 text-amber-400" />
                  100% Non-Refundable Prestige
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  audioEngine.playPrestigeChime();
                  onAddToCart(product);
                  onClose();
                }}
                className="px-6 py-3 rounded-xl bg-[#B4F000] text-zinc-950 font-semibold text-sm hover:bg-[#cbff29] cursor-pointer"
              >
                Acquire for {formatINR(product.price)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
