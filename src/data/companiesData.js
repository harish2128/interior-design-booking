// Curated Luxury Design Studios & Master Designers Data
import designer1 from '../assets/designer_1.png';
import designer2 from '../assets/designer_2.png';
import designer3 from '../assets/designer_3.png';

export const companiesList = [
  {
    id: 'c1',
    name: 'Livspace',
    tagline: 'Refined modernism & bespoke luxury residences',
    city: 'Chennai',
    founded: 2014,
    rating: 4.9,
    reviewsCount: 128,
    completedProjects: 86,
    startingPriceNum: 1200,
    startingPrice: '₹1,200 / sq.ft',
    priceTier: 'Premium (₹1.2k–₹1.5k/sq.ft)',
    specialty: 'Full Home Makeovers',
    styles: ['Contemporary', 'Modern Luxury', 'Minimalist'],
    coverImage: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
    verified: true,
    awards: ['Architectural Digest Top 50 (2024)', 'Luxe Red Award Winner'],
    leadDesigner: 'Alexander Vance',
    turnaround: '4–8 Weeks',
    features: [
      '3D Photorealistic Architectural Walkthroughs',
      'Turnkey Procurement & White-Glove Installation',
      'Custom Millwork & Italian Furniture Sourcing',
      'Dedicated On-Site Project Architect'
    ],
    description: 'Livspace crafts high-end residential interiors characterized by quiet sophistication, textural richness, and tailored spatial choreography for discerning homeowners.'
  },
  {
    id: 'c2',
    name: 'HomeLane',
    tagline: 'Japandi harmony and sustainable natural sanctuaries',
    city: 'Coimbatore',
    founded: 2017,
    rating: 5.0,
    reviewsCount: 94,
    completedProjects: 62,
    startingPriceNum: 1000,
    startingPrice: '₹1,000 / sq.ft',
    priceTier: 'Mid-Range (₹1.0k–₹1.2k/sq.ft)',
    specialty: 'Minimalist & Japandi',
    styles: ['Japandi', 'Scandinavian', 'Organic Modern'],
    coverImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
    verified: true,
    awards: ['Green Design Guild 2023', 'Interior Design Best of Year'],
    leadDesigner: 'Marcus Thorn',
    turnaround: '3–6 Weeks',
    features: [
      'Zero-VOC & FSC-Certified Sustainable Materials',
      'Japanese Acoustic Slatted Cladding',
      'Custom Biophilic Lighting Systems',
      'Handcrafted Hinoki & Oak Millwork'
    ],
    description: 'HomeLane balances Scandinavian functionality with Japanese wabi-sabi aesthetics, delivering serene, uncluttered living spaces that elevate daily well-being.'
  },
  {
    id: 'c3',
    name: 'DesignCafe',
    tagline: 'Grand European elegance and opulent modern living',
    city: 'Chennai',
    founded: 2011,
    rating: 4.8,
    reviewsCount: 156,
    completedProjects: 120,
    startingPriceNum: 1400,
    startingPrice: '₹1,400 / sq.ft',
    priceTier: 'Ultra Luxury (₹1.4k+/sq.ft)',
    specialty: 'Luxury Living Spaces',
    styles: ['Modern Luxury', 'Art Deco', 'Neoclassical'],
    coverImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
    verified: true,
    awards: ['World Luxury Living Award 2024', 'Elle Decor A-List'],
    leadDesigner: 'Elena Rostova',
    turnaround: '6–12 Weeks',
    features: [
      'Imported Italian Calacatta & Nero Marquina Stone',
      'Art-Curation & Museum-Grade Lighting Design',
      'Custom Velvet & Leather Upholstery Studios',
      'Smart Home Automation & Climate-Controlled Wine Cellars'
    ],
    description: 'DesignCafe brings dramatic high-contrast luxury to coastal estates, penthouse suites, and sprawling metropolitan residences across Tamil Nadu.'
  },
  {
    id: 'c4',
    name: 'Bonito Designs',
    tagline: 'High-precision modular culinary and storage environments',
    city: 'Madurai',
    founded: 2016,
    rating: 4.7,
    reviewsCount: 110,
    completedProjects: 95,
    startingPriceNum: 1100,
    startingPrice: '₹1,100 / sq.ft',
    priceTier: 'Mid-Range (₹1.0k–₹1.2k/sq.ft)',
    specialty: 'Modular Kitchens & Wardrobes',
    styles: ['Contemporary', 'Industrial Chic', 'Minimalist'],
    coverImage: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
    verified: true,
    awards: ['Kitchen Innovations Award 2023'],
    leadDesigner: 'David Kester',
    turnaround: '3–5 Weeks',
    features: [
      'German Soft-Close Blum Motion Hardware',
      'Anti-Fingerprint Nanotech Fenix Laminates',
      'Integrated Concealed LED Strip Lighting',
      'Quartz & Porcelain Heat-Resistant Countertops'
    ],
    description: 'Specialists in high-efficiency modular culinary architecture, bespoke walk-in dressing rooms, and smart ergonomic kitchen installations.'
  }
];

export const allDesignersList = [
  {
    id: 'd1',
    name: 'Alexander Vance',
    studio: 'Livspace',
    companyId: 'c1',
    specialization: 'Minimalist & Contemporary',
    city: 'Chennai',
    experience: 8,
    rating: 4.9,
    reviewsCount: 84,
    completedProjects: 54,
    consultationRate: '₹2,500/hr',
    image: designer1,
    styles: ['Contemporary', 'Minimalist', 'Modern Luxury'],
    bio: 'Renowned for restrained elegance and seamless architectural detailing. Alexander brings over 8 years of high-end metropolitan residential experience.',
    featuredProject: 'Warm Contemporary Living'
  },
  {
    id: 'd2',
    name: 'Elena Rostova',
    studio: 'DesignCafe',
    companyId: 'c3',
    specialization: 'Modern Luxury & Art Deco',
    city: 'Chennai',
    experience: 6,
    rating: 4.8,
    reviewsCount: 72,
    completedProjects: 46,
    consultationRate: '₹3,000/hr',
    image: designer2,
    styles: ['Modern Luxury', 'Art Deco', 'Neoclassical'],
    bio: 'Specializing in high-contrast dramatic spaces, bespoke marble elements, and custom furnishings that embody effortless international glamour.',
    featuredProject: 'Monochrome Luxury Loft'
  },
  {
    id: 'd3',
    name: 'Marcus Thorn',
    studio: 'HomeLane',
    companyId: 'c2',
    specialization: 'Sustainable & Japandi Design',
    city: 'Coimbatore',
    experience: 12,
    rating: 5.0,
    reviewsCount: 115,
    completedProjects: 78,
    consultationRate: '₹2,800/hr',
    image: designer3,
    styles: ['Japandi', 'Scandinavian', 'Organic Modern'],
    bio: 'A pioneer in biophilic and Japandi aesthetics, Marcus crafts peaceful, restorative spaces using sustainable timbers and mineral limewashes.',
    featuredProject: 'Japandi Minimalist Lounge'
  },
  {
    id: 'd4',
    name: 'Sophia Montgomery',
    studio: 'Livspace',
    companyId: 'c1',
    specialization: 'Neoclassical & Transitional',
    city: 'Chennai',
    experience: 15,
    rating: 4.9,
    reviewsCount: 130,
    completedProjects: 92,
    consultationRate: '₹3,500/hr',
    image: designer2,
    styles: ['Neoclassical', 'Transitional', 'Modern Luxury'],
    bio: 'Educated in Milan and Paris, Sophia balances timeless classical architectural mouldings with contemporary residential comfort.',
    featuredProject: 'Grand Beverly Hills Estate'
  },
  {
    id: 'd5',
    name: 'David Kester',
    studio: 'Bonito Designs',
    companyId: 'c4',
    specialization: 'Modular Kitchens & Joinery',
    city: 'Madurai',
    experience: 10,
    rating: 4.7,
    reviewsCount: 68,
    completedProjects: 65,
    consultationRate: '₹2,200/hr',
    image: designer1,
    styles: ['Contemporary', 'Industrial Chic'],
    bio: 'Precision-focused architectural engineer specializing in ergonomic smart kitchens, hidden pantry mechanics, and seamless wardrobe joinery.',
    featuredProject: 'Architectural Kitchen Concept'
  },
  {
    id: 'd6',
    name: 'Chloe Lin',
    studio: 'HomeLane',
    companyId: 'c2',
    specialization: 'Biophilic & Eco-Living',
    city: 'Coimbatore',
    experience: 7,
    rating: 4.9,
    reviewsCount: 52,
    completedProjects: 38,
    consultationRate: '₹2,400/hr',
    image: designer3,
    styles: ['Organic Modern', 'Boho Chic'],
    bio: 'Champion of non-toxic interior spaces, living plant walls, and organic materials that create grounded, tranquil residential sanctuaries.',
    featuredProject: 'Organic Eco Haven'
  }
];

export const SPECIALTY_OPTIONS = [
  'All Specialties',
  'Full Home Makeovers',
  'Minimalist & Japandi',
  'Luxury Living Spaces',
  'Modular Kitchens & Wardrobes'
];

export const PRICE_TIER_OPTIONS = [
  'All Price Tiers',
  'Mid-Range (₹1.0k–₹1.2k/sq.ft)',
  'Premium (₹1.2k–₹1.5k/sq.ft)',
  'Ultra Luxury (₹1.4k+/sq.ft)'
];

export const CITY_OPTIONS = [
  'All Cities',
  'Chennai',
  'Coimbatore',
  'Madurai',
  'Tiruchirappalli',
  'Salem',
  'Erode',
  'Tiruppur',
  'Vellore',
  'Thanjavur',
  'Hosur'
];

export const SORT_OPTIONS = [
  { label: 'Highest Rated', value: 'rating-desc' },
  { label: 'Most Completed Projects', value: 'projects-desc' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Name (A–Z)', value: 'name-asc' }
];
