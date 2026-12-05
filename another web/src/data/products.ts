export type ProductCategory =
  | 'All'
  | 'Acoustic'
  | 'Meteorological'
  | 'Atmospheric'
  | 'Stationery'
  | 'Optical'
  | 'Domestic';

export type LabType =
  | 'silence'
  | 'umbrella'
  | 'air'
  | 'notebook'
  | 'flashlight'
  | 'sponge';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductReview {
  author: string;
  role: string;
  quote: string;
  rating: number;
  verifiedWaste: string;
}

export interface UselessProduct {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  tagline: string;
  price: number;
  compareAtPrice: number;
  edition: string;
  category: Exclude<ProductCategory, 'All'>;
  uselessnessScore: number;
  practicalValue: string;
  prestigeIndex: number;
  badge: string;
  labType: LabType;
  visualType:
    | 'bottle'
    | 'umbrella'
    | 'air'
    | 'notebook'
    | 'flashlight'
    | 'sponge'
    | 'screen'
    | 'espresso';
  description: string;
  whyBuyIt: string;
  specifications: ProductSpec[];
  reviews: ProductReview[];
  stockLeft: number;
}

export const PRODUCTS: UselessProduct[] = [
  {
    id: 'bottled-silence',
    sku: 'NUL-001-SLN',
    name: 'Bottled Silence™',
    subtitle: 'Vintage 2026 Acoustic Void',
    tagline: 'Hand-harvested quietude sealed in museum-grade borosilicate.',
    price: 19999,
    compareAtPrice: 31500,
    edition: 'Batch 04 · 500 Vessels',
    category: 'Acoustic',
    uselessnessScore: 99.94,
    practicalValue: '0.00 dB',
    prestigeIndex: 98,
    badge: 'Flagship Non-Product',
    labType: 'silence',
    visualType: 'bottle',
    description:
      'Captured at 3:14 AM inside an unoccupied Scandinavian fjord library, Bottled Silence™ offers 750ml of uncompromised acoustic absence. Once uncorked, the silence dissipates instantaneously into your noisy room—leaving you with an empty glass bottle and a profound sense of financial enlightenment.',
    whyBuyIt:
      'Because ordinary silence is free, unbranded, and frankly embarrassing to discuss at dinner parties.',
    specifications: [
      { label: 'Acoustic Output', value: '0.000 dB (Certified)' },
      { label: 'Net Contents', value: '750 ml Pure Absence' },
      { label: 'Reusability', value: 'Single-Uncork Ephemera' },
      { label: 'Origin', value: 'Anechoic Chamber #07, Zurich' },
    ],
    reviews: [
      {
        author: 'Aarav V.',
        role: 'Minimalist Venture Partner',
        quote:
          'I opened it during a Koramangala pitch meeting. Nobody heard anything change, yet everyone respected me 40% more.',
        rating: 5,
        verifiedWaste: '₹59,997 Spent',
      },
    ],
    stockLeft: 7,
  },
  {
    id: 'invisible-umbrella',
    sku: 'NUL-002-UMB',
    name: 'The Invisible Umbrella™',
    subtitle: 'Zero-Canopy Hydro-Acceptance System',
    tagline: 'Unobstructed sky views. 100% commitment to getting drenched.',
    price: 39999,
    compareAtPrice: 54000,
    edition: 'Atelier Series · Titanium Grip',
    category: 'Meteorological',
    uselessnessScore: 99.99,
    practicalValue: '0.0% Dry',
    prestigeIndex: 100,
    badge: 'Red Dot Irony Award',
    labType: 'umbrella',
    visualType: 'umbrella',
    description:
      'Engineered with a CNC-milled aerospace titanium handle and an ultra-lightweight conceptual canopy weighing precisely 0.0 grams. You maintain the dignified posture of holding an umbrella while experiencing the raw, unfiltered authenticity of Mumbai monsoon rain.',
    whyBuyIt:
      'Traditional umbrellas hide your designer coat and block your peripheral vision. Ours eliminates both the canopy and your dryness.',
    specifications: [
      { label: 'Canopy Material', value: 'Pure Theoretical Air' },
      { label: 'Wind Resistance', value: 'Infinite (Zero Drag)' },
      { label: 'Rain Protection', value: '0.00% (Intentional)' },
      { label: 'Handle Alloy', value: 'Grade-5 Brushed Titanium' },
    ],
    reviews: [
      {
        author: 'Meera K.',
        role: 'Avant-Garde Architect',
        quote:
          'Sleek, weightless, and completely soaking in Bandra rain. Neighbors still ask which atelier crafted the invisible fabric.',
        rating: 5,
        verifiedWaste: '₹39,999 Spent',
      },
    ],
    stockLeft: 3,
  },
  {
    id: 'premium-air',
    sku: 'NUL-003-AIR',
    name: 'Premium Air™',
    subtitle: '78% Nitrogen, 21% Oxygen, 100% Hubris',
    tagline: 'Bespoke atmospheric blend. Identical to the air around your face.',
    price: 14999,
    compareAtPrice: 21000,
    edition: 'Reserve Cuvée · Pressurized',
    category: 'Atmospheric',
    uselessnessScore: 99.87,
    practicalValue: '1 Breath',
    prestigeIndex: 94,
    badge: 'Bestseller',
    labType: 'air',
    visualType: 'air',
    description:
      'Why inhale public-domain oxygen like an amateur? Each anodized aluminum cylinder is delicately filled with ambient room-temperature atmosphere, triple-inspected for existential exclusivity, and labeled with a pretentious batch number.',
    whyBuyIt:
      'Every inhale feels 1,400% more exclusive when you know it cost ₹1,499 per lungful.',
    specifications: [
      { label: 'Composition', value: '78.08% N₂ / 20.95% O₂' },
      { label: 'Taste Profile', value: 'Crisp Indifference' },
      { label: 'Shelf Life', value: 'Until Opened' },
      { label: 'Caloric Value', value: '0 kcal · Ultra-Luxury' },
    ],
    reviews: [
      {
        author: 'Rohan S.',
        role: 'Biohacking Evangelist',
        quote:
          'Tastes suspiciously like my living room, which proves how flawlessly calibrated the blend is.',
        rating: 5,
        verifiedWaste: '₹44,997 Spent',
      },
    ],
    stockLeft: 12,
  },
  {
    id: 'unfinished-notebook',
    sku: 'NUL-004-NTB',
    name: 'The Unfinished Notebook™',
    subtitle: 'Curated Half-Started Manifesto',
    tagline: '47 pre-abandoned pages. Zero pressure to ever complete anything.',
    price: 9999,
    compareAtPrice: 14500,
    edition: 'Edition Incomplete · 200pp*',
    category: 'Stationery',
    uselessnessScore: 99.5,
    practicalValue: '14 Lines',
    prestigeIndex: 91,
    badge: 'Writer’s Choice',
    labType: 'notebook',
    visualType: 'notebook',
    description:
      'Crafted from 160gsm cotton paper, pre-populated with three promising chapter titles that trail off abruptly, four half-drawn geometric diagrams, and 153 pages that remain unbound and conceptually missing. Designed for visionaries who love starting.',
    whyBuyIt:
      'Skip the guilt of abandoning a new journal on page 4—our master artisans abandoned it at the factory for you.',
    specifications: [
      { label: 'Included Pages', value: '47 (Out of Theoretical 200)' },
      { label: 'Paper Stock', value: '160gsm Italian Cotton' },
      { label: 'Binding Status', value: 'Intentionally Unresolved' },
      { label: 'Completion Rate', value: '0.0% Guaranteed' },
    ],
    reviews: [
      {
        author: 'Ananya R.',
        role: 'Creative Director',
        quote:
          'Finally a notebook that matches my creative output. Page 12 stops mid-sentence and I felt deeply seen.',
        rating: 5,
        verifiedWaste: '₹19,998 Spent',
      },
    ],
    stockLeft: 9,
  },
  {
    id: 'solar-flashlight',
    sku: 'NUL-005-FLS',
    name: 'Solar-Powered Flashlight™',
    subtitle: 'Daylight-Dependent Illumination Instrument',
    tagline: 'No battery. Operates exclusively when you do not need light.',
    price: 24999,
    compareAtPrice: 34000,
    edition: 'No-Reserve Battery Edition',
    category: 'Optical',
    uselessnessScore: 99.96,
    practicalValue: '0 lm @ Night',
    prestigeIndex: 96,
    badge: 'Zero-Battery Tech',
    labType: 'flashlight',
    visualType: 'flashlight',
    description:
      'By heroically removing all internal batteries, capacitors, and energy storage, our flagship optical wand achieves radical sustainability. Under blinding midday sun, its 1,200-lumen emitter shines proudly. In darkness, it becomes a sleek aluminum paperweight.',
    whyBuyIt:
      'A bold philosophical statement against darkness—just as long as darkness isn’t currently happening.',
    specifications: [
      { label: 'Battery Capacity', value: '0 mAh (Pure Direct Solar)' },
      { label: 'Nighttime Lumens', value: '0.00 lm' },
      { label: 'Noon Output', value: '1,200 lm (Redundant)' },
      { label: 'Chassis', value: 'Bead-Blasted Unibody Aluminum' },
    ],
    reviews: [
      {
        author: 'Kabir D.',
        role: 'Industrial Designer',
        quote:
          'Used it at noon in Goa. Couldn’t tell if it was on, which makes the minimalism even stronger.',
        rating: 5,
        verifiedWaste: '₹24,999 Spent',
      },
    ],
    stockLeft: 5,
  },
  {
    id: 'waterproof-sponge',
    sku: 'NUL-006-SPG',
    name: 'Hydrophobic Luxury Sponge™',
    subtitle: 'Nano-Sealed Liquid Rejection Block',
    tagline: 'Actively refuses to absorb spills. Stays pristine forever.',
    price: 11499,
    compareAtPrice: 16000,
    edition: 'Ceramic-Coated Kitchen Couture',
    category: 'Domestic',
    uselessnessScore: 99.82,
    practicalValue: '0 ml Absorbed',
    prestigeIndex: 89,
    badge: 'Lab Tested',
    labType: 'sponge',
    visualType: 'sponge',
    description:
      'Treated with seven layers of aerospace superhydrophobic fluoropolymer, our sponge glides across filter coffee, red wine, and water without absorbing a single molecule. Simply push your mess across the marble counter with unmatched architectural poise.',
    whyBuyIt:
      'Regular sponges get soggy and gross. Ours stays dry, dignified, and completely unhelpful.',
    specifications: [
      { label: 'Absorption Rate', value: '0.0001 ml / century' },
      { label: 'Contact Angle', value: '168° Superhydrophobic' },
      { label: 'Cleaning Power', value: 'Strictly Ceremonial' },
      { label: 'Texture', value: 'Museum Foam' },
    ],
    reviews: [
      {
        author: 'Vikram L.',
        role: 'Culinary Minimalist',
        quote:
          'Pushed a puddle of cold brew directly onto the floor in total luxury. Worth every rupee.',
        rating: 5,
        verifiedWaste: '₹11,499 Spent',
      },
    ],
    stockLeft: 14,
  },
  {
    id: 'pre-broken-screen',
    sku: 'NUL-007-SCR',
    name: 'Pre-Shattered Screen Armor™',
    subtitle: 'Factory-Distressed Sapphire Glass',
    tagline: 'Skip the anxiety of your first drop. Pre-cracked in Geneva.',
    price: 16999,
    compareAtPrice: 24000,
    edition: 'Artisan Spiderweb Pattern',
    category: 'Optical',
    uselessnessScore: 99.78,
    practicalValue: '-40% Visibility',
    prestigeIndex: 93,
    badge: 'Limited Drop',
    labType: 'flashlight',
    visualType: 'screen',
    description:
      'Hand-fractured by Swiss horological artisans using calibrated micro-hammers, this tempered protector installs seamlessly over your pristine smartphone—instantly delivering the rugged authenticity of having dropped your phone on gravel.',
    whyBuyIt:
      'Pre-ripped luxury denim costs ₹75,000. Why should your smartphone display remain embarrassingly intact?',
    specifications: [
      { label: 'Fracture Pattern', value: 'Bespoke Corner Spiderweb' },
      { label: 'Optical Clarity', value: 'Compromised by Design' },
      { label: 'Drop Protection', value: 'Emotionally Pre-Accepted' },
      { label: 'Material', value: '9H Distressed Glass' },
    ],
    reviews: [
      {
        author: 'Nadia P.',
        role: 'Luxury Trend Forecaster',
        quote:
          'Everyone thinks I live recklessly, yet my OLED underneath is safe. Pure genius.',
        rating: 5,
        verifiedWaste: '₹33,998 Spent',
      },
    ],
    stockLeft: 4,
  },
  {
    id: 'single-espresso-bean',
    sku: 'NUL-008-ESP',
    name: 'Single Decaf Reserve Bean™',
    subtitle: 'Individually Velvet-Boxed Micro-Roast',
    tagline: 'One bean. Zero caffeine. Cannot legally constitute a beverage.',
    price: 7999,
    compareAtPrice: 12000,
    edition: 'Single-Origin · 0.14 Grams',
    category: 'Domestic',
    uselessnessScore: 99.91,
    practicalValue: '0.00 mg Caffeine',
    prestigeIndex: 92,
    badge: 'Gift Worthy',
    labType: 'air',
    visualType: 'espresso',
    description:
      'Sourced from an undisclosed Coorg altitude and aggressively decaffeinated until only its philosophical essence remains. Delivered in a cedarwood jewelry casket with tweezers, brass plaque, and a strict recommendation not to brew it.',
    whyBuyIt:
      'A thoughtful gift for the friend who says "I’m cutting back on coffee" and deserves mild confusion.',
    specifications: [
      { label: 'Bean Count', value: '1 (Exact)' },
      { label: 'Caffeine Content', value: '0.00 mg' },
      { label: 'Recommended Yield', value: '0.03 Sips (Theoretical)' },
      { label: 'Packaging Weight', value: '480g Cedar & Brass' },
    ],
    reviews: [
      {
        author: 'Siddharth B.',
        role: 'Sommelier of Nothing',
        quote:
          'Bold aroma, zero energy, tremendous unboxing ritual. I keep it on my mantelpiece.',
        rating: 5,
        verifiedWaste: '₹7,999 Spent',
      },
    ],
    stockLeft: 19,
  },
];

export const LIVE_PURCHASE_FEED = [
  'Someone in Indiranagar just acquired 2× Bottled Silence™ via UPI (₹39,998)',
  'A Tech Founder in Gurugram just financed 1× Invisible Umbrella™ (₹39,999)',
  'Anonymous Collector in South Mumbai just bought 4× Premium Air™ (₹59,996)',
  'Someone in Koramangala added Gift Wrap in Nothing (+₹3,500) to their bag',
  'A Minimalist in Jubilee Hills just purchased The Unfinished Notebook™ (₹9,999)',
  'Someone in Bandra redeemed promo code USELESS20 (and paid 20% MORE)',
];
