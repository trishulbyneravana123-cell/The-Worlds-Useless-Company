import React, { useState } from 'react';
import { Award, Download, Minus, Plus, ShoppingBag, Sparkles, Trash2, X } from 'lucide-react';
import { UselessProduct } from '../data/products';
import { audioEngine } from '../utils/audioEngine';
import { formatINR } from '../utils/currency';

export interface CartItem {
  product: UselessProduct;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemove,
  onClearCart,
}) => {
  const [giftWrapNothing, setGiftWrapNothing] = useState(false);
  const [pigeonShipping, setPigeonShipping] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [promoStatus, setPromoStatus] = useState<'none' | 'surcharge' | 'rejected'>('none');
  const [buyerName, setBuyerName] = useState('Distinguished Patron');
  const [certificate, setCertificate] = useState<{
    serial: string;
    total: number;
    itemCount: number;
    recipient: string;
  } | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const extras = (giftWrapNothing ? 3500 : 0) + (pigeonShipping ? 4999 : 0);
  const exclusivitySurcharge = promoStatus === 'surcharge' ? Math.round((subtotal + extras) * 0.2) : 0;
  const total = subtotal + extras + exclusivitySurcharge;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promoCode.trim().toUpperCase();
    if (cleaned === 'USELESS20' || cleaned === 'VIP') {
      audioEngine.playPrestigeChime();
      setPromoStatus('surcharge');
    } else {
      audioEngine.playLuxuryClick(320);
      setPromoStatus('rejected');
    }
  };

  const handleCheckout = () => {
    audioEngine.playPrestigeChime();
    const serial = `NUL-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
    const count = items.reduce((acc, i) => acc + i.quantity, 0);
    setCertificate({
      serial,
      total,
      itemCount: count,
      recipient: buyerName.trim() || 'Distinguished Patron',
    });
    onClearCart();
  };

  const downloadCertificateSvg = () => {
    if (!certificate) return;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="560" viewBox="0 0 900 560">
  <rect width="900" height="560" fill="#09090B"/>
  <rect x="24" y="24" width="852" height="512" rx="18" fill="none" stroke="#B4F000" stroke-width="2" stroke-opacity="0.7"/>
  <rect x="36" y="36" width="828" height="488" rx="12" fill="none" stroke="#3F3F46" stroke-width="1"/>
  <text x="450" y="96" text-anchor="middle" fill="#B4F000" font-family="monospace" font-size="14" letter-spacing="4">THE WORLD'S MOST USELESS COMPANY™</text>
  <text x="450" y="160" text-anchor="middle" fill="#F5F5F0" font-family="Georgia, serif" font-size="42" font-style="italic">Certificate of Unnecessary Ownership</text>
  <text x="450" y="220" text-anchor="middle" fill="#A1A1AA" font-family="sans-serif" font-size="16">This officially certifies that</text>
  <text x="450" y="270" text-anchor="middle" fill="#FFFFFF" font-family="Georgia, serif" font-size="34">${certificate.recipient.replace(/[<>&'"]/g, '')}</text>
  <text x="450" y="322" text-anchor="middle" fill="#D4D4D8" font-family="sans-serif" font-size="16">heroically exchanged ${formatINR(certificate.total).replace(/[<>&'"]/g, '')} for ${certificate.itemCount} completely useless object(s)</text>
  <text x="450" y="352" text-anchor="middle" fill="#D4D4D8" font-family="sans-serif" font-size="16">achieving a certified Practical Utility Yield of 0.000%.</text>
  <line x1="180" y1="415" x2="720" y2="415" stroke="#27272A"/>
  <text x="200" y="455" fill="#71717A" font-family="monospace" font-size="13">SERIAL: ${certificate.serial}</text>
  <text x="700" y="455" text-anchor="end" fill="#B4F000" font-family="monospace" font-size="13">STATUS: IRREVOCABLY PRESTIGIOUS</text>
</svg>`;
    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${certificate.serial}-certificate.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm" onClick={onClose}>
      <div
        className="w-full max-w-md bg-zinc-950 border-l border-zinc-800 h-full flex flex-col justify-between p-6 overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-[#B4F000]" />
              <h3 className="text-lg font-bold text-white">Your Bag of Nothing</h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {certificate ? (
            <div className="mt-6 rounded-2xl border border-[#B4F000]/50 bg-zinc-900/60 p-6 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#B4F000]/15 border border-[#B4F000]/40 flex items-center justify-center mx-auto">
                <Award className="w-6 h-6 text-[#B4F000]" />
              </div>
              <div className="font-tech text-[10px] uppercase tracking-widest text-[#B4F000]">
                Transaction Pointlessly Complete
              </div>
              <h4 className="font-editorial text-3xl italic text-white">
                Certificate of Unnecessary Ownership
              </h4>
              <p className="text-xs text-zinc-300 leading-relaxed">
                Issued to <strong className="text-white">{certificate.recipient}</strong> for
                acquiring <strong className="text-white">{certificate.itemCount}</strong> non-useful
                artifact(s) totaling <strong className="text-[#B4F000]">{formatINR(certificate.total)}</strong>.
              </p>
              <div className="rounded-xl bg-zinc-950 border border-zinc-800 p-3 font-tech text-xs text-zinc-400">
                Serial: <span className="text-white">{certificate.serial}</span>
              </div>
              <button
                type="button"
                onClick={downloadCertificateSvg}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#B4F000] text-zinc-950 font-semibold text-xs hover:bg-[#cbff29] cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Download Official Certificate (.SVG)
              </button>
              <button
                type="button"
                onClick={() => setCertificate(null)}
                className="text-xs font-tech text-zinc-400 hover:text-white cursor-pointer"
              >
                Continue Wasting Money →
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-20 text-center space-y-3">
              <p className="text-zinc-400 text-sm">
                Your bag currently holds literal nothing—which is still slightly too practical.
              </p>
              <p className="font-tech text-xs text-zinc-600">
                Add Bottled Silence™ or an Invisible Umbrella™ to begin.
              </p>
            </div>
          ) : (
            <div className="mt-5 space-y-4">
              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="p-3.5 rounded-2xl border border-zinc-800 bg-zinc-900/40 flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-tech text-[10px] text-zinc-500">{product.sku}</div>
                    <div className="font-semibold text-sm text-white">{product.name}</div>
                    <div className="font-tech text-xs text-[#B4F000] mt-0.5">
                      {formatINR(product.price * quantity)}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(product.id, -1)}
                      className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:border-zinc-600 cursor-pointer"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="font-tech text-xs w-5 text-center">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(product.id, 1)}
                      className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:border-zinc-600 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemove(product.id)}
                      className="p-1.5 rounded-lg text-zinc-500 hover:text-rose-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}

              {/* Absurd Luxury Upgrades */}
              <div className="pt-3 border-t border-zinc-800 space-y-2.5">
                <label className="flex items-center justify-between p-3 rounded-xl border border-zinc-800 bg-zinc-900/30 cursor-pointer">
                  <div>
                    <div className="text-xs font-semibold text-zinc-200">
                      Gift Wrap in Nothing™
                    </div>
                    <div className="font-tech text-[10px] text-zinc-500">
                      Invisible ribbon on an empty concept
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-tech text-xs text-[#B4F000]">+₹3,500</span>
                    <input
                      type="checkbox"
                      checked={giftWrapNothing}
                      onChange={(e) => setGiftWrapNothing(e.target.checked)}
                      className="accent-[#B4F000]"
                    />
                  </div>
                </label>

                <label className="flex items-center justify-between p-3 rounded-xl border border-zinc-800 bg-zinc-900/30 cursor-pointer">
                  <div>
                    <div className="text-xs font-semibold text-zinc-200">
                      Artisanal Carrier Pigeon Dispatch
                    </div>
                    <div className="font-tech text-[10px] text-zinc-500">
                      Arrives whenever the bird feels inspired
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-tech text-xs text-[#B4F000]">+₹4,999</span>
                    <input
                      type="checkbox"
                      checked={pigeonShipping}
                      onChange={(e) => setPigeonShipping(e.target.checked)}
                      className="accent-[#B4F000]"
                    />
                  </div>
                </label>
              </div>

              {/* Reverse Promo Code */}
              <form onSubmit={handleApplyPromo} className="pt-2 space-y-2">
                <label className="block font-tech text-[10px] uppercase tracking-wider text-zinc-500">
                  Exclusivity Code (Try: USELESS20)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Enter USELESS20"
                    className="flex-1 px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-tech text-white focus:outline-none focus:border-[#B4F000]"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-2 rounded-xl border border-zinc-700 text-xs font-tech text-zinc-200 hover:border-[#B4F000] cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoStatus === 'surcharge' && (
                  <p className="font-tech text-[11px] text-[#B4F000]">
                    USELESS20 accepted! We added +20% to your total for elevated exclusivity.
                  </p>
                )}
                {promoStatus === 'rejected' && (
                  <p className="font-tech text-[11px] text-amber-400">
                    Discounts are deeply unprestigious. Try USELESS20 to pay more.
                  </p>
                )}
              </form>

              <div>
                <label className="block font-tech text-[10px] uppercase tracking-wider text-zinc-500 mb-1.5">
                  Name for Official Certificate
                </label>
                <input
                  type="text"
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white focus:outline-none focus:border-[#B4F000]"
                />
              </div>
            </div>
          )}
        </div>

        {items.length > 0 && !certificate && (
          <div className="pt-5 mt-6 border-t border-zinc-800 space-y-3">
            <div className="space-y-1 text-xs font-tech">
              <div className="flex justify-between text-zinc-400">
                <span>Useless Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              {extras > 0 && (
                <div className="flex justify-between text-zinc-400">
                  <span>Ceremonial Upgrades</span>
                  <span>+{formatINR(extras)}</span>
                </div>
              )}
              {exclusivitySurcharge > 0 && (
                <div className="flex justify-between text-[#B4F000]">
                  <span>USELESS20 Prestige Tax (+20%)</span>
                  <span>+{formatINR(exclusivitySurcharge)}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-zinc-800">
                <span>Total Regret</span>
                <span>{formatINR(total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#B4F000] text-zinc-950 font-bold text-sm hover:bg-[#cbff29] transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              Complete Simulated Acquisition ({formatINR(total)})
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
