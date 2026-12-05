import React, { useRef, useState } from 'react';
import { ArrowUpRight, FlaskConical, Plus, Sparkles } from 'lucide-react';
import { LabType, UselessProduct } from '../data/products';
import { ProductIllustration } from './ProductIllustration';
import { audioEngine } from '../utils/audioEngine';
import { formatINR } from '../utils/currency';

interface ProductCardProps {
  product: UselessProduct;
  onAddToCart: (product: UselessProduct) => void;
  onInspect: (product: UselessProduct) => void;
  onOpenLab: (lab: LabType) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onInspect,
  onOpenLab,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, spotX: 50, spotY: 50 });
  const [addedFlash, setAddedFlash] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateY = ((x - centerX) / centerX) * 6;
    const rotateX = -((y - centerY) / centerY) * 6;
    setTilt({
      rotateX,
      rotateY,
      spotX: (x / rect.width) * 100,
      spotY: (y / rect.height) * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, spotX: 50, spotY: 50 });
  };

  const handleBuy = (e: React.MouseEvent) => {
    e.stopPropagation();
    audioEngine.playLuxuryClick(720);
    onAddToCart(product);
    setAddedFlash(true);
    window.setTimeout(() => setAddedFlash(false), 900);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => {
        audioEngine.playLuxuryClick(520);
        onInspect(product);
      }}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: 'transform 0.18s ease-out',
      }}
      className="group relative flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-zinc-950/90 p-5 cursor-pointer overflow-hidden hover:border-[#B4F000]/50 transition-colors"
    >
      {/* Dynamic cursor spotlight */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(380px circle at ${tilt.spotX}% ${tilt.spotY}%, rgba(180, 240, 0, 0.09), transparent 60%)`,
        }}
      />

      {/* Top Metadata Bar */}
      <div className="relative z-10 flex items-center justify-between gap-2 mb-4">
        <span className="font-tech text-[10px] tracking-widest uppercase px-2.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400">
          {product.sku}
        </span>
        <span className="inline-flex items-center gap-1 font-tech text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#B4F000]/10 text-[#B4F000] border border-[#B4F000]/25">
          <Sparkles className="w-2.5 h-2.5" />
          {product.badge}
        </span>
      </div>

      {/* Product Visual Stage */}
      <div className="relative z-10 h-48 rounded-xl bg-gradient-to-b from-zinc-900/70 to-zinc-950 border border-zinc-800/70 flex items-center justify-center p-4 mb-5 overflow-hidden">
        <div className="w-40 h-40 group-hover:scale-105 transition-transform duration-500">
          <ProductIllustration type={product.visualType} />
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            audioEngine.playLuxuryClick(620);
            onOpenLab(product.labType);
          }}
          title="Test this product in the live simulation lab"
          className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-950/90 border border-zinc-700/80 text-[11px] font-tech text-zinc-300 hover:border-[#B4F000] hover:text-[#B4F000] transition-colors"
        >
          <FlaskConical className="w-3 h-3" />
          Test Live
        </button>
      </div>

      {/* Title & Copy */}
      <div className="relative z-10 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-tech text-[11px] uppercase tracking-wider text-zinc-500 mb-1">
              {product.category} · {product.edition}
            </p>
            <h3 className="text-xl font-semibold tracking-tight text-zinc-100 group-hover:text-[#B4F000] transition-colors">
              {product.name}
            </h3>
          </div>
          <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-[#B4F000] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1" />
        </div>

        <p className="mt-2 text-sm text-zinc-400 leading-relaxed line-clamp-2">
          {product.tagline}
        </p>

        {/* Telemetry Grid */}
        <div className="mt-4 grid grid-cols-2 gap-2 pt-3 border-t border-zinc-900">
          <div className="rounded-lg bg-zinc-900/60 px-2.5 py-1.5">
            <span className="block font-tech text-[9px] uppercase text-zinc-500">
              Uselessness
            </span>
            <span className="font-tech text-xs font-semibold text-[#B4F000]">
              {product.uselessnessScore}%
            </span>
          </div>
          <div className="rounded-lg bg-zinc-900/60 px-2.5 py-1.5">
            <span className="block font-tech text-[9px] uppercase text-zinc-500">
              Practical Yield
            </span>
            <span className="font-tech text-xs font-semibold text-zinc-200">
              {product.practicalValue}
            </span>
          </div>
        </div>
      </div>

      {/* Price & CTA */}
      <div className="relative z-10 mt-5 pt-4 border-t border-zinc-800/80 flex items-center justify-between gap-3">
        <div>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-white">{formatINR(product.price)}</span>
            <span className="text-xs font-tech text-zinc-500 line-through">
              {formatINR(product.compareAtPrice)}
            </span>
          </div>
          <span className="font-tech text-[10px] text-amber-400/90">
            Only {product.stockLeft} unnecessary units left
          </span>
        </div>

        <button
          type="button"
          onClick={handleBuy}
          className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-semibold text-xs tracking-wide transition-all cursor-pointer ${
            addedFlash
              ? 'bg-white text-zinc-950 scale-95'
              : 'bg-[#B4F000] text-zinc-950 hover:bg-[#c8ff1a] shadow-[0_0_20px_rgba(180,240,0,0.2)]'
          }`}
        >
          <Plus className="w-3.5 h-3.5" />
          {addedFlash ? 'Acquired!' : 'Acquire'}
        </button>
      </div>
    </div>
  );
};
