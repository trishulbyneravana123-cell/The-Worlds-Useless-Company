import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Banknote,
  Building2,
  CheckCircle2,
  CreditCard,
  Download,
  Loader2,
  Lock,
  Minus,
  Plus,
  QrCode,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { PRODUCTS, UselessProduct } from '../data/products';
import { ProductIllustration } from './ProductIllustration';
import { formatINR } from '../utils/currency';
import { audioEngine } from '../utils/audioEngine';

export interface CartItem {
  product: UselessProduct;
  quantity: number;
}

interface CartPageProps {
  items: CartItem[];
  onUpdateQty: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
  onClearCart: () => void;
  onAddToCart: (product: UselessProduct) => void;
  onBackToStore: () => void;
}

type PaymentMethod = 'upi' | 'card' | 'netbanking' | 'emi' | 'cod';
type UpiMode = 'id' | 'qr';

const UPI_APPS = [
  { id: 'gpay', name: 'Google Pay', handle: '@okicici' },
  { id: 'phonepe', name: 'PhonePe', handle: '@ybl' },
  { id: 'paytm', name: 'Paytm', handle: '@paytm' },
  { id: 'bhim', name: 'BHIM UPI', handle: '@upi' },
  { id: 'cred', name: 'CRED Pay', handle: '@axisb' },
];

const INDIAN_BANKS = [
  'HDFC Bank',
  'ICICI Bank',
  'State Bank of India',
  'Axis Bank',
  'Kotak Mahindra Bank',
];

export const CartPage: React.FC<CartPageProps> = ({
  items,
  onUpdateQty,
  onRemove,
  onClearCart,
  onAddToCart,
  onBackToStore,
}) => {
  const [giftWrapNothing, setGiftWrapNothing] = useState(false);
  const [conceptualExpress, setConceptualExpress] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [promoStatus, setPromoStatus] = useState<'none' | 'surcharge' | 'rejected'>('none');

  // Patron details
  const [buyerName, setBuyerName] = useState('Aarav Sharma');
  const [buyerEmail, setBuyerEmail] = useState('patron@example.in');
  const [deliveryCity, setDeliveryCity] = useState('Bengaluru, Karnataka');

  // Payment method state
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [upiMode, setUpiMode] = useState<UpiMode>('id');
  const [selectedUpiApp, setSelectedUpiApp] = useState('gpay');
  const [upiId, setUpiId] = useState('patron@okicici');
  const [upiVerified, setUpiVerified] = useState(false);

  // Card state (simulated only)
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8891');
  const [cardExpiry, setCardExpiry] = useState('08/29');
  const [cardCvv, setCardCvv] = useState('•••');

  // Netbanking & EMI
  const [selectedBank, setSelectedBank] = useState(INDIAN_BANKS[0]);
  const [emiMonths, setEmiMonths] = useState(6);

  // Processing & Certificate
  const [processingMsg, setProcessingMsg] = useState<string | null>(null);
  const [orderReceipt, setOrderReceipt] = useState<{
    orderId: string;
    serial: string;
    total: number;
    gst: number;
    itemCount: number;
    recipient: string;
    methodLabel: string;
    city: string;
    timestamp: string;
  } | null>(null);

  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const upgrades = (giftWrapNothing ? 3500 : 0) + (conceptualExpress ? 4999 : 0);
  const codFee = paymentMethod === 'cod' && items.length > 0 ? 499 : 0;
  const exclusivitySurcharge =
    promoStatus === 'surcharge' ? Math.round((subtotal + upgrades) * 0.2) : 0;
  const total = subtotal + upgrades + codFee + exclusivitySurcharge;
  const includedGst = Math.round(total - total / 1.18);

  // Deterministic pseudo-QR matrix for visual UPI QR preview
  const qrPattern = useMemo(() => {
    const seed = total + upiId.length * 17;
    const cells: boolean[] = [];
    for (let r = 0; r < 15; r++) {
      for (let c = 0; c < 15; c++) {
        const isCorner =
          (r < 4 && c < 4) || (r < 4 && c > 10) || (r > 10 && c < 4);
        if (isCorner) {
          const border =
            r === 0 || r === 3 || r === 11 || r === 14 || c === 0 || c === 3 || c === 11 || c === 14;
          const center =
            (r === 1 && c === 1) ||
            (r === 1 && c === 2) ||
            (r === 2 && c === 1) ||
            (r === 2 && c === 2) ||
            (r === 1 && c === 12) ||
            (r === 1 && c === 13) ||
            (r === 2 && c === 12) ||
            (r === 2 && c === 13) ||
            (r === 12 && c === 1) ||
            (r === 12 && c === 2) ||
            (r === 13 && c === 1) ||
            (r === 13 && c === 2);
          cells.push(border || center);
        } else {
          cells.push(((r * 13 + c * 7 + seed) % 3) !== 0);
        }
      }
    }
    return cells;
  }, [total, upiId]);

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

  const handleVerifyUpi = () => {
    if (!upiId.includes('@') || upiId.trim().length < 5) {
      audioEngine.playLuxuryClick(300);
      setUpiVerified(false);
      return;
    }
    audioEngine.playLuxuryClick(780);
    setUpiVerified(true);
  };

  const handlePayNow = () => {
    if (items.length === 0) return;
    audioEngine.playLuxuryClick(680);

    const methodLabels: Record<PaymentMethod, string> = {
      upi:
        upiMode === 'qr'
          ? 'UPI Dynamic QR (Zero-Utility Merchant)'
          : `UPI (${upiId || 'patron@okicici'})`,
      card: `Card (${cardNumber.slice(-4) || '8891'})`,
      netbanking: `NetBanking (${selectedBank})`,
      emi: `${emiMonths}-Month No-Cost EMI on Nothing`,
      cod: 'Cash on Delivery (Pointless COD)',
    };

    setProcessingMsg(
      paymentMethod === 'upi'
        ? 'Requesting simulated approval from your UPI app...'
        : 'Authorizing simulated luxury non-transaction...'
    );

    window.setTimeout(() => {
      audioEngine.playPrestigeChime();
      const serial = `NUL-IN-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
      const orderId = `ORD-${Math.floor(10000000 + Math.random() * 90000000)}`;
      const count = items.reduce((acc, i) => acc + i.quantity, 0);

      setProcessingMsg(null);
      setOrderReceipt({
        orderId,
        serial,
        total,
        gst: includedGst,
        itemCount: count,
        recipient: buyerName.trim() || 'Distinguished Patron',
        methodLabel: methodLabels[paymentMethod],
        city: deliveryCity.trim() || 'Bengaluru, India',
        timestamp: new Date().toLocaleString('en-IN'),
      });
      onClearCart();
    }, 1500);
  };

  const downloadCertificateSvg = () => {
    if (!orderReceipt) return;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="920" height="580" viewBox="0 0 920 580">
  <rect width="920" height="580" fill="#09090B"/>
  <rect x="24" y="24" width="872" height="532" rx="18" fill="none" stroke="#B4F000" stroke-width="2" stroke-opacity="0.75"/>
  <rect x="36" y="36" width="848" height="508" rx="12" fill="none" stroke="#3F3F46" stroke-width="1"/>
  <text x="460" y="96" text-anchor="middle" fill="#B4F000" font-family="monospace" font-size="14" letter-spacing="4">THE WORLD'S MOST USELESS COMPANY™ · INDIA ATELIER</text>
  <text x="460" y="160" text-anchor="middle" fill="#F5F5F0" font-family="Georgia, serif" font-size="40" font-style="italic">Certificate of Unnecessary Ownership</text>
  <text x="460" y="220" text-anchor="middle" fill="#A1A1AA" font-family="sans-serif" font-size="16">This officially certifies that</text>
  <text x="460" y="270" text-anchor="middle" fill="#FFFFFF" font-family="Georgia, serif" font-size="34">${orderReceipt.recipient.replace(/[<>&'"]/g, '')}</text>
  <text x="460" y="322" text-anchor="middle" fill="#D4D4D8" font-family="sans-serif" font-size="16">settled ${formatINR(orderReceipt.total).replace(/[<>&'"]/g, '')} via ${orderReceipt.methodLabel.replace(/[<>&'"]/g, '')}</text>
  <text x="460" y="354" text-anchor="middle" fill="#D4D4D8" font-family="sans-serif" font-size="16">for ${orderReceipt.itemCount} completely useless artifact(s) with 0.000% practical utility.</text>
  <line x1="160" y1="420" x2="760" y2="420" stroke="#27272A"/>
  <text x="180" y="460" fill="#71717A" font-family="monospace" font-size="13">SERIAL: ${orderReceipt.serial} · ${orderReceipt.orderId}</text>
  <text x="740" y="460" text-anchor="end" fill="#B4F000" font-family="monospace" font-size="13">18% EXISTENTIAL GST INCLUDED</text>
</svg>`;
    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${orderReceipt.serial}-certificate.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Top Breadcrumb & Back Action */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <button
          type="button"
          onClick={() => {
            audioEngine.playLuxuryClick(520);
            onBackToStore();
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-zinc-800 bg-zinc-900/70 text-xs font-tech text-zinc-300 hover:border-[#B4F000] hover:text-[#B4F000] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Collection
        </button>

        <div className="inline-flex items-center gap-2 font-tech text-xs text-zinc-400">
          <ShieldCheck className="w-4 h-4 text-[#B4F000]" />
          Simulated INR Checkout · Zero Real Charges
        </div>
      </div>

      {/* Processing Overlay */}
      {processingMsg && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="rounded-3xl border border-[#B4F000]/40 bg-zinc-950 p-8 max-w-sm w-full text-center space-y-4">
            <Loader2 className="w-10 h-10 text-[#B4F000] animate-spin mx-auto" />
            <h3 className="text-lg font-bold text-white">Processing Pointless Payment</h3>
            <p className="text-xs font-tech text-zinc-400">{processingMsg}</p>
            <div className="font-tech text-lg font-bold text-[#B4F000]">{formatINR(total)}</div>
          </div>
        </div>
      )}

      {orderReceipt ? (
        /* Order Confirmation + Certificate Page */
        <div className="max-w-3xl mx-auto rounded-3xl border border-[#B4F000]/40 bg-zinc-950 p-8 sm:p-12 text-center space-y-6 shadow-2xl">
          <div className="w-14 h-14 rounded-full bg-[#B4F000]/15 border border-[#B4F000]/50 flex items-center justify-center mx-auto">
            <Award className="w-7 h-7 text-[#B4F000]" />
          </div>
          <div className="font-tech text-xs uppercase tracking-widest text-[#B4F000]">
            Simulated Payment Confirmed · {orderReceipt.orderId}
          </div>
          <h1 className="font-editorial italic text-4xl sm:text-5xl text-white">
            Certificate of Unnecessary Ownership
          </h1>
          <p className="text-sm text-zinc-300 max-w-xl mx-auto leading-relaxed">
            Thank you, <strong className="text-white">{orderReceipt.recipient}</strong>. You have
            successfully paid <strong className="text-[#B4F000]">{formatINR(orderReceipt.total)}</strong>{' '}
            via <strong className="text-white">{orderReceipt.methodLabel}</strong> for{' '}
            <strong className="text-white">{orderReceipt.itemCount}</strong> exquisitely pointless
            artifact(s) bound for <strong className="text-white">{orderReceipt.city}</strong>.
          </p>

          <div className="grid sm:grid-cols-3 gap-3 text-left">
            <div className="rounded-2xl bg-zinc-900/70 border border-zinc-800 p-4">
              <span className="font-tech text-[10px] text-zinc-500 block">SERIAL NUMBER</span>
              <span className="font-tech text-xs text-white">{orderReceipt.serial}</span>
            </div>
            <div className="rounded-2xl bg-zinc-900/70 border border-zinc-800 p-4">
              <span className="font-tech text-[10px] text-zinc-500 block">18% EXISTENTIAL GST</span>
              <span className="font-tech text-xs text-white">{formatINR(orderReceipt.gst)}</span>
            </div>
            <div className="rounded-2xl bg-zinc-900/70 border border-zinc-800 p-4">
              <span className="font-tech text-[10px] text-zinc-500 block">TIMESTAMP (IST)</span>
              <span className="font-tech text-xs text-white">{orderReceipt.timestamp}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={downloadCertificateSvg}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#B4F000] text-zinc-950 font-bold text-xs hover:bg-[#cbff29] cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Download Certificate (.SVG)
            </button>
            <button
              type="button"
              onClick={() => {
                setOrderReceipt(null);
                onBackToStore();
              }}
              className="px-6 py-3.5 rounded-xl border border-zinc-700 text-zinc-200 font-tech text-xs hover:border-zinc-500 cursor-pointer"
            >
              Return to Storefront
            </button>
          </div>
        </div>
      ) : items.length === 0 ? (
        /* Empty Cart State with Quick Recommendations */
        <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-10 sm:p-14 text-center space-y-6">
          <div className="space-y-2 max-w-lg mx-auto">
            <span className="font-tech text-xs uppercase tracking-widest text-[#B4F000]">
              Cart &amp; INR Checkout
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-white">
              Your Bag of Nothing is empty.
            </h1>
            <p className="text-sm text-zinc-400">
              Even literal nothing needs to be formally added to your cart before you can pay for it
              via UPI. Pick an unnecessary flagship item below:
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 max-w-4xl mx-auto text-left pt-2">
            {PRODUCTS.slice(0, 3).map((p) => (
              <div
                key={p.id}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-4 flex flex-col justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-xl bg-zinc-950 border border-zinc-800 p-1.5 shrink-0">
                    <ProductIllustration type={p.visualType} />
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-white">{p.name}</div>
                    <div className="font-tech text-xs text-[#B4F000]">{formatINR(p.price)}</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playLuxuryClick(720);
                    onAddToCart(p);
                  }}
                  className="w-full py-2.5 rounded-xl bg-[#B4F000] text-zinc-950 font-semibold text-xs hover:bg-[#cbff29] cursor-pointer"
                >
                  + Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Full 2-Column Cart & Payment Page */
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Columns: Bag Items + Patron Info + Payment Methods */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="font-tech text-xs uppercase tracking-widest text-[#B4F000]">
                Step 01 · Review Unnecessary Acquisitions
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold text-white mt-1">
                Cart &amp; Indian Checkout
              </h1>
            </div>

            {/* Cart Line Items */}
            <div className="space-y-3">
              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="rounded-2xl border border-zinc-800 bg-zinc-950/90 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 rounded-xl bg-zinc-900 border border-zinc-800 p-2 shrink-0">
                      <ProductIllustration type={product.visualType} />
                    </div>
                    <div>
                      <div className="font-tech text-[10px] text-zinc-500">
                        {product.sku} · {product.edition}
                      </div>
                      <h3 className="text-lg font-semibold text-white">{product.name}</h3>
                      <p className="text-xs text-zinc-400">
                        {formatINR(product.price)} each · Practical yield: {product.practicalValue}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4">
                    <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 rounded-xl p-1">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, -1)}
                        className="p-1.5 rounded-lg text-zinc-300 hover:bg-zinc-800 cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-tech text-xs w-6 text-center">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, 1)}
                        className="p-1.5 rounded-lg text-zinc-300 hover:bg-zinc-800 cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-right min-w-24">
                      <div className="font-tech text-sm font-bold text-[#B4F000]">
                        {formatINR(product.price * quantity)}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemove(product.id)}
                      className="p-2 rounded-lg text-zinc-500 hover:text-rose-400 hover:bg-zinc-900 cursor-pointer"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Patron Details */}
            <div className="rounded-3xl border border-zinc-800 bg-zinc-950/90 p-6 space-y-4">
              <div className="font-tech text-xs uppercase tracking-widest text-[#B4F000]">
                Step 02 · Patron &amp; Conceptual Delivery Details
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-tech text-[10px] uppercase text-zinc-500 mb-1.5">
                    Name on Certificate
                  </label>
                  <input
                    type="text"
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white focus:outline-none focus:border-[#B4F000]"
                  />
                </div>
                <div>
                  <label className="block font-tech text-[10px] uppercase text-zinc-500 mb-1.5">
                    Email for Invoice
                  </label>
                  <input
                    type="email"
                    value={buyerEmail}
                    onChange={(e) => setBuyerEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white focus:outline-none focus:border-[#B4F000]"
                  />
                </div>
                <div>
                  <label className="block font-tech text-[10px] uppercase text-zinc-500 mb-1.5">
                    City / Pin Code
                  </label>
                  <input
                    type="text"
                    value={deliveryCity}
                    onChange={(e) => setDeliveryCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white focus:outline-none focus:border-[#B4F000]"
                  />
                </div>
              </div>
            </div>

            {/* Step 03: Payment Methods (UPI, Card, NetBanking, EMI, COD) */}
            <div className="rounded-3xl border border-zinc-800 bg-zinc-950/90 p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-tech text-xs uppercase tracking-widest text-[#B4F000]">
                  Step 03 · Select Payment Method (INR)
                </span>
                <span className="font-tech text-[10px] text-zinc-500">
                  100% Simulated Gateway
                </span>
              </div>

              {/* Payment Method Tabs */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {(
                  [
                    { id: 'upi', label: 'UPI', sub: 'Instant', icon: <Smartphone className="w-4 h-4" /> },
                    { id: 'card', label: 'Card', sub: 'RuPay/Visa', icon: <CreditCard className="w-4 h-4" /> },
                    { id: 'netbanking', label: 'NetBanking', sub: 'Indian Banks', icon: <Building2 className="w-4 h-4" /> },
                    { id: 'emi', label: 'Zero EMI', sub: 'On Nothing', icon: <Sparkles className="w-4 h-4" /> },
                    { id: 'cod', label: 'Cash (COD)', sub: '+₹499 Fee', icon: <Banknote className="w-4 h-4" /> },
                  ] as const
                ).map((m) => {
                  const active = paymentMethod === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        audioEngine.playLuxuryClick(600);
                        setPaymentMethod(m.id);
                      }}
                      className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'border-[#B4F000] bg-[#B4F000]/10 text-white'
                          : 'border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:border-zinc-700'
                      }`}
                    >
                      <div className={active ? 'text-[#B4F000]' : 'text-zinc-500'}>{m.icon}</div>
                      <div className="font-semibold text-xs mt-2">{m.label}</div>
                      <div className="font-tech text-[10px] text-zinc-500">{m.sub}</div>
                    </button>
                  );
                })}
              </div>

              {/* UPI Panel */}
              {paymentMethod === 'upi' && (
                <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h4 className="text-sm font-bold text-white">
                        Pay Instantly via UPI (GPay, PhonePe, Paytm, BHIM)
                      </h4>
                      <p className="text-xs text-zinc-400 mt-0.5">
                        Zero transaction fee for acquiring completely unnecessary objects.
                      </p>
                    </div>
                    <div className="flex rounded-xl bg-zinc-950 border border-zinc-800 p-1">
                      <button
                        type="button"
                        onClick={() => setUpiMode('id')}
                        className={`px-3 py-1.5 rounded-lg font-tech text-[11px] cursor-pointer ${
                          upiMode === 'id' ? 'bg-[#B4F000] text-zinc-950 font-bold' : 'text-zinc-400'
                        }`}
                      >
                        Enter UPI ID
                      </button>
                      <button
                        type="button"
                        onClick={() => setUpiMode('qr')}
                        className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg font-tech text-[11px] cursor-pointer ${
                          upiMode === 'qr' ? 'bg-[#B4F000] text-zinc-950 font-bold' : 'text-zinc-400'
                        }`}
                      >
                        <QrCode className="w-3.5 h-3.5" />
                        Scan QR
                      </button>
                    </div>
                  </div>

                  {/* Quick UPI App Pills */}
                  <div className="flex flex-wrap gap-2">
                    {UPI_APPS.map((app) => (
                      <button
                        key={app.id}
                        type="button"
                        onClick={() => {
                          audioEngine.playLuxuryClick(640);
                          setSelectedUpiApp(app.id);
                          const base = upiId.split('@')[0] || 'patron';
                          setUpiId(`${base}${app.handle}`);
                          setUpiVerified(false);
                        }}
                        className={`px-3.5 py-2 rounded-xl border text-xs font-medium cursor-pointer transition-all ${
                          selectedUpiApp === app.id
                            ? 'border-[#B4F000] bg-[#B4F000]/15 text-[#B4F000]'
                            : 'border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-zinc-600'
                        }`}
                      >
                        {app.name}
                      </button>
                    ))}
                  </div>

                  {upiMode === 'id' ? (
                    <div className="space-y-2.5">
                      <label className="block font-tech text-[10px] uppercase tracking-wider text-zinc-400">
                        Your Virtual Payment Address (VPA)
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={upiId}
                          onChange={(e) => {
                            setUpiId(e.target.value);
                            setUpiVerified(false);
                          }}
                          placeholder="yourname@okicici"
                          className="flex-1 px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-tech text-white focus:outline-none focus:border-[#B4F000]"
                        />
                        <button
                          type="button"
                          onClick={handleVerifyUpi}
                          className="px-4 py-2.5 rounded-xl border border-zinc-700 bg-zinc-950 text-xs font-tech text-zinc-200 hover:border-[#B4F000] cursor-pointer"
                        >
                          Verify VPA
                        </button>
                      </div>
                      {upiVerified && (
                        <div className="inline-flex items-center gap-1.5 font-tech text-[11px] text-[#B4F000]">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Verified simulated UPI handle ({upiId}) — Ready to regret!
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex flex-col sm:flex-row items-center gap-6 p-4 rounded-2xl bg-zinc-950 border border-zinc-800">
                      <div className="p-3 rounded-2xl bg-white shrink-0">
                        <svg viewBox="0 0 150 150" className="w-32 h-32">
                          {qrPattern.map((filled, idx) => {
                            const r = Math.floor(idx / 15);
                            const c = idx % 15;
                            return filled ? (
                              <rect
                                key={idx}
                                x={c * 10}
                                y={r * 10}
                                width="9"
                                height="9"
                                rx="1.5"
                                fill="#09090B"
                              />
                            ) : null;
                          })}
                        </svg>
                      </div>
                      <div className="space-y-2 text-center sm:text-left">
                        <div className="font-tech text-xs text-[#B4F000]">
                          DYNAMIC BHARAT QR · {formatINR(total)}
                        </div>
                        <p className="text-xs text-zinc-300 leading-relaxed">
                          Scan with GPay, PhonePe, Paytm, or BHIM (Simulated Demo QR). Merchant VPA:{' '}
                          <span className="font-tech text-white">useless@nulbank</span>
                        </p>
                        <p className="font-tech text-[10px] text-zinc-500">
                          Click &ldquo;Pay {formatINR(total)}&rdquo; on the right after scanning to
                          generate your certificate.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Card Panel */}
              {paymentMethod === 'card' && (
                <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5 space-y-4">
                  <div className="font-tech text-xs text-zinc-300">
                    RuPay / Visa / Mastercard / Amex (Simulated Input)
                  </div>
                  <div className="grid sm:grid-cols-4 gap-3">
                    <div className="sm:col-span-2">
                      <label className="block font-tech text-[10px] text-zinc-500 mb-1">
                        CARD NUMBER
                      </label>
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-tech text-white"
                      />
                    </div>
                    <div>
                      <label className="block font-tech text-[10px] text-zinc-500 mb-1">
                        EXPIRY
                      </label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-tech text-white"
                      />
                    </div>
                    <div>
                      <label className="block font-tech text-[10px] text-zinc-500 mb-1">
                        CVV
                      </label>
                      <input
                        type="password"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-tech text-white"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* NetBanking Panel */}
              {paymentMethod === 'netbanking' && (
                <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5 space-y-3">
                  <div className="font-tech text-xs text-zinc-300">Select Indian Bank</div>
                  <div className="grid sm:grid-cols-3 gap-2.5">
                    {INDIAN_BANKS.map((bank) => (
                      <button
                        key={bank}
                        type="button"
                        onClick={() => setSelectedBank(bank)}
                        className={`p-3 rounded-xl border text-xs text-left cursor-pointer ${
                          selectedBank === bank
                            ? 'border-[#B4F000] bg-[#B4F000]/10 text-[#B4F000]'
                            : 'border-zinc-800 bg-zinc-950 text-zinc-300'
                        }`}
                      >
                        {bank}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* No-Cost EMI Panel */}
              {paymentMethod === 'emi' && (
                <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5 space-y-3">
                  <div className="font-tech text-xs text-[#B4F000]">
                    No-Cost EMI on Nothing (0% Interest · 0% Utility)
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    {[3, 6, 12].map((months) => (
                      <button
                        key={months}
                        type="button"
                        onClick={() => setEmiMonths(months)}
                        className={`p-3 rounded-xl border text-left cursor-pointer ${
                          emiMonths === months
                            ? 'border-[#B4F000] bg-[#B4F000]/10 text-white'
                            : 'border-zinc-800 bg-zinc-950 text-zinc-400'
                        }`}
                      >
                        <div className="font-tech text-xs font-bold">{months} Months</div>
                        <div className="font-tech text-[11px] text-[#B4F000] mt-1">
                          {formatINR(Math.round(total / months))}/mo
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* COD Panel */}
              {paymentMethod === 'cod' && (
                <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5 space-y-1.5">
                  <div className="font-tech text-xs text-amber-300">
                    Cash on Delivery (Includes ₹499 Awkward Eye Contact Surcharge)
                  </div>
                  <p className="text-xs text-zinc-300">
                    Hand crisp Indian currency notes to a courier who knows full well you ordered
                    Bottled Silence™.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right 5 Columns: Sticky Order Summary & Pay CTA */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 rounded-3xl border border-zinc-800 bg-zinc-950/95 p-6 sm:p-7 space-y-6 shadow-2xl">
            <h2 className="text-xl font-bold text-white border-b border-zinc-800 pb-4">
              Order &amp; Prestige Summary
            </h2>

            {/* Ceremonial Upgrades */}
            <div className="space-y-2.5">
              <label className="flex items-center justify-between p-3.5 rounded-xl border border-zinc-800 bg-zinc-900/40 cursor-pointer">
                <div>
                  <div className="text-xs font-semibold text-zinc-200">Gift Wrap in Nothing™</div>
                  <div className="font-tech text-[10px] text-zinc-500">
                    Invisible ribbon on an empty concept
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="font-tech text-xs text-[#B4F000]">+{formatINR(3500)}</span>
                  <input
                    type="checkbox"
                    checked={giftWrapNothing}
                    onChange={(e) => setGiftWrapNothing(e.target.checked)}
                    className="accent-[#B4F000]"
                  />
                </div>
              </label>

              <label className="flex items-center justify-between p-3.5 rounded-xl border border-zinc-800 bg-zinc-900/40 cursor-pointer">
                <div>
                  <div className="text-xs font-semibold text-zinc-200">
                    Priority Carrier Pigeon Dispatch
                  </div>
                  <div className="font-tech text-[10px] text-zinc-500">
                    Pan-India delivery whenever bird feels inspired
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="font-tech text-xs text-[#B4F000]">+{formatINR(4999)}</span>
                  <input
                    type="checkbox"
                    checked={conceptualExpress}
                    onChange={(e) => setConceptualExpress(e.target.checked)}
                    className="accent-[#B4F000]"
                  />
                </div>
              </label>
            </div>

            {/* Reverse Promo Code */}
            <form onSubmit={handleApplyPromo} className="space-y-2">
              <label className="block font-tech text-[10px] uppercase tracking-wider text-zinc-500">
                Exclusivity Code (Try: USELESS20)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Enter USELESS20"
                  className="flex-1 px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-tech text-white focus:outline-none focus:border-[#B4F000]"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl border border-zinc-700 text-xs font-tech text-zinc-200 hover:border-[#B4F000] cursor-pointer"
                >
                  Apply
                </button>
              </div>
              {promoStatus === 'surcharge' && (
                <p className="font-tech text-[11px] text-[#B4F000]">
                  USELESS20 accepted! Added +20% to your bill for elevated status.
                </p>
              )}
              {promoStatus === 'rejected' && (
                <p className="font-tech text-[11px] text-amber-400">
                  Discounts are deeply unprestigious. Try USELESS20 to pay more.
                </p>
              )}
            </form>

            {/* Price Breakdown */}
            <div className="space-y-2 text-xs font-tech border-t border-zinc-800 pt-4">
              <div className="flex justify-between text-zinc-400">
                <span>Subtotal ({items.reduce((a, b) => a + b.quantity, 0)} items)</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              {upgrades > 0 && (
                <div className="flex justify-between text-zinc-400">
                  <span>Ceremonial Upgrades</span>
                  <span>+{formatINR(upgrades)}</span>
                </div>
              )}
              {codFee > 0 && (
                <div className="flex justify-between text-amber-300">
                  <span>Awkward Eye Contact COD Fee</span>
                  <span>+{formatINR(codFee)}</span>
                </div>
              )}
              {exclusivitySurcharge > 0 && (
                <div className="flex justify-between text-[#B4F000]">
                  <span>USELESS20 Prestige Tax (+20%)</span>
                  <span>+{formatINR(exclusivitySurcharge)}</span>
                </div>
              )}
              <div className="flex justify-between text-zinc-500">
                <span>Incl. 18% Existential GST</span>
                <span>{formatINR(includedGst)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-white pt-3 border-t border-zinc-800">
                <span>Total Payable</span>
                <span className="text-[#B4F000]">{formatINR(total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePayNow}
              className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-2xl bg-[#B4F000] text-zinc-950 font-bold text-sm hover:bg-[#cbff29] shadow-[0_0_25px_rgba(180,240,0,0.22)] transition-all cursor-pointer"
            >
              <Lock className="w-4 h-4" />
              Pay {formatINR(total)} via {paymentMethod.toUpperCase()}
            </button>

            <p className="text-center font-tech text-[10px] text-zinc-500">
              Demo checkout: no real payment is processed and no actual money is debited.
            </p>
          </div>
        </div>
      )}
    </main>
  );
};
