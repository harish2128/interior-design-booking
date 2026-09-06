// Curated Luxury Design Studios & Master Designers Data - Tamil Nadu, India
import designer1 from '../assets/designer_1.png';
import designer2 from '../assets/designer_2.png';
import designer3 from '../assets/designer_3.png';

export const companiesList = [
  {
    id: "1",
    name: "Aadhira Interiors",
    tagline: "Bespoke luxury residences and refined modernism",
    city: "Chennai",
    state: "Tamil Nadu",
    location: "Chennai, Tamil Nadu",
    founded: 2015,
    rating: 4.8,
    reviewsCount: 120,
    completedProjects: 120,
    startingPriceNum: 150000,
    startingPrice: "₹1,50,000",
    priceTier: "Luxury (₹1,50,000+)",
    specialty: "Luxury Residential Interiors",
    styles: [
      "Modern",
      "Minimal",
      "Luxury"
    ],
    coverImage: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",
    verified: true,
    awards: [
      "Tamil Nadu Design Excellence Award 2024",
      "Luxe Living South India 2023"
    ],
    leadDesigner: "Ananya Krishnan",
    turnaround: "6–10 Weeks",
    features: [
      "3D Photorealistic Architectural Walkthroughs",
      "Turnkey Procurement & White-Glove Installation",
      "Custom Millwork & Italian Furniture Sourcing",
      "Dedicated On-Site Project Architect"
    ],
    description: "Aadhira Interiors is a premier Chennai-based interior design firm specializing in turnkey residential luxury, bespoke spatial choreography, and contemporary architectural elegance for discerning homeowners."
  },
  {
    id: "2",
    name: "Kovai Space Studio",
    tagline: "Contemporary functionality and biophilic natural design",
    city: "Coimbatore",
    state: "Tamil Nadu",
    location: "Coimbatore, Tamil Nadu",
    founded: 2017,
    rating: 4.7,
    reviewsCount: 98,
    completedProjects: 98,
    startingPriceNum: 125000,
    startingPrice: "₹1,25,000",
    priceTier: "Premium (₹1,25,000+)",
    specialty: "Contemporary & Functional Interiors",
    styles: [
      "Contemporary",
      "Functional",
      "Minimal"
    ],
    coverImage: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80",
    verified: true,
    awards: [
      "Coimbatore Architecture Guild 2023",
      "Eco-Interior Innovator Award"
    ],
    leadDesigner: "Karthik Sundaram",
    turnaround: "5–9 Weeks",
    features: [
      "Ergonomic Space-Optimization Engineering",
      "Zero-VOC & FSC-Certified Sustainable Materials",
      "Custom Biophilic Lighting Systems",
      "Handcrafted Oak & Teak Joinery"
    ],
    description: "Kovai Space Studio delivers clean contemporary lines and ergonomic spatial efficiency for modern residences across Coimbatore, seamlessly blending sustainable materials with refined minimalism."
  },
  {
    id: "3",
    name: "Madurai Heritage Interiors",
    tagline: "Timeless Dravidian architectural grace meets modern luxury",
    city: "Madurai",
    state: "Tamil Nadu",
    location: "Madurai, Tamil Nadu",
    founded: 2012,
    rating: 4.6,
    reviewsCount: 85,
    completedProjects: 85,
    startingPriceNum: 110000,
    startingPrice: "₹1,10,000",
    priceTier: "Mid-Range (₹1,10,000+)",
    specialty: "Traditional & Modern Interior Design",
    styles: [
      "Traditional",
      "Modern",
      "Elegant"
    ],
    coverImage: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80",
    verified: true,
    awards: [
      "Heritage Interior Preservation Guild 2024",
      "South India Craft & Design Honors"
    ],
    leadDesigner: "Meenakshi Ramanathan",
    turnaround: "6–9 Weeks",
    features: [
      "Authentic Reclaimed Teakwood Millwork",
      "Athangudi Tile & Natural Stone Inlays",
      "Courtyard & Light-Well Spatial Planning",
      "Hand-Carved Brass Accents & Pillars"
    ],
    description: "Madurai Heritage Interiors combines traditional South Indian artistry with clean modern finishes, bringing warmth, Chettinad-inspired timber craftsmanship, and grand cultural elegance to residential spaces."
  },
  {
    id: "4",
    name: "Trichy Urban Spaces",
    tagline: "Sleek modular architecture and smart residential aesthetics",
    city: "Tiruchirappalli",
    state: "Tamil Nadu",
    location: "Tiruchirappalli, Tamil Nadu",
    founded: 2018,
    rating: 4.7,
    reviewsCount: 92,
    completedProjects: 92,
    startingPriceNum: 120000,
    startingPrice: "₹1,20,000",
    priceTier: "Premium (₹1,20,000+)",
    specialty: "Residential & Modular Interiors",
    styles: [
      "Modern",
      "Premium",
      "Functional"
    ],
    coverImage: "https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=800&q=80",
    verified: true,
    awards: [
      "Modular Innovation Award 2023"
    ],
    leadDesigner: "Siddharth Venkat",
    turnaround: "5–8 Weeks",
    features: [
      "German Soft-Close Blum Modular Hardware",
      "Anti-Fingerprint Nanotech Acrylic Finishes",
      "Integrated Concealed LED Strip Lighting",
      "Heat & Scratch Resistant Quartz Countertops"
    ],
    description: "Trichy Urban Spaces is a premier design practice in Tiruchirappalli specializing in modular culinary spaces, customized storage solutions, and state-of-the-art contemporary living spaces."
  }
];

export const allDesignersList = [
  {
    id: "d1",
    name: "Ananya Krishnan",
    studio: "Aadhira Interiors",
    companyId: "1",
    specialization: "Luxury Residential & Minimalist",
    city: "Chennai",
    experience: 9,
    rating: 4.8,
    reviewsCount: 84,
    completedProjects: 65,
    consultationRate: "₹2,500/hr",
    image: designer2,
    styles: ["Modern", "Minimal", "Luxury"],
    bio: "Principal architect at Aadhira Interiors, known for restrained luxury, tailored spatial choreography, and timeless natural materials across Chennai residences.",
    featuredProject: "Warm Contemporary Living"
  },
  {
    id: "d2",
    name: "Karthik Sundaram",
    studio: "Kovai Space Studio",
    companyId: "2",
    specialization: "Contemporary & Biophilic Architecture",
    city: "Coimbatore",
    experience: 8,
    rating: 4.7,
    reviewsCount: 68,
    completedProjects: 52,
    consultationRate: "₹2,200/hr",
    image: designer1,
    styles: ["Contemporary", "Functional", "Minimal"],
    bio: "Passionate about ergonomic space engineering, biophilic daylight design, and sustainable timber craft for modern family homes in Coimbatore.",
    featuredProject: "Japandi Minimalist Lounge"
  },
  {
    id: "d3",
    name: "Meenakshi Ramanathan",
    studio: "Madurai Heritage Interiors",
    companyId: "3",
    specialization: "Traditional Dravidian & Modern Fusion",
    city: "Madurai",
    experience: 12,
    rating: 4.6,
    reviewsCount: 75,
    completedProjects: 60,
    consultationRate: "₹2,400/hr",
    image: designer3,
    styles: ["Traditional", "Modern", "Elegant"],
    bio: "Blends Chettinad timber architecture, natural stone inlays, and modern minimalist layouts to create warm, culturally grounded homes in Madurai.",
    featuredProject: "Heritage Courtyard Residence"
  },
  {
    id: "d4",
    name: "Siddharth Venkat",
    studio: "Trichy Urban Spaces",
    companyId: "4",
    specialization: "Precision Modular Joinery & Modern Living",
    city: "Tiruchirappalli",
    experience: 7,
    rating: 4.7,
    reviewsCount: 56,
    completedProjects: 48,
    consultationRate: "₹2,000/hr",
    image: designer1,
    styles: ["Modern", "Premium", "Functional"],
    bio: "Specializes in high-efficiency modular culinary architecture, seamless walk-in wardrobes, and smart contemporary apartment makeovers in Trichy.",
    featuredProject: "Urban Smart Kitchen"
  }
];

export const SPECIALTY_OPTIONS = [
  'All Specialties',
  'Luxury Residential Interiors',
  'Contemporary & Functional Interiors',
  'Traditional & Modern Interior Design',
  'Residential & Modular Interiors'
];

export const PRICE_TIER_OPTIONS = [
  'All Price Tiers',
  'Mid-Range (₹1,10,000+)',
  'Premium (₹1,20,000+)',
  'Luxury (₹1,50,000+)'
];

export const CITY_OPTIONS = [
  'All Cities',
  'Chennai',
  'Coimbatore',
  'Madurai',
  'Tiruchirappalli'
];

export const SORT_OPTIONS = [
  { label: 'Highest Rated', value: 'rating-desc' },
  { label: 'Most Completed Projects', value: 'projects-desc' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Name (A–Z)', value: 'name-asc' }
];
