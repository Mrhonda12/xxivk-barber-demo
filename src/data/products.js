// ============================================================
//  Shop catalog
//  `image: null` renders an on-brand placeholder (see SmartImage).
//  Drop real product photography into /public/products and set the
//  `image` path to go live — no other change required.
// ============================================================

export const productCategories = [
  { id: 'all', label: 'All Products' },
  { id: 'grooming', label: 'Grooming' },
  { id: 'apparel', label: 'Apparel' },
  { id: 'giftcards', label: 'Gift Cards' },
]

export const products = [
  // ---------- Grooming ----------
  {
    id: 'pomade-24k',
    name: '24K Signature Pomade',
    category: 'grooming',
    price: 24,
    rating: 4.9,
    badge: 'Bestseller',
    image: null,
    accent: '#d4af37',
    short: 'Strong hold, high shine',
    description:
      'Our flagship water-based pomade. Firm all-day hold with a luminous, reworkable finish and a subtle amber-vanilla scent.',
    featured: true,
  },
  {
    id: 'matte-clay',
    name: 'Matte Sculpting Clay',
    category: 'grooming',
    price: 22,
    rating: 4.8,
    badge: 'Staff Pick',
    image: null,
    accent: '#c9b079',
    short: 'Texture, zero shine',
    description:
      'Pliable clay for natural texture and volume with a true matte finish. Perfect for modern crops and textured fringes.',
    featured: true,
  },
  {
    id: 'beard-oil',
    name: 'Midnight Gold Beard Oil',
    category: 'grooming',
    price: 28,
    oldPrice: 34,
    rating: 5.0,
    badge: 'Sale',
    image: null,
    accent: '#b8941f',
    short: 'Softens & conditions',
    description:
      'Argan, jojoba & vitamin E blend that tames coarse hair, hydrates skin and eliminates beard-druff. Cedar & black-pepper notes.',
    featured: true,
  },
  {
    id: 'beard-balm',
    name: 'Sculpting Beard Balm',
    category: 'grooming',
    price: 24,
    rating: 4.7,
    image: null,
    accent: '#a9853a',
    short: 'Shape & control',
    description:
      'Shea butter and beeswax balm for medium hold and all-day conditioning. Shapes stray hairs and adds a healthy sheen.',
  },
  {
    id: 'gold-shampoo',
    name: 'Gold Label Shampoo',
    category: 'grooming',
    price: 20,
    rating: 4.8,
    image: null,
    accent: '#d8bd6a',
    short: 'Daily clarifying wash',
    description:
      'Sulfate-free daily cleanser with biotin and keratin to strengthen, volumize and protect color-treated hair.',
    featured: true,
  },
  {
    id: 'gold-conditioner',
    name: 'Hydrating Conditioner',
    category: 'grooming',
    price: 20,
    rating: 4.8,
    image: null,
    accent: '#cdb168',
    short: 'Restore & soften',
    description:
      'Lightweight, deeply hydrating conditioner that detangles and seals the cuticle for a soft, manageable finish.',
  },
  {
    id: 'sea-salt-spray',
    name: 'Sea Salt Texture Spray',
    category: 'grooming',
    price: 19,
    rating: 4.6,
    badge: 'New',
    image: null,
    accent: '#bfae7e',
    short: 'Effortless matte volume',
    description:
      'Mist of mineral sea salt for instant grip, body and that lived-in, beach-textured look. Heat-protective.',
  },
  {
    id: 'styling-gel',
    name: 'Pro Hold Styling Gel',
    category: 'grooming',
    price: 16,
    rating: 4.5,
    image: null,
    accent: '#9c8347',
    short: 'Wet-look, max hold',
    description:
      'Alcohol-free maximum-hold gel for sleek, structured styles that last — no flaking, no crunch.',
  },

  // ---------- Apparel ----------
  {
    id: 'tee-logo',
    name: 'XXIVk Gold-Foil Tee',
    category: 'apparel',
    price: 30,
    rating: 4.9,
    badge: 'Bestseller',
    image: null,
    accent: '#d4af37',
    short: 'Premium cotton • unisex',
    description:
      'Heavyweight 100% combed-cotton tee with a gold-foil chest mark and back logo. Pre-shrunk, true to size.',
    featured: true,
  },
  {
    id: 'hoodie-premium',
    name: 'Premium Embroidered Hoodie',
    category: 'apparel',
    price: 58,
    oldPrice: 68,
    rating: 5.0,
    badge: 'Sale',
    image: null,
    accent: '#cbb069',
    short: 'Heavyweight fleece',
    description:
      'Ultra-soft brushed fleece hoodie with tonal gold embroidery, double-lined hood and a relaxed premium fit.',
    featured: true,
  },
  {
    id: 'cap-gold',
    name: 'Gold-Stitch Snapback',
    category: 'apparel',
    price: 28,
    rating: 4.8,
    image: null,
    accent: '#c9a227',
    short: 'Structured 6-panel',
    description:
      'Classic structured snapback with raised gold embroidery and an adjustable snap closure. One size fits most.',
  },

  // ---------- Gift Cards ----------
  {
    id: 'giftcard',
    name: 'XXIVk Gift Card',
    category: 'giftcards',
    price: 50,
    rating: 5.0,
    badge: 'Perfect Gift',
    image: null,
    accent: '#d4af37',
    short: 'The gift of the gold standard',
    description:
      'Give the gift of a premium grooming experience. Redeemable for any service or product. Digital delivery available.',
    options: [25, 50, 75, 100, 150],
    featured: true,
  },
]

export const featuredProducts = products.filter((p) => p.featured).slice(0, 4)
