import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  Award,
  Check,
  FlaskConical,
  Search,
  ShoppingBag,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  LabType,
  LIVE_PURCHASE_FEED,
  ProductCategory,
  PRODUCTS,
  UselessProduct,
} from './data/products';
import { ProductCard } from './components/ProductCard';
import { InteractiveLabs } from './components/InteractiveLabs';
import { UselessnessQuiz } from './components/UselessnessQuiz';
import { ProductModal } from './components/ProductModal';
import { CartItem, CartPage } from './components/CartPage';
import { StockTelemetry } from './components/StockTelemetry';
import { ProductIllustration } from './components/ProductIllustration';
import { audioEngine } from './utils/audioEngine';
import { formatINR } from './utils/currency';

const CATEGORIES: ProductCategory[] = [
  'All',
  'Acoustic',
  'Meteorological',
  'Atmospheric',
  'Stationery',
  'Optical',
  'Domestic',
];

const CART_STORAGE_KEY = 'useless_co_cart_v1';

export function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as { id: string; quantity: number }[];
        return parsed
          .map((entry) => {
            const product = PRODUCTS.find((p) => p.id === entry.id);
            return product ? { product, quantity: entry.quantity } : null;
          })
          .filter((x): x is CartItem => x !== null);
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [currentView, setCurrentView] = useState<'store' | 'cart'>(() =>
    typeof window !== 'undefined' && window.location.hash === '#cart' ? 'cart' : 'store'
  );
  const [inspectedProduct, setInspectedProduct] = useState<UselessProduct | null>(null);
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'uselessness' | 'price-desc' | 'price-asc'>('uselessness');
  const [activeLab, setActiveLab] = useState<LabType>('silence');
  const [heroShowcaseIdx, setHeroShowcaseIdx] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const labsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const compact = cart.map((c) => ({ id: c.product.id, quantity: c.quantity }));
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentView(window.location.hash === '#cart' ? 'cart' : 'store');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setHeroShowcaseIdx((prev) => (prev + 1) % 4);
    }, 4500);
    return () => clearInterval(id);
  }, []);

  const openCartPage = () => {
    setCurrentView('cart');
    window.location.hash = '#cart';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openStoreView = (sectionId?: string) => {
    setCurrentView('store');
    if (sectionId) {
      window.location.hash = `#${sectionId}`;
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.history.replaceState(null, '', window.location.pathname);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((current) => (current === msg ? null : current));
    }, 3200);
  };

  const handleAddToCart = (product: UselessProduct) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    showToast(`Acquired ${product.name} — ₹0 of practical value added`);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemove = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleOpenLab = (lab: LabType) => {
    setActiveLab(lab);
    if (currentView !== 'store') {
      setCurrentView('store');
      window.setTimeout(() => {
        labsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    } else {
      labsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    audioEngine.enabled = next;
    if (next) audioEngine.playLuxuryClick(720);
  };

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesCat = activeCategory === 'All' || p.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'price-asc') return a.price - b.price;
      return b.uselessnessScore - a.uselessnessScore;
    });
  }, [activeCategory, searchQuery, sortBy]);

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const heroProduct = PRODUCTS[heroShowcaseIdx];

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F5F5F0] bg-grid-pattern relative overflow-x-hidden">
      {/* Top Ridiculous Purchase Marquee */}
      <div className="bg-[#B4F000] text-zinc-950 py-1.5 overflow-hidden border-b border-lime-300/40">
        <div className="animate-marquee font-tech text-[11px] font-semibold tracking-wide">
          {[...LIVE_PURCHASE_FEED, ...LIVE_PURCHASE_FEED].map((item, i) => (
            <span key={i} className="mx-8 inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-950" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Sticky Glass Navbar */}
      <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#09090B]/85 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => openStoreView()}
            className="flex items-center gap-3 group text-left cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-[#B4F000] text-zinc-950 flex items-center justify-center font-tech font-bold text-sm group-hover:rotate-6 transition-transform">
              0%
            </div>
            <div>
              <div className="font-bold text-sm sm:text-base tracking-tight text-white leading-none">
                THE WORLD&apos;S MOST USELESS COMPANY™
              </div>
              <div className="font-tech text-[10px] text-zinc-500 tracking-widest uppercase mt-0.5">
                Bengaluru · Mumbai · Completely Unnecessary
              </div>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-7 text-xs font-tech uppercase tracking-wider text-zinc-400">
            <button
              type="button"
              onClick={() => openStoreView('collection')}
              className="hover:text-[#B4F000] transition-colors cursor-pointer"
            >
              Collection
            </button>
            <button
              type="button"
              onClick={() => openStoreView('labs')}
              className="hover:text-[#B4F000] transition-colors cursor-pointer"
            >
              R&amp;D Labs
            </button>
            <button
              type="button"
              onClick={() => openStoreView('concierge')}
              className="hover:text-[#B4F000] transition-colors cursor-pointer"
            >
              Concierge
            </button>
            <button
              type="button"
              onClick={() => {
                audioEngine.playLuxuryClick(640);
                openCartPage();
              }}
              className={`transition-colors cursor-pointer ${
                currentView === 'cart' ? 'text-[#B4F000] font-bold' : 'hover:text-[#B4F000]'
              }`}
            >
              Cart &amp; UPI
            </button>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleSound}
              title={soundEnabled ? 'Mute UI Audio' : 'Enable UI Audio'}
              className="p-2.5 rounded-xl border border-zinc-800 bg-zinc-900/70 text-zinc-300 hover:border-[#B4F000] hover:text-[#B4F000] cursor-pointer"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => {
                audioEngine.playLuxuryClick(640);
                openCartPage();
              }}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                currentView === 'cart'
                  ? 'bg-[#B4F000]/15 border-[#B4F000] text-[#B4F000]'
                  : 'bg-zinc-900 border-zinc-700 hover:border-[#B4F000] text-white'
              }`}
            >
              <ShoppingBag className="w-4 h-4 text-[#B4F000]" />
              <span>{totalItems > 0 ? formatINR(cartTotal) : 'Cart'}</span>
              <span className="px-1.5 py-0.5 rounded-md bg-[#B4F000] text-zinc-950 font-tech text-[11px] font-bold">
                {totalItems}
              </span>
            </button>
          </div>
        </div>
      </header>

      {currentView === 'cart' ? (
        <CartPage
          items={cart}
          onUpdateQty={handleUpdateQty}
          onRemove={handleRemove}
          onClearCart={() => setCart([])}
          onAddToCart={handleAddToCart}
          onBackToStore={() => openStoreView('collection')}
        />
      ) : (
        <>
          {/* Hero Section */}
          <section className="relative pt-14 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-7">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-800 font-tech text-xs text-[#B4F000]">
                  <Sparkles className="w-3.5 h-3.5" />
                  2026 India Atelier · UPI &amp; Zero-Utility Certified
                </div>

                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.03]">
                  Luxury objects you{' '}
                  <span className="font-editorial italic font-normal text-[#B4F000]">
                    desperately
                  </span>{' '}
                  do not need.
                </h1>

                <p className="text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed">
                  Nothing we build is broken. Every artifact is painstakingly engineered to serve{' '}
                  <span className="text-zinc-200 font-medium">zero functional purpose</span>—wrapped
                  in Swiss-grade prestige, absurd scarcity, and instant UPI checkout.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="#collection"
                    onClick={() => audioEngine.playLuxuryClick(640)}
                    className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-[#B4F000] text-zinc-950 font-bold text-sm hover:bg-[#cbff29] shadow-[0_0_35px_rgba(180,240,0,0.28)] transition-all"
                  >
                    Explore Pointless Collection
                    <ArrowDown className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => handleOpenLab('silence')}
                    className="inline-flex items-center gap-2 px-6 py-4 rounded-2xl border border-zinc-700 bg-zinc-900/70 text-zinc-100 font-semibold text-sm hover:border-[#B4F000] transition-colors cursor-pointer"
                  >
                    <FlaskConical className="w-4 h-4 text-[#B4F000]" />
                    Audition Bottled Silence™
                  </button>
                </div>

                {/* Credibility / Satire Metrics */}
                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-zinc-800/80 max-w-xl">
                  <div>
                    <div className="font-tech text-2xl font-bold text-white">0.00%</div>
                    <div className="font-tech text-[10px] uppercase tracking-wider text-zinc-500">
                      Measured Utility
                    </div>
                  </div>
                  <div>
                    <div className="font-tech text-2xl font-bold text-[#B4F000]">100%</div>
                    <div className="font-tech text-[10px] uppercase tracking-wider text-zinc-500">
                      Unnecessary Prestige
                    </div>
                  </div>
                  <div>
                    <div className="font-tech text-2xl font-bold text-white">14,820+</div>
                    <div className="font-tech text-[10px] uppercase tracking-wider text-zinc-500">
                      Delighted Regrets
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive Hero Rotating Showcase */}
              <div className="lg:col-span-5">
                <div className="relative rounded-3xl border border-zinc-800 bg-gradient-to-b from-zinc-900/80 to-zinc-950 p-6 sm:p-8 shadow-2xl">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-tech text-[11px] uppercase tracking-widest text-[#B4F000]">
                      Featured Non-Invention
                    </span>
                    <div className="flex gap-1.5">
                      {[0, 1, 2, 3].map((idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setHeroShowcaseIdx(idx)}
                          aria-label={`Showcase product ${idx + 1}`}
                          className={`h-1.5 rounded-full transition-all cursor-pointer ${
                            heroShowcaseIdx === idx ? 'w-6 bg-[#B4F000]' : 'w-2 bg-zinc-700'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="h-60 rounded-2xl bg-[#09090B] border border-zinc-800/80 flex items-center justify-center p-6 animate-float-slow">
                    <div className="w-48 h-48">
                      <ProductIllustration type={heroProduct.visualType} />
                    </div>
                  </div>

                  <div className="mt-5 flex items-end justify-between gap-4">
                    <div>
                      <span className="font-tech text-[10px] text-zinc-500">{heroProduct.sku}</span>
                      <h2 className="text-2xl font-bold text-white">{heroProduct.name}</h2>
                      <p className="text-xs text-zinc-400 mt-1 line-clamp-2">{heroProduct.tagline}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-2xl font-bold text-[#B4F000]">
                        {formatINR(heroProduct.price)}
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          audioEngine.playPrestigeChime();
                          handleAddToCart(heroProduct);
                        }}
                        className="mt-2 px-4 py-2 rounded-xl bg-white text-zinc-950 font-semibold text-xs hover:bg-[#B4F000] transition-colors cursor-pointer"
                      >
                        Acquire
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Live NASDAQ: NUL Telemetry */}
          <StockTelemetry />

          {/* Product Collection Section */}
          <section id="collection" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div>
                <span className="font-tech text-xs uppercase tracking-widest text-[#B4F000] block mb-2">
                  Curated Catalogue of Non-Necessities
                </span>
                <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
                  The 2026{' '}
                  <span className="font-editorial italic font-normal text-[#B4F000]">
                    Completely Useless
                  </span>{' '}
                  Collection
                </h2>
              </div>

              {/* Search & Sort Controls */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search useless objects..."
                    className="pl-10 pr-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#B4F000] w-56"
                  />
                </div>

                <select
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(e.target.value as 'uselessness' | 'price-desc' | 'price-asc')
                  }
                  className="px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-tech text-zinc-200 focus:outline-none focus:border-[#B4F000] cursor-pointer"
                >
                  <option value="uselessness">Sort: Highest Uselessness</option>
                  <option value="price-desc">Price: Most Pretentious First</option>
                  <option value="price-asc">Price: Least Wasteful First</option>
                </select>
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2 mb-8">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    audioEngine.playLuxuryClick(540);
                    setActiveCategory(cat);
                  }}
                  className={`px-4 py-2 rounded-full font-tech text-xs transition-all cursor-pointer border ${
                    activeCategory === cat
                      ? 'bg-white text-zinc-950 border-white font-semibold'
                      : 'bg-zinc-900/60 text-zinc-400 border-zinc-800 hover:border-zinc-600'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Product Grid */}
            {filteredProducts.length === 0 ? (
              <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-12 text-center space-y-3">
                <p className="text-lg font-semibold text-white">
                  Surprisingly, we haven&apos;t invented something that useless yet.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('All');
                  }}
                  className="px-4 py-2 rounded-xl bg-[#B4F000] text-zinc-950 font-semibold text-xs cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                    onInspect={(p) => setInspectedProduct(p)}
                    onOpenLab={handleOpenLab}
                  />
                ))}
              </div>
            )}
          </section>

          {/* Interactive R&D Labs */}
          <div ref={labsRef}>
            <InteractiveLabs
              activeLab={activeLab}
              onSelectLab={setActiveLab}
              onAddToCart={handleAddToCart}
            />
          </div>

          {/* Existential Quiz Concierge */}
          <UselessnessQuiz onAddToCart={handleAddToCart} />

          {/* Manifesto Section */}
          <section id="manifesto" className="py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
            <div className="rounded-3xl border border-zinc-800 bg-zinc-950/95 p-8 sm:p-14 text-center space-y-6">
              <div className="inline-flex items-center gap-2 font-tech text-xs uppercase tracking-widest text-[#B4F000]">
                <Award className="w-4 h-4" />
                Our Founding Philosophy
              </div>
              <blockquote className="font-editorial italic text-3xl sm:text-5xl text-white leading-tight">
                “Anyone can sell you something you need. True luxury is convincing you to treasure
                something profoundly unnecessary.”
              </blockquote>
              <p className="text-sm text-zinc-400 max-w-2xl mx-auto leading-relaxed">
                Founded on the radical principle that utility is wildly overrated, The World&apos;s
                Most Useless Company™ elevates pure non-functionality into high art. Every order
                arrives with zero practical benefit and an unshakeable aura of exclusivity.
              </p>
            </div>
          </section>
        </>
      )}

      {/* Footer */}
      <footer className="border-t border-zinc-900 py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-tech text-zinc-500">
        <div>
          © {new Date().getFullYear()} THE WORLD&apos;S MOST USELESS COMPANY™ · ALL RIGHTS
          POINTLESSLY RESERVED
        </div>
        <div className="flex items-center gap-6">
          <span>Currency: INR (₹)</span>
          <span>Utility Guarantee: 0.00%</span>
        </div>
      </footer>

      {/* Inspection Modal */}
      <ProductModal
        product={inspectedProduct}
        onClose={() => setInspectedProduct(null)}
        onAddToCart={handleAddToCart}
        onOpenLab={handleOpenLab}
      />

      {/* Floating Toast Notification with Quick Cart CTA */}
      {toastMsg && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl bg-zinc-900 border border-[#B4F000]/60 text-xs font-tech text-white shadow-2xl flex items-center gap-3">
          <span className="w-5 h-5 rounded-full bg-[#B4F000] text-zinc-950 flex items-center justify-center shrink-0">
            <Check className="w-3 h-3" />
          </span>
          <span>{toastMsg}</span>
          {currentView !== 'cart' && (
            <button
              type="button"
              onClick={() => {
                setToastMsg(null);
                openCartPage();
              }}
              className="px-2.5 py-1 rounded-lg bg-[#B4F000] text-zinc-950 font-bold hover:bg-[#cbff29] cursor-pointer shrink-0"
            >
              View Cart &amp; Pay
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
