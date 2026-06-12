// ============================================================
//  Services & Pricing — grouped by category
//  `icon` matches a lucide-react icon name (see ServiceCard map)
// ============================================================

export const serviceCategories = [
  {
    id: 'haircuts',
    title: 'Haircuts & Fades',
    icon: 'Scissors',
    blurb: 'Precision cuts tailored to your features, lifestyle, and crown.',
    items: [
      { name: 'Signature Haircut', price: 40, duration: '45 min', desc: 'Consultation, custom cut, hot towel finish & style.', featured: true },
      { name: 'Skin / Bald Fade', price: 45, duration: '50 min', desc: 'Seamless gradient blend down to the skin with crisp lines.', featured: true },
      { name: 'Haircut + Beard Combo', price: 60, duration: '60 min', desc: 'Our signature cut paired with a sculpted beard detail.', featured: true },
      { name: "Women's Haircut", price: 55, duration: '60 min', desc: 'Cut, shape & blow-dry style for all hair lengths.', from: true },
      { name: 'Kids Cut (12 & under)', price: 30, duration: '30 min', desc: 'Patient, clean cut for our youngest gentlemen.' },
      { name: 'Senior Cut (65+)', price: 30, duration: '30 min', desc: 'Classic cut with the respect it deserves.' },
      { name: 'Buzz / Clipper Cut', price: 25, duration: '25 min', desc: 'One-guard clean cut, lined and detailed.' },
      { name: 'Wash & Style', price: 25, duration: '25 min', desc: 'Cleanse, condition & professional finish.' },
    ],
  },
  {
    id: 'beard',
    title: 'Beard & Shave',
    icon: 'Sparkles',
    blurb: 'From a sharp line-up to the full royal hot-towel ritual.',
    items: [
      { name: 'Royal Hot Towel Shave', price: 40, duration: '45 min', desc: 'Straight razor, hot towels, pre & post oils. The classic.', featured: true },
      { name: 'Beard Sculpt + Hot Towel', price: 35, duration: '35 min', desc: 'Shaped, lined, softened and conditioned.' },
      { name: 'Beard Trim & Line-up', price: 25, duration: '25 min', desc: 'Detailed shaping with razor-sharp edges.' },
      { name: 'Razor Line-up', price: 15, duration: '15 min', desc: 'Crisp edges on hairline, neck & beard.' },
    ],
  },
  {
    id: 'chemical',
    title: 'Color & Chemical',
    icon: 'Palette',
    blurb: 'Color artistry — from gray blending to full balayage.',
    items: [
      { name: 'Balayage', price: 150, duration: '2.5 hrs', desc: 'Hand-painted, sun-kissed dimensional color.', from: true, featured: true },
      { name: 'Hair Lightening / Highlights', price: 120, duration: '2 hrs', desc: 'Foil highlights & lift for brightness and depth.', from: true },
      { name: 'All-Over Color', price: 75, duration: '90 min', desc: 'Rich, even, full-coverage color.', from: true },
      { name: 'Perm / Texture', price: 90, duration: '2 hrs', desc: 'Lasting curl, wave or texture.', from: true },
      { name: 'Gray Blending (Color Camo)', price: 35, duration: '40 min', desc: 'Natural, subtle gray reduction for men.' },
    ],
  },
  {
    id: 'threading',
    title: 'Threading',
    icon: 'Wand2',
    blurb: 'Ancient technique, immaculate definition.',
    items: [
      { name: 'Eyebrow Threading', price: 15, duration: '15 min', desc: 'Precise, clean brow shaping.' },
      { name: 'Full Face Threading', price: 35, duration: '30 min', desc: 'Brows, cheeks, lip, chin & sideburns.' },
      { name: 'Lip / Chin Threading', price: 12, duration: '10 min', desc: 'Quick, targeted detail work.' },
    ],
  },
  {
    id: 'waxing',
    title: 'Waxing',
    icon: 'Flame',
    blurb: 'Smooth, clean, and precise — done right.',
    items: [
      { name: 'Eyebrow Wax', price: 15, duration: '15 min', desc: 'Defined arches, clean finish.' },
      { name: 'Ear / Nose Wax', price: 12, duration: '10 min', desc: 'Quick detail for a polished look.' },
      { name: 'Facial Wax', price: 20, duration: '20 min', desc: 'Cheeks, lip & chin smoothing.' },
    ],
  },
  {
    id: 'styling',
    title: 'Styling Services',
    icon: 'Crown',
    blurb: 'Look your best for the moments that matter.',
    items: [
      { name: 'Special Event Styling', price: 45, duration: '45 min', desc: 'Wedding, photoshoot & occasion-ready finish.' },
      { name: 'Blow-Dry & Style', price: 30, duration: '30 min', desc: 'Smooth, voluminous, camera-ready.' },
      { name: 'Design / Hair Art', price: 15, duration: '15 min', desc: 'Custom razor designs & parts (add-on).' },
    ],
  },
]

// Flattened helper for booking dropdown
export const allServiceNames = serviceCategories.flatMap((c) =>
  c.items.map((i) => `${i.name} — ${i.from ? 'from ' : ''}$${i.price}`)
)

// Featured services for the home page
export const featuredServices = serviceCategories
  .flatMap((c) => c.items.map((i) => ({ ...i, category: c.title, icon: c.icon })))
  .filter((i) => i.featured)
