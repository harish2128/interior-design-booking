// ============================================================
// Materials Data — Wood, Glass, Paint
// ============================================================

// ─── WOOD ───────────────────────────────────────────────────
export const woodMaterials = [
  {
    id: 'wood-1',
    name: 'Teak Wood',
    category: 'wood',
    image: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=800&q=80',
    description: 'A premium tropical hardwood prized for its natural oils, deep golden-brown grain, and outstanding resistance to moisture and insects. Teak is the gold standard for high-end furniture and exterior joinery.',
    bestFor: ['Outdoor Furniture', 'Flooring', 'Kitchen Cabinets', 'Bedroom Wardrobes', 'Dining Tables'],
    advantages: [
      'Naturally resistant to moisture, rot, and insects',
      'Rich warm grain with timeless aesthetic appeal',
      'Extremely long lifespan — 50+ years with care',
      'Dimensional stability; minimal warping or cracking',
      'Improves with age, developing a silver-grey patina outdoors'
    ],
    limitations: [
      'Premium cost — among the most expensive hardwoods',
      'Heavy weight makes installation more complex',
      'Requires periodic oiling to maintain indoor luster',
      'Sustainability concerns — choose FSC-certified sources'
    ],
    priceLevel: 'Premium',
    durability: 'Very High',
    maintenance: 'Low',
    finish: 'Natural Oil, Lacquer, Wax Polish',
    features: ['Water Resistant', 'Insect Resistant', 'Long Lifespan', 'Stable Grain'],
    rooms: ['Living Room', 'Bedroom', 'Kitchen', 'Office']
  },
  {
    id: 'wood-2',
    name: 'Plywood',
    category: 'wood',
    image: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=800&q=80',
    description: 'Engineered wood made by bonding multiple thin veneers of wood together in alternating grain directions. Plywood offers excellent structural strength, dimensional stability, and wide versatility at a mid-range price point.',
    bestFor: ['Kitchen Cabinets', 'Wardrobes', 'Shelving', 'Furniture Carcasses', 'Subfloors'],
    advantages: [
      'High strength-to-weight ratio',
      'Resistant to warping and cracking when moisture-treated',
      'Available in various grades for interior and exterior use',
      'Good screw-holding ability',
      'Cost-effective for large-area cabinet work'
    ],
    limitations: [
      'Edges require banding or finishing to look neat',
      'Quality varies significantly between manufacturers',
      'Not as aesthetically refined as solid wood on visible surfaces',
      'Interior-grade plywood not suitable for damp areas'
    ],
    priceLevel: 'Mid Range',
    durability: 'High',
    maintenance: 'Low',
    finish: 'Veneer, Laminate, Primer & Paint',
    features: ['Structural Strength', 'Warp Resistant', 'Versatile', 'Widely Available'],
    rooms: ['Living Room', 'Bedroom', 'Kitchen', 'Office']
  },
  {
    id: 'wood-3',
    name: 'MDF',
    category: 'wood',
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=800&q=80',
    description: 'Medium-Density Fibreboard is an engineered composite panel made by binding wood fibres with resin under heat and pressure. MDF delivers a perfectly smooth, consistent surface ideal for painting, routing, and CNC-machined decorative panels.',
    bestFor: ['Painted Cabinet Doors', 'Decorative Paneling', 'Skirting Boards', 'Shelving', 'TV Units'],
    advantages: [
      'Ultra-smooth surface perfect for high-gloss paint finishes',
      'No visible grain — takes routing and CNC carving beautifully',
      'More affordable than solid wood or premium plywood',
      'Consistent density and dimensionally stable in dry environments',
      'Easy to cut and shape with standard woodworking tools'
    ],
    limitations: [
      'Very heavy — not suitable for large overhead structures',
      'Susceptible to swelling and delamination in humid conditions',
      'Poor screw-holding at edges compared to plywood',
      'Cannot be sanded down and re-used as easily',
      'Contains formaldehyde resins — choose low-emission grades'
    ],
    priceLevel: 'Budget',
    durability: 'Standard',
    maintenance: 'Medium',
    finish: 'High-Gloss Paint, Lacquer, Laminate, Veneer',
    features: ['Smooth Surface', 'CNC Friendly', 'Affordable', 'Paint Ready'],
    rooms: ['Living Room', 'Bedroom', 'Office']
  },
  {
    id: 'wood-4',
    name: 'Solid Wood',
    category: 'wood',
    image: 'https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&w=800&q=80',
    description: 'Furniture and cabinetry crafted entirely from natural timber — typically oak, walnut, sheesham, or mango — with no engineered core. Solid wood brings unmatched warmth, authenticity, and heirloom quality to interior spaces.',
    bestFor: ['Dining Tables', 'Bedroom Beds', 'Study Desks', 'Bookshelves', 'Living Room Furniture'],
    advantages: [
      'Natural character with unique grain patterns in every piece',
      'Can be sanded, refinished, and repaired multiple times',
      'Exceptional longevity — properly maintained pieces last generations',
      'Increases in value and character over time',
      'Strong and structurally superior for load-bearing furniture'
    ],
    limitations: [
      'Higher cost than engineered alternatives',
      'Prone to expansion and contraction with humidity changes',
      'Requires climate-controlled environments for best longevity',
      'Heavier than engineered boards'
    ],
    priceLevel: 'Premium',
    durability: 'Very High',
    maintenance: 'Medium',
    finish: 'Oil, Wax, Lacquer, Stain, Polyurethane',
    features: ['Authentic Grain', 'Refinishable', 'Heirloom Quality', 'Strong'],
    rooms: ['Living Room', 'Bedroom', 'Office']
  },
  {
    id: 'wood-5',
    name: 'Particle Board',
    category: 'wood',
    image: 'https://images.unsplash.com/photo-1601662528567-526cd06f6582?auto=format&fit=crop&w=800&q=80',
    description: 'A low-cost engineered wood panel made from compressed wood chips, sawdust, and resin binders. Widely used in flat-pack and ready-to-assemble furniture, particle board is the most economical substrate for interior cabinetry.',
    bestFor: ['Modular Kitchen Boxes', 'Wardrobe Carcasses', 'Office Furniture', 'Budget Shelving'],
    advantages: [
      'Lowest cost among all wood-based panel products',
      'Flat and smooth surface when laminated',
      'Wide availability in standard modular sizes',
      'Good for flat interior applications without heavy loads'
    ],
    limitations: [
      'Low structural strength — sags under heavy loads',
      'Very poor water resistance — swells rapidly when wet',
      'Weak screw-holding — especially at edges',
      'Short lifespan compared to plywood or solid wood',
      'Not recommended for kitchen bases near sink areas'
    ],
    priceLevel: 'Budget',
    durability: 'Standard',
    maintenance: 'Low',
    finish: 'Laminate, Melamine, Foil',
    features: ['Budget Friendly', 'Flat Surface', 'Modular Use', 'Lightweight'],
    rooms: ['Bedroom', 'Office']
  }
];

// ─── GLASS ──────────────────────────────────────────────────
export const glassMaterials = [
  {
    id: 'glass-1',
    name: 'Tempered Glass',
    category: 'glass',
    image: 'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=800&q=80',
    description: 'Thermally processed safety glass that is four to five times stronger than ordinary glass. When broken, tempered glass fractures into small rounded granules rather than sharp shards, making it the standard for safety-critical interior applications.',
    bestFor: ['Shower Enclosures', 'Glass Partitions', 'Balustrades', 'Table Tops', 'Doors'],
    advantages: [
      'Four to five times stronger than standard float glass',
      'Safety-compliant — shatters into blunt granules, not sharp shards',
      'Heat-resistant up to 250°C',
      'Scratch-resistant and hygienic surface',
      'Available in a wide range of thicknesses and tints'
    ],
    limitations: [
      'Cannot be cut or drilled after tempering — sizes must be pre-ordered',
      'Higher cost than standard clear glass',
      'Risk of spontaneous breakage if nickel sulphide inclusions are present',
      'Not suitable for very large, unsupported spans'
    ],
    priceLevel: 'Mid Range',
    durability: 'Very High',
    maintenance: 'Low',
    finish: 'Clear, Tinted, Frosted, Printed',
    features: ['Safety Certified', 'Heat Resistant', 'Scratch Resistant', 'Strong'],
    rooms: ['Bathroom', 'Office', 'Living Room']
  },
  {
    id: 'glass-2',
    name: 'Laminated Glass',
    category: 'glass',
    image: 'https://images.unsplash.com/photo-1504297050568-910d24c426d3?auto=format&fit=crop&w=800&q=80',
    description: 'Two or more glass panes bonded with a PVB or EVA interlayer that holds fragments together upon impact. Laminated glass delivers superior acoustic insulation, UV protection, and the highest level of safety and security.',
    bestFor: ['Skylights', 'Overhead Glass', 'High-Security Partitions', 'Acoustic Walls', 'Stair Railings'],
    advantages: [
      'Remains intact even when shattered — fragments bonded to interlayer',
      'Excellent acoustic damping — reduces sound transmission significantly',
      'Blocks up to 99% of UV radiation — protects furnishings and flooring',
      'Available with privacy, coloured, or digital print interlayers',
      'Highest security rating — required for safety glazing overhead'
    ],
    limitations: [
      'More expensive than tempered glass of comparable thickness',
      'Heavier — requires stronger frame support',
      'Interlayer can yellow slightly over decades of direct sunlight',
      'Requires specialist fabrication and installation'
    ],
    priceLevel: 'Premium',
    durability: 'Very High',
    maintenance: 'Low',
    finish: 'Clear, Satin, Coloured Interlayer',
    features: ['UV Protection', 'Acoustic Insulation', 'Security Glass', 'Fragment Safe'],
    rooms: ['Living Room', 'Office', 'Bathroom']
  },
  {
    id: 'glass-3',
    name: 'Frosted Glass',
    category: 'glass',
    image: 'https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&w=800&q=80',
    description: 'Glass treated with acid etching or sandblasting to create a diffused, translucent surface that transmits light while obscuring direct visibility. Frosted glass is the ideal choice when privacy and soft, glare-free light are both required.',
    bestFor: ['Bathroom Partitions', 'Office Cubicle Screens', 'Cabinet Door Inserts', 'Bedroom Doors', 'Corridor Screens'],
    advantages: [
      'Provides privacy while maintaining natural light transmission',
      'Soft, diffused light reduces glare without needing blinds',
      'Elegant, contemporary appearance in both modern and classic interiors',
      'Available in partial or full-panel frosting patterns',
      'Easily combined with clear glass panels for design flexibility'
    ],
    limitations: [
      'Frosted surface traps fingerprints and water marks more visibly',
      'Requires regular cleaning with specialist glass cleaners',
      'Not as structurally distinct as tempered — usually paired with it',
      'Custom patterns add cost and fabrication lead time'
    ],
    priceLevel: 'Mid Range',
    durability: 'High',
    maintenance: 'Medium',
    finish: 'Sandblasted, Acid Etched, Film Applied',
    features: ['Privacy Glass', 'Light Diffusing', 'Glare Free', 'Elegant Look'],
    rooms: ['Bathroom', 'Office', 'Bedroom']
  },
  {
    id: 'glass-4',
    name: 'Clear Float Glass',
    category: 'glass',
    image: 'https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&w=800&q=80',
    description: 'Standard transparent flat glass produced by floating molten glass on a bed of molten tin, yielding a perfectly flat, optically clear surface. Clear glass is the foundational glazing material used across windows, furniture, and display cases.',
    bestFor: ['Windows', 'Frameless Shower Screens', 'Display Cabinets', 'Coffee Table Tops', 'Mirrors'],
    advantages: [
      'Maximum optical clarity and transparency',
      'Cost-effective and widely available in all sizes',
      'Excellent base for further processing — cutting, tempering, coating',
      'Neutral appearance suits all interior design styles',
      'Easy to clean and maintain'
    ],
    limitations: [
      'Standard float glass is not safety-rated — must be tempered for structural use',
      'Offers no inherent acoustic or UV insulation',
      'Fragile compared to processed safety glasses',
      'Edges require polishing or grinding when visible'
    ],
    priceLevel: 'Budget',
    durability: 'Standard',
    maintenance: 'Low',
    finish: 'Polished, Cut, Bevelled',
    features: ['Optically Clear', 'Cost Effective', 'Versatile', 'Easy to Clean'],
    rooms: ['Living Room', 'Bedroom', 'Kitchen', 'Office']
  },
  {
    id: 'glass-5',
    name: 'Tinted Glass',
    category: 'glass',
    image: 'https://images.unsplash.com/photo-1509641498745-13c26dc1ad89?auto=format&fit=crop&w=800&q=80',
    description: 'Glass manufactured with metallic oxides embedded throughout its body to absorb solar radiation and reduce glare. Tinted glass reduces heat gain while providing a distinctive coloured aesthetic — available in bronze, grey, blue, green, and charcoal tones.',
    bestFor: ['Large Windows', 'Glass Facades', 'Office Partitions', 'Decorative Panels', 'Conservatories'],
    advantages: [
      'Reduces solar heat gain — lowers indoor temperature in summer',
      'Cuts glare without blocking natural light completely',
      'Adds a premium tonal aesthetic to large glazed surfaces',
      'Provides a degree of privacy from exterior views in daylight',
      'Available as float, tempered, or laminated for maximum flexibility'
    ],
    limitations: [
      'Reduces natural light transmission compared to clear glass',
      'Colour is permanent — cannot be changed once installed',
      'Higher cost than clear float glass of the same thickness',
      'Must be processed carefully to avoid thermal stress cracking'
    ],
    priceLevel: 'Mid Range',
    durability: 'High',
    maintenance: 'Low',
    finish: 'Bronze, Grey, Blue, Green, Charcoal',
    features: ['Solar Control', 'Glare Reduction', 'Aesthetic Tones', 'Privacy'],
    rooms: ['Living Room', 'Office', 'Bathroom']
  }
];

// ─── PAINT ──────────────────────────────────────────────────
export const paintMaterials = [
  {
    id: 'paint-1',
    name: 'Matte Finish',
    category: 'paint',
    image: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=800&q=80',
    description: 'A non-reflective, flat paint finish that absorbs light rather than reflecting it. Matte paints create a calm, velvety surface that makes colours appear rich and deep — ideal for feature walls and rooms where a cocooning effect is desired.',
    bestFor: ['Bedroom Feature Walls', 'Living Room Accent Walls', 'Ceilings', 'Low-Traffic Areas', 'Hallways'],
    advantages: [
      'Hides surface imperfections and wall irregularities effectively',
      'Rich, saturated colour depth — colours appear most true to chip',
      'Elegant, non-reflective surface creates warmth and intimacy',
      'Excellent for ceilings — eliminates glare from light fittings',
      'Easier touch-up capability than gloss finishes'
    ],
    limitations: [
      'Not washable — marks and stains are difficult to remove',
      'Not suitable for kitchens, bathrooms, or high-moisture areas',
      'Prone to marks from finger prints and accidental scuffs',
      'Low durability in high-traffic corridors or hallways'
    ],
    priceLevel: 'Budget',
    durability: 'Standard',
    maintenance: 'Medium',
    finish: 'Flat / No Sheen',
    features: ['Hides Imperfections', 'Rich Colour', 'Non-Reflective', 'Warm Appearance'],
    rooms: ['Bedroom', 'Living Room', 'Office']
  },
  {
    id: 'paint-2',
    name: 'Gloss Finish',
    category: 'paint',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80',
    description: 'A highly reflective paint finish with a shiny, almost mirror-like surface. Gloss paint is the most durable finish and is highly resistant to moisture, staining, and abrasion — making it the preferred choice for woodwork, trim, and wet areas.',
    bestFor: ['Kitchen Cabinets', 'Bathroom Walls', 'Trim & Skirting Boards', 'Doors', 'Feature Furniture'],
    advantages: [
      'Highly durable — resists moisture, grease, and scrubbing',
      'Easy to wipe clean — ideal for kitchens and bathrooms',
      'Reflective surface helps brighten dark rooms',
      'Excellent adhesion and long-term colour retention',
      'Highly resistant to chipping on door frames and trim'
    ],
    limitations: [
      'Reveals every surface imperfection and brush mark',
      'Requires thorough surface preparation and sanding',
      'Can look clinical or cold in residential living spaces if overused',
      'Longer drying time between coats',
      'Strong VOC odour during application — requires ventilation'
    ],
    priceLevel: 'Mid Range',
    durability: 'Very High',
    maintenance: 'Low',
    finish: 'High Gloss Sheen',
    features: ['Washable', 'Moisture Resistant', 'Reflective', 'Durable'],
    rooms: ['Kitchen', 'Bathroom', 'Living Room']
  },
  {
    id: 'paint-3',
    name: 'Satin Finish',
    category: 'paint',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
    description: 'A mid-sheen paint finish that strikes the perfect balance between the deep richness of matte and the practicality of gloss. Satin finish offers a soft, pearl-like lustre — durable enough for everyday rooms without appearing overly shiny.',
    bestFor: ['Living Rooms', 'Dining Areas', 'Children\'s Rooms', 'Hallways', 'Master Bedrooms'],
    advantages: [
      'Balances aesthetics and durability — the most versatile finish',
      'Easier to clean than matte without the harshness of gloss',
      'Subtle sheen adds depth and visual interest to walls',
      'Good moisture resistance for kitchens and bathrooms',
      'Hides minor surface imperfections better than gloss'
    ],
    limitations: [
      'Brush and roller marks may be visible in raking light',
      'Touch-up patches can be slightly noticeable if paint ages',
      'Not as easy to clean as full gloss in very greasy areas'
    ],
    priceLevel: 'Mid Range',
    durability: 'High',
    maintenance: 'Low',
    finish: 'Pearl / Soft Sheen',
    features: ['Versatile', 'Semi-Washable', 'Subtle Sheen', 'Balanced Look'],
    rooms: ['Living Room', 'Bedroom', 'Kitchen', 'Office']
  },
  {
    id: 'paint-4',
    name: 'Textured Paint',
    category: 'paint',
    image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=800&q=80',
    description: 'A decorative wall finish containing additives such as sand, aggregate, or fibres that create a three-dimensional tactile surface. Textured paint adds architectural character and can transform a plain wall into a feature surface.',
    bestFor: ['Feature Accent Walls', 'Exterior Facades', 'Living Room Focal Walls', 'Office Reception Areas'],
    advantages: [
      'Adds depth and architectural interest without expensive wall cladding',
      'Excellent at concealing surface cracks and uneven plaster',
      'More durable than standard flat paint on feature walls',
      'Wide variety of patterns — sand, trowel, stipple, and spray',
      'Excellent for modern or industrial aesthetic interiors'
    ],
    limitations: [
      'Difficult to repaint — texture traps old paint layers',
      'Cleaning is more complex — dust and grime accumulate in texture',
      'Requires skilled application for a uniform premium result',
      'Hard to remove completely once applied',
      'Not suitable for all room types or design styles'
    ],
    priceLevel: 'Mid Range',
    durability: 'High',
    maintenance: 'Medium',
    finish: 'Sand, Trowel, Stipple, Spray Texture',
    features: ['3D Surface', 'Hides Cracks', 'Decorative', 'Architectural Character'],
    rooms: ['Living Room', 'Office', 'Bedroom']
  },
  {
    id: 'paint-5',
    name: 'Emulsion Paint',
    category: 'paint',
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=800&q=80',
    description: 'A water-based interior paint in which pigments are suspended in a water-and-polymer emulsion. The most commonly used interior paint type, available in matt, soft sheen, and silk finishes — fast-drying, low-odour, and suitable for all standard interior surfaces.',
    bestFor: ['General Interior Walls', 'Ceilings', 'All Rooms', 'Rental Properties', 'Large Surface Areas'],
    advantages: [
      'Fastest drying among paint types — recoat in 2–4 hours',
      'Low odour — safe for occupied residential spaces',
      'Easy clean-up with water — no solvents required',
      'Widely available and most cost-effective per litre',
      'Available in thousands of colours via tinting systems'
    ],
    limitations: [
      'Less durable than oil-based paints in very high-traffic areas',
      'Standard emulsion not recommended for surfaces prone to condensation',
      'May require 2–3 coats for full opacity on dark or stained surfaces',
      'Latex formulations can feel slightly rubbery when applied in cold weather'
    ],
    priceLevel: 'Budget',
    durability: 'Standard',
    maintenance: 'Medium',
    finish: 'Matt, Soft Sheen, Silk',
    features: ['Fast Drying', 'Low Odour', 'Water Based', 'Easy Application'],
    rooms: ['Living Room', 'Bedroom', 'Kitchen', 'Bathroom', 'Office']
  }
];

// ─── Combined & Helpers ──────────────────────────────────────
export const allMaterials = [...woodMaterials, ...glassMaterials, ...paintMaterials];

export const CATEGORIES = {
  wood: {
    id: 'wood',
    label: 'Wood',
    description: 'From richly grained solid hardwoods to engineered panels, wood forms the backbone of furniture, cabinetry, and joinery in residential interiors.',
    count: woodMaterials.length,
    image: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=1200&q=80',
    icon: '🪵'
  },
  glass: {
    id: 'glass',
    label: 'Glass',
    description: 'Tempered, laminated, frosted, tinted — modern glass solutions provide safety, privacy, and architectural elegance in every interior application.',
    count: glassMaterials.length,
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    icon: '🪟'
  },
  paint: {
    id: 'paint',
    label: 'Paint',
    description: 'The fastest and most transformative finish option — from velvety mattes to high-gloss sheens, the right paint finish defines every room\'s mood and character.',
    count: paintMaterials.length,
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=1200&q=80',
    icon: '🎨'
  }
};

export const getMaterialsByCategory = (category) => {
  switch (category) {
    case 'wood': return woodMaterials;
    case 'glass': return glassMaterials;
    case 'paint': return paintMaterials;
    default: return [];
  }
};

export const getMaterialById = (id) => allMaterials.find((m) => m.id === id);

export const PRICE_LEVELS = ['All', 'Budget', 'Mid Range', 'Premium'];
export const DURABILITY_LEVELS = ['All', 'Standard', 'High', 'Very High'];
export const ROOM_OPTIONS = ['All', 'Living Room', 'Bedroom', 'Kitchen', 'Bathroom', 'Office'];
