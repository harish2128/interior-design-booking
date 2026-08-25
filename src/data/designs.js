// Curated Realistic Interior Designs Data
import inspireLiving from '../assets/inspire_living.png';
import inspireBedroom from '../assets/inspire_bedroom.png';
import inspireKitchen from '../assets/inspire_kitchen.png';
import inspireBathroom from '../assets/inspire_bathroom.png';
import serviceHome from '../assets/service_home.png';
import serviceBedroom from '../assets/service_bedroom.png';
import serviceKitchen from '../assets/service_kitchen.png';
import heroInterior from '../assets/hero_interior.png';

export const designsData = [
  // ----------------------------------------------------
  // LIVING ROOM (3)
  // ----------------------------------------------------
  {
    id: 1,
    title: "Warm Contemporary Living",
    category: "Living Room",
    style: "Contemporary",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
    fallbackImage: inspireLiving,
    designer: "Alexander Vance",
    roomSize: "480 sq. ft.",
    duration: "4 Weeks",
    description: "An open-concept living environment balancing warm architectural tones with streamlined bespoke furniture. Soft directional cove lighting accents sculpted plaster walls and tailored bouclé seating, creating an inviting space engineered for both relaxed evenings and elevated entertaining.",
    features: [
      "Custom floor-to-ceiling fluted wood accent wall",
      "Integrated dimmable 2700K LED ambient cove lighting",
      "Low-profile Italian bouclé modular sectional",
      "Concealed architectural wire management and built-in media niche",
      "Double-height sheer Belgian linen window drapery"
    ],
    materials: [
      "Natural White Oak Millwork",
      "Honed Roman Travertine",
      "Textured Cream Bouclé",
      "Brushed Champagne Brass Accents",
      "Belgian Washed Linen"
    ]
  },
  {
    id: 2,
    title: "Japandi Minimalist Lounge",
    category: "Living Room",
    style: "Japandi",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
    fallbackImage: heroInterior,
    designer: "Marcus Thorn",
    roomSize: "420 sq. ft.",
    duration: "5 Weeks",
    description: "Harmonizing Japanese wabi-sabi tranquility with clean Scandinavian functionality. Low-slung solid timber seating, tactile clay limewash walls, and curated paper lanterns foster a serene, grounded atmosphere with plenty of natural daylight.",
    features: [
      "Hand-applied mineral limewash wall finish",
      "Low-profile solid Hinoki wood low coffee table",
      "Curated Noguchi-style washi paper pendant lighting",
      "Concealed acoustic wall panels behind micro-slat cladding",
      "Handwoven natural jute and wool floor rug"
    ],
    materials: [
      "Solid Hinoki & Ash Wood",
      "Mineral Clay Limewash",
      "Organic Textured Cotton",
      "Handmade Ceramic Vessels",
      "Blackened Steel Details"
    ]
  },
  {
    id: 3,
    title: "Monochrome Luxury Loft",
    category: "Living Room",
    style: "Modern Luxury",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    fallbackImage: serviceHome,
    designer: "Elena Rostova",
    roomSize: "560 sq. ft.",
    duration: "6 Weeks",
    description: "A dramatic, high-contrast living gallery featuring double-height ceiling volumes, dark architectural woodwork, and plush velvet seating. Polished Nero Marquina accents and statement floor-to-ceiling glass capture panoramic city views.",
    features: [
      "Double-height linear fireplace clad in dark stone",
      "Custom recessed art lighting with museum-grade CRI 98+",
      "Architectural black metal sliding partition doors",
      "Curated velvet swivel lounge chairs in charcoal tones",
      "Automated dual-roller smart sunshades"
    ],
    materials: [
      "Nero Marquina Marble",
      "Charcoal Stained Walnut",
      "Matte Black Anodized Aluminum",
      "Plush Mohair & Velvet",
      "Polished Bronze Trim"
    ]
  },

  // ----------------------------------------------------
  // BEDROOM (3)
  // ----------------------------------------------------
  {
    id: 4,
    title: "Nordic Serenity Suite",
    category: "Bedroom",
    style: "Scandinavian",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80",
    fallbackImage: inspireBedroom,
    designer: "Alexander Vance",
    roomSize: "360 sq. ft.",
    duration: "3 Weeks",
    description: "Designed as an uncluttered peaceful haven, this bedroom emphasizes soft tactile layers, light blonde ash timber, and muted sage accents. Generous natural light and acoustic wall padding guarantee deep, restorative rest.",
    features: [
      "Custom floating upholstered headboard with integrated bedside tables",
      "Touch-activated recessed reading sconces",
      "Full-height wardrobe with fluted glass and internal LED illumination",
      "Concealed motorized blackout shades",
      "Zero-VOC breathable acoustic wall upholstery"
    ],
    materials: [
      "Nordic Blonde Ash Wood",
      "Heather Grey Wool Felt",
      "Organic Washed Percale Cotton",
      "Satin Nickel Hardware",
      "Natural Sisal Carpeting"
    ]
  },
  {
    id: 5,
    title: "Modern Parisian Master",
    category: "Bedroom",
    style: "Modern Luxury",
    image: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80",
    fallbackImage: serviceBedroom,
    designer: "Elena Rostova",
    roomSize: "410 sq. ft.",
    duration: "5 Weeks",
    description: "Timeless Haussmann-inspired wall paneling reimagined with crisp contemporary tailoring. An oversized custom velvet platform bed, crystal geometric chandelier, and subtle gold inlay bring effortless European sophistication.",
    features: [
      "Classical bespoke wall boiserie moulding with matte chalk finish",
      "Sculptural brass and hand-blown glass chandelier",
      "Walk-in dressing suite with tinted glass display vitrines",
      "Custom herringbone parquet oak flooring",
      "Integrated aroma diffusion and smart climate vents"
    ],
    materials: [
      "French Chevron Oak",
      "Emerald & Taupe Velvet",
      "Brushed Gold Leaf",
      "Fluted Smoked Glass",
      "Calacatta Viola Marble Tops"
    ]
  },
  {
    id: 6,
    title: "Earthy Minimalist Haven",
    category: "Bedroom",
    style: "Minimalist",
    image: "https://images.unsplash.com/photo-1540518614846-7ede433c4ef2?auto=format&fit=crop&w=1200&q=80",
    fallbackImage: inspireBedroom,
    designer: "Marcus Thorn",
    roomSize: "340 sq. ft.",
    duration: "3 Weeks",
    description: "A calming master retreat rooted in organic minimalism. Warm terracotta tones, rounded plaster headboard alcoves, and woven natural fibers create an unpretentious environment centered on wellness and peace.",
    features: [
      "Architectural curved plaster alcove niche above bed",
      "Low-profile solid cedar platform frame with concealed storage",
      "Linen pendant shade diffusing warm 2200K sunset light",
      "Seamless micro-cement accent flooring with radiant heating",
      "Frameless floor-to-ceiling mirror with back illumination"
    ],
    materials: [
      "Natural Red Cedar",
      "Hand-thrown Terracotta",
      "Raw Linen & Silk Blend",
      "Micro-cement Plaster",
      "Aged Pewter Accents"
    ]
  },

  // ----------------------------------------------------
  // KITCHEN (3)
  // ----------------------------------------------------
  {
    id: 7,
    title: "Monochrome Architectural Kitchen",
    category: "Kitchen",
    style: "Contemporary",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80",
    fallbackImage: inspireKitchen,
    designer: "Elena Rostova",
    roomSize: "320 sq. ft.",
    duration: "6 Weeks",
    description: "A showpiece culinary space featuring monolithic quartz surfaces and handleless matte black cabinetry. Designed for seamless ergonomics, the layout integrates commercial-grade flush appliances and a dramatic waterfall cantilever island.",
    features: [
      "12-foot seamless quartz waterfall kitchen island with prep sink",
      "Handleless push-to-open touch cabinetry with soft-close Blum hardware",
      "Fully integrated column refrigeration and induction cooktop",
      "Hidden walk-in butler pantry with preparation station",
      "Concealed downdraft ventilation with acoustic silencer"
    ],
    materials: [
      "Calacatta Gold Quartz",
      "Matte Soft-Touch Black Laminate",
      "Dark Smoked Ash Veneer",
      "Gunmetal Stainless Steel",
      "Fluted LED Channel Lighting"
    ]
  },
  {
    id: 8,
    title: "Warm Walnut & Brass Kitchen",
    category: "Kitchen",
    style: "Modern Luxury",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    fallbackImage: serviceKitchen,
    designer: "Alexander Vance",
    roomSize: "380 sq. ft.",
    duration: "5 Weeks",
    description: "Rich American walnut timber pairs with solid brass accents and leathered granite counters to deliver warmth and enduring elegance. Open slatted shelving invites display of artisan ceramics and culinary essentials.",
    features: [
      "Book-matched grain walnut millwork with custom brass reveal details",
      "Leathered titanium granite countertops and matching full backsplash",
      "Custom brushed brass bridge faucet with pull-down spray",
      "Under-cabinet temperature-tunable task illumination",
      "Built-in temperature-controlled wine column display"
    ],
    materials: [
      "American Black Walnut",
      "Leathered Titanium Granite",
      "Solid Unlacquered Brass",
      "Smoked Glass Cabinet Fronts",
      "Handmade Ceramic Subway Tile"
    ]
  },
  {
    id: 9,
    title: "Scandinavian Clean Chef's Kitchen",
    category: "Kitchen",
    style: "Scandinavian",
    image: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80",
    fallbackImage: inspireKitchen,
    designer: "Marcus Thorn",
    roomSize: "290 sq. ft.",
    duration: "4 Weeks",
    description: "Bright, airy, and hyper-functional. Blonde wood lower cabinetry combined with crisp off-white upper units keeps the space expansive. Thoughtful pull-out spice larders and recycling sorters make daily cooking an effortless delight.",
    features: [
      "Corner pull-out LeMans pantry organizers",
      "Honed white composite stone counters with drip grooving",
      "Built-in herb planter box with integrated micro-grow lights",
      "Floating solid birch display shelves with magnetic knife rack",
      "Matte white induction hob with minimalist rotary dials"
    ],
    materials: [
      "Blonde Baltic Birch",
      "Honed White Corian",
      "Matte White Powder-Coated Metal",
      "Natural Soapstone",
      "Brushed Chrome Fixtures"
    ]
  },

  // ----------------------------------------------------
  // BATHROOM (3)
  // ----------------------------------------------------
  {
    id: 10,
    title: "Zen Japandi Spa Bathroom",
    category: "Bathroom",
    style: "Japandi",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80",
    fallbackImage: inspireBathroom,
    designer: "Marcus Thorn",
    roomSize: "220 sq. ft.",
    duration: "4 Weeks",
    description: "A sanctuary of renewal inspired by Japanese onsen culture. A freestanding stone resin soaking tub is framed by moisture-resistant cedar slats, river rock borders, and a rain shower enclave with thermostatic digital controls.",
    features: [
      "Solid matte stone resin oval freestanding soaking tub",
      "Ceiling-mounted oversized rain shower head with body jets",
      "Waterproof Japanese Hinoki wood bench and slatted deck",
      "Floating double vanity with integrated ramp sink basins",
      "Concealed perimeter floor wash lighting"
    ],
    materials: [
      "Matte Stone Resin",
      "Waterproof Hinoki Wood",
      "Natural River Stone Pebbles",
      "Honed Grey Basalt Tiles",
      "Brushed Gunmetal Trim"
    ]
  },
  {
    id: 11,
    title: "Fluted Oak & Terrazzo Sanctuary",
    category: "Bathroom",
    style: "Contemporary",
    image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1200&q=80",
    fallbackImage: inspireBathroom,
    designer: "Alexander Vance",
    roomSize: "190 sq. ft.",
    duration: "3 Weeks",
    description: "Playful yet refined, this bath retreat features large-format neutral terrazzo floor and shower walls contrasted against a warm fluted oak vanity. Circular backlit mirrors add soft, flattering, shadow-free grooming illumination.",
    features: [
      "Custom curved fluted oak vanity with soft-closing drawers",
      "Dual circular anti-fog LED backlit mirrors with touch dimmer",
      "Walk-in curbless shower with invisible linear floor drain",
      "Wall-hung smart toilet with concealed in-wall carrier tank",
      "Electric heated towel rail in brushed champagne gold"
    ],
    materials: [
      "Italian Custom Terrazzo",
      "Fluted Natural White Oak",
      "Brushed Champagne Gold Hardware",
      "Frost-Treated Architectural Glass",
      "Porcelain Mosaic Accent Tile"
    ]
  },
  {
    id: 12,
    title: "Dark Travertine Luxury Ensuite",
    category: "Bathroom",
    style: "Modern Luxury",
    image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1200&q=80",
    fallbackImage: inspireBathroom,
    designer: "Elena Rostova",
    roomSize: "260 sq. ft.",
    duration: "5 Weeks",
    description: "Moody, theatrical, and deeply luxurious. Clad floor-to-ceiling in silver vein-cut travertine with matte black thermostatic fixtures, this ensuite features an expansive glass-enclosed steam shower with built-in benching.",
    features: [
      "Full steam shower enclosure with aromatherapy vapor generator",
      "Vein-cut silver travertine wall slabs with bookmatched veins",
      "Custom tinted glass shower partition with sliding track system",
      "Sculptural black granite vessel sinks on cantilevered marble",
      "Warm ambient recessed toe-kick and niche illumination"
    ],
    materials: [
      "Silver Vein-Cut Travertine",
      "Honed Absolute Black Granite",
      "Matte Black PVD Solid Brass",
      "Tinted Smoked Glass",
      "Polished Nickel Trim"
    ]
  }
];

export const categories = [
  "All",
  "Living Room",
  "Bedroom",
  "Kitchen",
  "Bathroom"
];
