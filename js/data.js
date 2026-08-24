// YALLA Streetwear Catalog Data
const YALLA_PRODUCTS = [
  {
    id: "yalla-01",
    name: "YALLA 'OASIS' Heavyweight Hoodie",
    category: "hoodies",
    tag: "DROP 01 // CORE",
    price: 88.00,
    originalPrice: 110.00,
    isNew: true,
    isBestSeller: true,
    isTrending: true,
    rating: 4.9,
    reviewsCount: 128,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Obsidian Black", hex: "#0f1016" },
      { name: "Desert Sand", hex: "#c4a482" },
      { name: "Vintage Sage", hex: "#6b7c6e" }
    ],
    images: [
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=1000&q=80"
    ],
    description: "Engineered from custom 520 GSM ultra-heavyweight brushed French Terry. The 'OASIS' hoodie represents the core silhouette of YALLA—combining a relaxed boxy cut, extreme drop shoulders, seamless double-layered hood without drawstrings, and high-density matte rubberized logo printing on the spine.",
    features: [
      "520 GSM 100% Organic Loopback French Terry Cotton",
      "Boxy oversized silhouette with dropped shoulders",
      "Thick 2x2 ribbed cuffs & hem for shape retention",
      "Pre-shrunk vintage wash treatment",
      "Made in limited batches"
    ],
    details: {
      fabric: "100% Organic Combed Cotton",
      weight: "520 GSM Heavyweight",
      origin: "Ethically Crafted in Portugal",
      care: "Machine wash cold inside-out, hang dry only"
    },
    stock: 14
  },
  {
    id: "yalla-02",
    name: "CYBER NOMAD Oversized Graphic Tee",
    category: "tees",
    tag: "GRAPHIC SERIES",
    price: 45.00,
    originalPrice: 55.00,
    isNew: true,
    isBestSeller: false,
    isTrending: true,
    rating: 4.8,
    reviewsCount: 94,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Washed Charcoal", hex: "#22242c" },
      { name: "Off White", hex: "#ece7dc" }
    ],
    images: [
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1000&q=80"
    ],
    description: "A testament to the fusion between Middle Eastern calligraphy motifs and futuristic neo-brutalist typography. Printed on our signature 280 GSM heavyweight dry-hand cotton jersey with distressed vintage fading on the collar.",
    features: [
      "280 GSM Dry-Touch Carded Cotton",
      "High-density screen printed chest & back graphic",
      "Single-needle retro ribbed collar",
      "Reinforced twin needle stitching on hem"
    ],
    details: {
      fabric: "100% Ring-Spun Cotton",
      weight: "280 GSM Mid-Heavyweight",
      origin: "Crafted in Turkey",
      care: "Wash with like colors, do not iron on print"
    },
    stock: 22
  },
  {
    id: "yalla-03",
    name: "DESERT SHADOW Parachute Cargo Pants",
    category: "pants",
    tag: "TECHWEAR // 02",
    price: 115.00,
    originalPrice: 140.00,
    isNew: false,
    isBestSeller: true,
    isTrending: true,
    rating: 5.0,
    reviewsCount: 86,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Pitch Black", hex: "#0a0a0c" },
      { name: "Khaki Drab", hex: "#5d5c48" }
    ],
    images: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=1000&q=80"
    ],
    description: "Engineered for movement and high-stakes utility. Crafted from water-repellent ripstop nylon blend with adjustable bungee toggles at the ankles, modular 3D utility cargo pockets, and an elasticated waistband with quick-release nylon buckle.",
    features: [
      "Water-resistant Japanese Ripstop Nylon / Cotton blend",
      "6-Pocket ergonomic utility layout with waterproof zips",
      "Adjustable ankle cuffs with metal bungee cinch toggles",
      "Articulated knees for unrestricted freedom of movement"
    ],
    details: {
      fabric: "70% Ripstop Nylon, 30% Tech Cotton",
      weight: "220 GSM Technical Weave",
      origin: "Crafted in Vietnam",
      care: "Cool gentle machine wash, fast dry"
    },
    stock: 9
  },
  {
    id: "yalla-04",
    name: "MIRAGE Reflective Tactical Bomber",
    category: "outerwear",
    tag: "OUTERWEAR SPECIAL",
    price: 165.00,
    originalPrice: 195.00,
    isNew: true,
    isBestSeller: false,
    isTrending: true,
    rating: 4.9,
    reviewsCount: 42,
    sizes: ["M", "L", "XL", "XXL"],
    colors: [
      { name: "Steel Grey / Reflective", hex: "#474a51" },
      { name: "Midnight Black", hex: "#0b0c10" }
    ],
    images: [
      "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=1000&q=80"
    ],
    description: "The crown jewel of our outerwear line. Features subtle 3M reflective threading woven directly into the abrasion-resistant shell, heavy-duty gunmetal double zipper, internal carry straps for shoulder slinging, and padded satin orange lining.",
    features: [
      "Abrasion-resistant ballistic shell with 3M reflective accents",
      "Custom gunmetal dual-directional YKK zippers",
      "Internal parachute carry straps for hands-free mobility",
      "Thermal insulated quilted interior lining"
    ],
    details: {
      fabric: "100% Ballistic Tech Poly with 3M Yarn",
      weight: "Heavy Insulated Outerwear",
      origin: "Crafted in South Korea",
      care: "Specialist clean only"
    },
    stock: 6
  },
  {
    id: "yalla-05",
    name: "MONOLITH Acid Wash Boxy Tee",
    category: "tees",
    tag: "RAW FINISH",
    price: 42.00,
    originalPrice: null,
    isNew: false,
    isBestSeller: true,
    isTrending: false,
    rating: 4.7,
    reviewsCount: 153,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Acid Stone", hex: "#525459" },
      { name: "Raw Olive", hex: "#474b3d" }
    ],
    images: [
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1000&q=80"
    ],
    description: "Each piece undergoes a hand-applied mineral acid washing process, giving it a 1-of-1 individual character. Featuring an ultra-wide boxy cut, dropped sleeve hems, and subtle tonal YALLA insignia embroidery at the neckline.",
    features: [
      "300 GSM Heavy combed vintage washed cotton",
      "Unique mineral wash texture on every piece",
      "Zero shrink post-wash technology",
      "Thick collar band that never sags"
    ],
    details: {
      fabric: "100% Heavy Combed Cotton",
      weight: "300 GSM Heavyweight",
      origin: "Crafted in Portugal",
      care: "Machine wash cold inside-out"
    },
    stock: 19
  },
  {
    id: "yalla-06",
    name: "NIGHTFALL Tech-Fleece Zip Hoodie",
    category: "hoodies",
    tag: "TECH FLEECE",
    price: 98.00,
    originalPrice: 120.00,
    isNew: true,
    isBestSeller: false,
    isTrending: true,
    rating: 4.9,
    reviewsCount: 67,
    sizes: ["M", "L", "XL", "XXL"],
    colors: [
      { name: "Matte Black", hex: "#121214" },
      { name: "Cyber Grey", hex: "#35383f" }
    ],
    images: [
      "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=1000&q=80"
    ],
    description: "Engineered double-knit thermal tech fleece that traps body heat without added bulk. Features welded tape detailing along zip tracks, hidden earphone cable slots, and a structured scuba hood with high neck coverage.",
    features: [
      "Engineered Double-Knit Thermal Spacer Fleece",
      "Welded waterproof polyurethane zip accents",
      "Ergonomic raglan sleeves for athletic mobility",
      "Deep kangaroo pockets with internal zipped coin stash"
    ],
    details: {
      fabric: "66% Cotton, 34% Tech Polyester",
      weight: "440 GSM Dual-Face Fabric",
      origin: "Crafted in Italy",
      care: "Cold wash, do not tumble dry"
    },
    stock: 11
  },
  {
    id: "yalla-07",
    name: "VELOCITY Heavyweight Relaxed Sweatpants",
    category: "pants",
    tag: "LOUNGE // LUXURY",
    price: 78.00,
    originalPrice: 95.00,
    isNew: false,
    isBestSeller: true,
    isTrending: false,
    rating: 4.8,
    reviewsCount: 110,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Oatmeal Melange", hex: "#d8d3c5" },
      { name: "Obsidian Black", hex: "#0f1016" }
    ],
    images: [
      "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=1000&q=80"
    ],
    description: "The definitive everyday luxury sweatpant. Cut in an oversized, wide-leg draping silhouette with thick inner drawstrings, deep welt pockets, and custom antique brass eyelets.",
    features: [
      "480 GSM 100% French Terry Cotton",
      "Deep hidden zipped side pockets",
      "Thick elasticated rib waistband with chunky cotton drawcord",
      "Clean open-hem ankle drape"
    ],
    details: {
      fabric: "100% Organic Heavy Cotton",
      weight: "480 GSM Heavyweight",
      origin: "Crafted in Portugal",
      care: "Machine wash cold, air dry"
    },
    stock: 16
  },
  {
    id: "yalla-08",
    name: "NEO-BEDOUIN Tactical Modular Crossbody",
    category: "accessories",
    tag: "EQUIPMENT",
    price: 58.00,
    originalPrice: null,
    isNew: true,
    isBestSeller: false,
    isTrending: true,
    rating: 4.9,
    reviewsCount: 51,
    sizes: ["ONE SIZE"],
    colors: [
      { name: "Tactical Matte Black", hex: "#111111" }
    ],
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=1000&q=80"
    ],
    description: "Built for city wanderers and jet-setters. Made with military-grade 1000D Cordura ballistic nylon with Fidlock magnetic buckle, waterproof seam seals, and detachable modular key fobs.",
    features: [
      "1000D Cordura Ballistic Waterproof Nylon",
      "German-engineered quick-release Fidlock magnetic clasp",
      "Laser-cut MOLLE webbing for accessory attachments",
      "Padded air-mesh back panel for comfort against sweat"
    ],
    details: {
      fabric: "1000D Cordura Nylon & Waterproof Tarpaulin",
      weight: "Ultra-Lightweight 340g",
      origin: "Crafted in Japan",
      care: "Wipe with damp cloth"
    },
    stock: 25
  },
  {
    id: "yalla-09",
    name: "YALLA 'VORTEX' Reversible Puffer Vest",
    category: "outerwear",
    tag: "OUTERWEAR SPECIAL",
    price: 135.00,
    originalPrice: 160.00,
    isNew: true,
    isBestSeller: true,
    isTrending: true,
    rating: 5.0,
    reviewsCount: 39,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Liquid Silver / Matte Black", hex: "#8c8e96" },
      { name: "Deep Earth Brown", hex: "#423126" }
    ],
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=1000&q=80"
    ],
    description: "Two aesthetics in one garment. A metallic liquid chrome sheen on one side flips into a stealth matte noir on the other. Filled with eco-down insulation rated for cold city nights.",
    features: [
      "Fully reversible 2-in-1 construct",
      "Sustainably sourced 700-fill power thermo-loft insulation",
      "Bungee cinched hem to customize cropped or elongated silhouette",
      "Dual fleece-lined side hand warmer pockets"
    ],
    details: {
      fabric: "Nylon Gloss / Matte Tech Shell",
      weight: "Mid-Weight Insulated",
      origin: "Crafted in South Korea",
      care: "Dry clean recommended"
    },
    stock: 8
  },
  {
    id: "yalla-10",
    name: "YALLA EMBROIDERED Heavy Rib Beanie",
    category: "accessories",
    tag: "ESSENTIAL",
    price: 28.00,
    originalPrice: null,
    isNew: false,
    isBestSeller: true,
    isTrending: false,
    rating: 4.9,
    reviewsCount: 215,
    sizes: ["ONE SIZE"],
    colors: [
      { name: "Jet Black", hex: "#0b0b0d" },
      { name: "Sandstone", hex: "#d6c3b2" },
      { name: "Signal Orange", hex: "#ff5500" }
    ],
    images: [
      "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=80"
    ],
    description: "Crafted from a non-itchy Merino wool and soft acrylic blend. Features a chunky 7-gauge fisherman rib knit with our high-density YALLA 3D embroidery patch on the fold.",
    features: [
      "50% Merino Wool, 50% Anti-Pilling Acrylic",
      "Thick fold-over brim for custom fit",
      "Thermal comfort from -5°C to 15°C",
      "Snug shape that never stretches out"
    ],
    details: {
      fabric: "Merino Wool Blend",
      weight: "Heavy Knit",
      origin: "Crafted in UK",
      care: "Hand wash cold, dry flat"
    },
    stock: 35
  },
  {
    id: "yalla-11",
    name: "ECLIPSE Distressed Denim Overshirt",
    category: "outerwear",
    tag: "DROP 02",
    price: 125.00,
    originalPrice: 150.00,
    isNew: true,
    isBestSeller: false,
    isTrending: true,
    rating: 4.8,
    reviewsCount: 31,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Vintage Indigo Wash", hex: "#3b4859" },
      { name: "Asphalt Black", hex: "#1e1e24" }
    ],
    images: [
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1000&q=80"
    ],
    description: "Heavy 14.5oz Japanese selvedge denim, enzyme washed with subtle distress frayed hems and silver shank hardware. Can be styled as a rugged jacket or buttoned as an oversized layer.",
    features: [
      "14.5oz Japanese Raw Ring Selvedge Denim",
      "Custom engraved YALLA antique silver hardware",
      "Double chest bellows pockets with button flap closure",
      "Frayed raw hem detailing"
    ],
    details: {
      fabric: "100% Selvedge Cotton",
      weight: "14.5 oz Rigid",
      origin: "Crafted in Okayama, Japan",
      care: "Wash rarely, inside out in cold water"
    },
    stock: 7
  },
  {
    id: "yalla-12",
    name: "SAHARA Utility Cargo Shorts",
    category: "pants",
    tag: "SUMMER DROP",
    price: 65.00,
    originalPrice: 80.00,
    isNew: false,
    isBestSeller: false,
    isTrending: false,
    rating: 4.6,
    reviewsCount: 48,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Sand Dune", hex: "#cfb997" },
      { name: "Stealth Black", hex: "#14151a" }
    ],
    images: [
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&w=1000&q=80"
    ],
    description: "Wide-fit knee-length technical shorts with modular webbing belts, oversized 3D cargo compartments, and breathable ripstop fabrication engineered for maximum airflow.",
    features: [
      "High-density lightweight nylon cotton twill",
      "Built-in adjustable nylon webbing belt with D-ring",
      "Reinforced seat panel for extreme durability",
      "Mesh pocket lining for rapid ventilation"
    ],
    details: {
      fabric: "65% Cotton, 35% Nylon Twill",
      weight: "200 GSM Summer Weave",
      origin: "Crafted in Vietnam",
      care: "Machine wash cold"
    },
    stock: 18
  }
];

// Lookbook collections data
const YALLA_LOOKBOOK = [
  {
    id: "look-01",
    title: "NOCTURNAL DUST // SS26",
    subtitle: "When the desert winds meet the urban twilight.",
    image: "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=1200&q=80",
    featuredProducts: ["yalla-01", "yalla-03", "yalla-08"],
    description: "Shot in the brutalist concrete structures at dusk, showcasing heavy draping cottons against sharp technical lines."
  },
  {
    id: "look-02",
    title: "NEO-NOMAD // CAPSULE",
    subtitle: "Built for movement, designed for the future.",
    image: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1200&q=80",
    featuredProducts: ["yalla-04", "yalla-02", "yalla-10"],
    description: "An homage to modern wanderers. Outerwear layered with oversized graphic tees and tactical bags."
  },
  {
    id: "look-03",
    title: "MONOCHROME FREEDOM // V.03",
    subtitle: "Stripping away noise. Embracing silhouette.",
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1200&q=80",
    featuredProducts: ["yalla-05", "yalla-07", "yalla-09"],
    description: "Exploring heavy washes, distressed details, and boxy proportions that redefine modern luxury streetwear."
  }
];

// Testimonials & Reviews
const YALLA_REVIEWS = [
  {
    name: "Tariq Al-Mansoor",
    handle: "@tariq.street",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    comment: "The 520 GSM 'OASIS' Hoodie is genuinely the best heavyweight hoodie I've ever owned. The drape, the lack of drawstrings, and the spine print are insane quality.",
    product: "YALLA 'OASIS' Heavyweight Hoodie",
    verified: true
  },
  {
    name: "Malik Fernando",
    handle: "@malik_fdo",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    comment: "Shipping was super fast. The parachute cargo pants fit crazy good with chunky sneakers. Love what YALLA is doing with the streetwear scene!",
    product: "DESERT SHADOW Parachute Cargo Pants",
    verified: true
  },
  {
    name: "Sarah Jenkins",
    handle: "@sarah.kicks",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    comment: "Materials are 10/10. The acid wash on the Monolith tee is completely unique. Definitely ordering the bomber jacket next drop.",
    product: "MONOLITH Acid Wash Boxy Tee",
    verified: true
  }
];

// Global helper to find product by id
function getProductById(id) {
  return YALLA_PRODUCTS.find(p => p.id === id);
}

// Global helper to get products by category
function getProductsByCategory(category) {
  if (!category || category === "all") return YALLA_PRODUCTS;
  return YALLA_PRODUCTS.filter(p => p.category === category);
}
