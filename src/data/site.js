// ============================================================
//  Central business information — edit here to update sitewide
// ============================================================

export const site = {
  name: 'XXIVk Barber & Beauty Studio',
  shortName: 'XXIVk',
  brandMark: 'XXIV',
  brandSuffix: 'k',
  tagline: 'The Gold Standard in Grooming',
  taglineAlt: 'Where Precision Meets Luxury',
  established: 2019,

  phone: {
    display: '(805) 816-8323',
    tel: '+18058168323',
  },
  email: 'hello@xxivkbarber.com',

  address: {
    street: '2860 Vineyard Ave',
    suite: 'Suite C',
    city: 'Oxnard',
    state: 'CA',
    zip: '93036',
    get full() {
      return `${this.street} ${this.suite}, ${this.city}, ${this.state} ${this.zip}`
    },
  },

  hours: [
    { day: 'Monday', open: '9:00 AM', close: '6:00 PM' },
    { day: 'Tuesday', open: '9:00 AM', close: '6:00 PM' },
    { day: 'Wednesday', open: '9:00 AM', close: '6:00 PM' },
    { day: 'Thursday', open: '9:00 AM', close: '6:00 PM' },
    { day: 'Friday', open: '9:00 AM', close: '6:00 PM' },
    { day: 'Saturday', open: '9:00 AM', close: '5:00 PM' },
    { day: 'Sunday', open: 'Closed', close: '' },
  ],

  // Maps (no API key required for the embed)
  maps: {
    embed:
      'https://www.google.com/maps?q=2860+Vineyard+Ave+Suite+C+Oxnard+CA+93036&output=embed',
    directions:
      'https://www.google.com/maps/dir/?api=1&destination=2860+Vineyard+Ave+Suite+C+Oxnard+CA+93036',
  },

  social: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    tiktok: 'https://tiktok.com',
    yelp: 'https://yelp.com',
    google: 'https://www.google.com/maps/dir/?api=1&destination=2860+Vineyard+Ave+Suite+C+Oxnard+CA+93036',
  },

  stats: [
    { value: '15K+', label: 'Cuts Crafted' },
    { value: '4.9', label: 'Average Rating' },
    { value: '12', label: 'Master Barbers' },
    { value: '6+', label: 'Years in Oxnard' },
  ],
}

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Shop', to: '/shop' },
  { label: 'Contact', to: '/contact' },
]
