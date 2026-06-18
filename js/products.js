const DEFAULT_PRODUCTS = [
  // === TOILETS & WC ===
  {
    id: 1,
    name: "Veil Intelligent Wall-Hung Toilet",
    brand: "Kohler",
    category: "Toilets & WC",
    price: 385000,
    discount: 15,
    rating: 4.9,
    reviewsCount: 42,
    stockStatus: "In Stock",
    inStock: true,
    badge: "Best Seller",
    images: [
      "https://images.unsplash.com/photo-1521207418485-99c705420785?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80"
    ],
    description: "The Veil intelligent toilet offers integrated cleansing with a sleek, minimalist style. From its clean design to its advanced features, it provides ultimate comfort and hygiene.",
    specs: { "Type": "Wall-Hung", "Cleansing": "Integrated Bidet", "Seat": "Heated, Soft-Close", "Flush": "Dual-Flush (3/4.5L)", "Dimensions": "675 x 425 x 410 mm" },
    reviews: [
      { name: "Aditya Sharma", rating: 5, comment: "Absolutely luxury. Worth every rupee for the smart features.", date: "2026-04-10" },
      { name: "Priya Nair", rating: 5, comment: "Looks incredibly sleek on our grey bathroom wall.", date: "2026-05-02" }
    ]
  },
  {
    id: 2,
    name: "Cera Rimless One-Piece Smart WC",
    brand: "Cera",
    category: "Toilets & WC",
    price: 48500,
    discount: 10,
    rating: 4.7,
    reviewsCount: 28,
    stockStatus: "In Stock",
    inStock: true,
    badge: "Trending",
    images: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1629079447777-1e605162dc8d?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Modern floor-mounted one-piece closet featuring high-tech rimless flushing, nano-glaze antibacterial finish, and an automatic sensor lid.",
    specs: { "Type": "One-Piece Floor Mount", "Flush": "Siphon Jet", "Finish": "Nano-Glaze White", "Outlet": "S-Trap (220mm)", "Dimensions": "710 x 390 x 680 mm" },
    reviews: [
      { name: "Rahul Verma", rating: 4.5, comment: "Very sanitary, easy to clean rimless bowl.", date: "2026-03-15" }
    ]
  },
  {
    id: 3,
    name: "Hindware Constellation Touchless WC",
    brand: "Hindware",
    category: "Toilets & WC",
    price: 32000,
    discount: 12,
    rating: 4.6,
    reviewsCount: 35,
    stockStatus: "In Stock",
    inStock: true,
    badge: "New",
    images: [
      "https://images.unsplash.com/photo-1543968996-ee822b8176ba?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1628602813485-4e8b09442e98?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Hindware Constellation features modern touchless wave sensor flush, luxury design lines, and double siphon technology for powerful clearing.",
    specs: { "Type": "One-Piece", "Sensor": "Wave to Flush (AA Battery powered)", "Trap": "S-Trap", "Material": "Vitreous China", "Dimensions": "700 x 380 x 740 mm" },
    reviews: []
  },
  {
    id: 4,
    name: "Jaquar Opal Rimless Wall-Hung WC",
    brand: "Jaquar",
    category: "Toilets & WC",
    price: 24500,
    discount: 18,
    rating: 4.8,
    reviewsCount: 19,
    stockStatus: "In Stock",
    inStock: true,
    badge: "Popular",
    images: [
      "https://images.unsplash.com/photo-1618221381711-42ca8ab6e908?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1545693315-85b6be26a3d6?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Clean geometric profiles and premium build make the Opal WC a luxury choice. Perfect compatibility with Jaquar concealed cisterns.",
    specs: { "Type": "Wall-Hung Closet", "Cistern": "Sold Separately", "Seat": "Urea Soft Close Slim Seat", "Flushing": "Rimless Swirling Flush", "Dimensions": "545 x 360 x 340 mm" },
    reviews: []
  },
  {
    id: 5,
    name: "Parryware Verve Wall Closet with Cistern",
    brand: "Parryware",
    category: "Toilets & WC",
    price: 18900,
    discount: 8,
    rating: 4.4,
    reviewsCount: 15,
    stockStatus: "In Stock",
    inStock: true,
    badge: "",
    images: [
      "https://images.unsplash.com/photo-1609766918277-e54705068936?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1564577160324-112d603f750f?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Parryware's flagship wall closet featuring an integrated dual-flush concealed reservoir and sleek ceramic body.",
    specs: { "Type": "Wall Closet Combo", "Cistern": "Included", "Liters per Flush": "3L / 6L", "Seat Cover": "Duroplast Soft-Close", "Dimensions": "520 x 365 x 375 mm" },
    reviews: []
  },
  {
    id: 6,
    name: "Kohler San Souci Comfort Height WC",
    brand: "Kohler",
    category: "Toilets & WC",
    price: 78000,
    discount: 15,
    rating: 4.9,
    reviewsCount: 21,
    stockStatus: "Low Stock",
    inStock: true,
    badge: "Bestseller",
    images: [
      "https://images.unsplash.com/photo-1564540583246-a4e17ca37b28?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1695002817411-203c7f19dfa3?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Low-profile, sleek design of the San Souci toilet delivers clean style and powerful water-saving performance.",
    specs: { "Type": "One-Piece Round-Front", "Height": "Comfort Height (17.5 inches)", "Flush Type": "Gravity Flush 1.28 GPF", "Material": "Vitreous China", "Dimensions": "690 x 415 x 650 mm" },
    reviews: []
  },
  {
    id: 7,
    name: "Cera Ivory Classic Floor Closet",
    brand: "Cera",
    category: "Toilets & WC",
    price: 8900,
    discount: 5,
    rating: 4.2,
    reviewsCount: 9,
    stockStatus: "In Stock",
    inStock: true,
    badge: "Budget Friendly",
    images: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1629079447777-1e605162dc8d?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Affordable floor-mounted closet with high reliability, conventional wash-down flush, and beautiful gloss ivory look.",
    specs: { "Type": "Floor Mount Coupled", "Flushing System": "Wash Down", "Outlet": "P-Trap", "Seat": "Standard PP Cover", "Dimensions": "680 x 370 x 780 mm" },
    reviews: []
  },

  // === WASH BASINS ===
  {
    id: 8,
    name: "Luxury Oval Countertop Basin",
    brand: "Kohler",
    category: "Wash Basins",
    price: 26500,
    discount: 10,
    rating: 4.8,
    reviewsCount: 54,
    stockStatus: "In Stock",
    inStock: true,
    badge: "Best Seller",
    images: [
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1628602813485-4e8b09442e98?auto=format&fit=crop&w=800&q=80"
    ],
    description: "This premium oval wash basin boasts ultra-thin edges made with advanced ceramic clay, providing a contemporary aesthetic for high-end master suites.",
    specs: { "Installation": "Countertop Vessel", "Shape": "Oval", "Material": "Fine Ceramic", "Finish": "Glossy Alabaster White", "Dimensions": "580 x 380 x 135 mm" },
    reviews: [
      { name: "Anjali Gupta", rating: 5, comment: "Exquisite finishing, cleans so easily. No water spots left behind.", date: "2026-05-18" }
    ]
  },
  {
    id: 9,
    name: "Cera Nero Black Matte Ceramic Basin",
    brand: "Cera",
    category: "Wash Basins",
    price: 18200,
    discount: 15,
    rating: 4.6,
    reviewsCount: 17,
    stockStatus: "In Stock",
    inStock: true,
    badge: "Designer's Pick",
    images: [
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1629079447777-1e605162dc8d?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Bold matte black rectangular countertop vessel sink, featuring anti-scratch nano glaze coatings. Perfect for moody, high-end guest rooms.",
    specs: { "Installation": "Countertop Vessel", "Shape": "Rectangle", "Finish": "Matte Charcoal Black", "Drain Hole": "Standard 45mm", "Dimensions": "500 x 400 x 140 mm" },
    reviews: []
  },
  {
    id: 10,
    name: "Jaquar Artize Premium Countertop Basin",
    brand: "Jaquar",
    category: "Wash Basins",
    price: 34000,
    discount: 20,
    rating: 4.9,
    reviewsCount: 31,
    stockStatus: "In Stock",
    inStock: true,
    badge: "Premium Artize",
    images: [
      "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1695002817411-203c7f19dfa3?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Artize represents the luxury brand of Jaquar. This basin has organic fluid curves and is manufactured from highly durable fine fireclay.",
    specs: { "Installation": "Vessel/Countertop", "Shape": "Organic Curved", "Color": "Snow White", "Warranty": "10 Years", "Dimensions": "620 x 410 x 120 mm" },
    reviews: []
  },
  {
    id: 11,
    name: "Hindware Italian Collection Pedestal Basin",
    brand: "Hindware",
    category: "Wash Basins",
    price: 9800,
    discount: 8,
    rating: 4.3,
    reviewsCount: 22,
    stockStatus: "In Stock",
    inStock: true,
    badge: "",
    images: [
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1564577160324-112d603f750f?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Classic Italian styling with full-length pedestal to cover internal plumbing. Made from luxury vitreous china.",
    specs: { "Installation": "Floor Mount / Wall Hooked", "Structure": "Basin + Full Pedestal", "Material": "Vitreous China", "Overflow Hole": "Integrated", "Dimensions": "550 x 440 x 850 mm" },
    reviews: []
  },
  {
    id: 12,
    name: "Parryware Elite Semi-Recessed Basin",
    brand: "Parryware",
    category: "Wash Basins",
    price: 11500,
    discount: 10,
    rating: 4.5,
    reviewsCount: 14,
    stockStatus: "In Stock",
    inStock: true,
    badge: "",
    images: [
      "https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1545693315-85b6be26a3d6?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Blends seamlessly into thin granite counters. Sits semi-recessed to save vanity space while maintaining volume.",
    specs: { "Installation": "Semi-Recessed", "Shape": "Soft Square", "Material": "Ceramic", "Finish": "High Gloss White", "Dimensions": "480 x 480 x 160 mm" },
    reviews: []
  },
  {
    id: 13,
    name: "Kohler Forefront Rectangular Vessel",
    brand: "Kohler",
    category: "Wash Basins",
    price: 21000,
    discount: 12,
    rating: 4.7,
    reviewsCount: 38,
    stockStatus: "Low Stock",
    inStock: true,
    badge: "Trending",
    images: [
      "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Clean rectangular lines and shallow basin depth create a bold minimalist look that coordinates with Kohler wall faucets.",
    specs: { "Installation": "Vessel Countertop", "Shape": "Rectangle", "Width": "584 mm", "Length": "460 mm", "Warranty": "10 Years" },
    reviews: []
  },
  {
    id: 14,
    name: "Somany Ceramic Round Corner Basin",
    brand: "Somany",
    category: "Wash Basins",
    price: 7500,
    discount: 5,
    rating: 4.1,
    reviewsCount: 11,
    stockStatus: "In Stock",
    inStock: true,
    badge: "",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1628602813485-4e8b09442e98?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Compact wall-hung or countertop basin ideal for space-constrained powder rooms, made of Somany Premium ceramic.",
    specs: { "Installation": "Wall-Hung / Tabletop", "Shape": "Square Rounded", "Material": "Ceramic", "Color": "White", "Dimensions": "410 x 410 x 140 mm" },
    reviews: []
  },

  // === FAUCETS & TAPS ===
  {
    id: 15,
    name: "Kohler Purist Single Control Basin Faucet",
    brand: "Kohler",
    category: "Faucets & Taps",
    price: 38900,
    discount: 15,
    rating: 4.9,
    reviewsCount: 61,
    stockStatus: "In Stock",
    inStock: true,
    badge: "Luxury Favorite",
    images: [
      "https://images.unsplash.com/photo-1585797149665-17730db00067?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1629079447777-1e605162dc8d?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Purist faucets combine simple, architectural forms with sensual design lines. Features solid brass construction and premium ceramic disc valves.",
    specs: { "Installation": "Single Hole Deck Mount", "Material": "Solid Brass", "Finish": "Vibrant Brushed Bronze", "Valve Type": "Ceramic Disc", "Flow Rate": "1.2 GPM" },
    reviews: [
      { name: "Siddharth Sen", rating: 5, comment: "The brushed bronze finish is stunning. Extremely smooth operation.", date: "2026-06-01" }
    ]
  },
  {
    id: 16,
    name: "Jaquar Alive Tall Boy Basin Mixer",
    brand: "Jaquar",
    category: "Faucets & Taps",
    price: 14500,
    discount: 10,
    rating: 4.7,
    reviewsCount: 47,
    stockStatus: "In Stock",
    inStock: true,
    badge: "Best Seller",
    images: [
      "https://images.unsplash.com/photo-1585797149591-6de182d8c368?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1695002817411-203c7f19dfa3?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Extra-height single-lever basin mixer designed for tabletop bowls. Features premium chrome plating and soft water aerator technology.",
    specs: { "Installation": "Single Hole Tabletop", "Type": "Tall Body", "Finish": "High Gloss Chrome", "Aerator": "Integrated Neoperl", "Warranty": "10 Years" },
    reviews: []
  },
  {
    id: 17,
    name: "Cera Gold Premium Single-Lever Mixer",
    brand: "Cera",
    category: "Faucets & Taps",
    price: 21500,
    discount: 12,
    rating: 4.5,
    reviewsCount: 18,
    stockStatus: "In Stock",
    inStock: true,
    badge: "Trending",
    images: [
      "https://images.unsplash.com/photo-1608248597481-496100c8c836?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1628602813485-4e8b09442e98?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Gleaming gold-plated luxury basin mixer. Adds an instant splash of premium royalty to white marble countertops.",
    specs: { "Installation": "Deck Mount", "Material": "Brass", "Finish": "24k Gold Electroplated", "Handle": "Single Lever", "Dimensions": "310 mm height" },
    reviews: []
  },
  {
    id: 18,
    name: "Hindware sensor automatic basin tap",
    brand: "Hindware",
    category: "Faucets & Taps",
    price: 16800,
    discount: 10,
    rating: 4.4,
    reviewsCount: 30,
    stockStatus: "In Stock",
    inStock: true,
    badge: "Touchless Tech",
    images: [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1545693315-85b6be26a3d6?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Intelligent infrared sensor faucet with auto-shutoff. Powered by batteries or AC adapter. Perfect for touch-free hygienic washrooms.",
    specs: { "Installation": "Deck Mount", "Control": "Infrared Proximity Sensor", "Power Source": "4x AA batteries or AC 220V", "Sensor Range": "10-15 cm", "Warranty": "2 Years" },
    reviews: []
  },
  {
    id: 19,
    name: "Parryware Neo Wall Mounted Mixer",
    brand: "Parryware",
    category: "Faucets & Taps",
    price: 8900,
    discount: 5,
    rating: 4.2,
    reviewsCount: 16,
    stockStatus: "In Stock",
    inStock: true,
    badge: "",
    images: [
      "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1564577160324-112d603f750f?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Two-in-one wall mounted cold/hot water faucet with long spout. Durable ceramic cartridge and clean design.",
    specs: { "Installation": "Wall Mounted", "Distance between inlets": "150 mm", "Spout Reach": "200 mm", "Finish": "Chrome Polish", "Material": "Brass" },
    reviews: []
  },
  {
    id: 20,
    name: "Jaquar Queen's Classic Pillar Tap",
    brand: "Jaquar",
    category: "Faucets & Taps",
    price: 9400,
    discount: 8,
    rating: 4.6,
    reviewsCount: 25,
    stockStatus: "In Stock",
    inStock: true,
    badge: "Retro Luxury",
    images: [
      "https://images.unsplash.com/photo-1617806118233-18e1db207f62?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1629079447777-1e605162dc8d?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Elegant retro cross-handle pillar tap, modeled after royal Victorian styles with modern ceramic cartridges inside.",
    specs: { "Installation": "Pillar Deck Mount", "Water Control": "Dual Knob (Hot/Cold)", "Material": "Grade-A Brass", "Finish": "Chrome Finish", "Warranty": "10 Years" },
    reviews: []
  },
  {
    id: 21,
    name: "Kohler Component Wall Mount Faucet Dial",
    brand: "Kohler",
    category: "Faucets & Taps",
    price: 49500,
    discount: 18,
    rating: 4.9,
    reviewsCount: 12,
    stockStatus: "Out Of Stock",
    inStock: false,
    badge: "Exquisite",
    images: [
      "https://images.unsplash.com/photo-1508333706533-1ab43ecb1606?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1628602813485-4e8b09442e98?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Part of the customizable Kohler Component series. Featuring a luxury wall mounted spout combined with single dial control.",
    specs: { "Installation": "Wall Mount", "Spout Length": "220 mm", "Valves": "Thermostatic Dial", "Finish": "Matte Black", "Material": "Solid Brass" },
    reviews: []
  },

  // === SHOWERS ===
  {
    id: 22,
    name: "Jaquar RainJoy Rainfall Multi-Flow Shower",
    brand: "Jaquar",
    category: "Showers",
    price: 145000,
    discount: 20,
    rating: 4.8,
    reviewsCount: 68,
    stockStatus: "In Stock",
    inStock: true,
    badge: "Best Seller",
    images: [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1629079447777-1e605162dc8d?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Pamper yourself with the RainJoy ceiling-integrated overhead shower. Delivers a natural rain-like spray, mist spray, and water column for massage.",
    specs: { "Type": "Ceiling Mounted", "Size": "500 x 500 mm", "Spray Modes": "Rain, Intense Rain, Mist", "Nozzles": "Anti-Lime Rubber Nozzles", "Material": "Stainless Steel SS304" },
    reviews: [
      { name: "Vikram Malhotra", rating: 5, comment: "It literally feels like a tropical cloud in our bathroom. Amazing pressure.", date: "2026-04-20" }
    ]
  },
  {
    id: 23,
    name: "Kohler Statement Multifunction Shower Column",
    brand: "Kohler",
    category: "Showers",
    price: 165000,
    discount: 15,
    rating: 4.9,
    reviewsCount: 39,
    stockStatus: "In Stock",
    inStock: true,
    badge: "Luxury Pick",
    images: [
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1695002817411-203c7f19dfa3?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Thermostatic shower column with a overhead rainfall disk, handheld shower wand, and multiple body jets for absolute luxury.",
    specs: { "Installation": "Exposed Wall Mount", "Mixer": "Thermostatic (38°C Safety Lock)", "Overhead Size": "300 mm round", "Hose length": "1.5 m anti-twist", "Finish": "Polished Chrome" },
    reviews: []
  },
  {
    id: 24,
    name: "Cera Hydra Massage Shower Panel",
    brand: "Cera",
    category: "Showers",
    price: 28900,
    discount: 10,
    rating: 4.5,
    reviewsCount: 24,
    stockStatus: "In Stock",
    inStock: true,
    badge: "Value Premium",
    images: [
      "https://images.unsplash.com/photo-1520182209075-8167f56cf80b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1628602813485-4e8b09442e98?auto=format&fit=crop&w=800&q=80"
    ],
    description: "A luxury aluminum body shower panel featuring 4 body massage jets, overhead waterfall spout, and modern glass accessory shelf.",
    specs: { "Material": "Anodized Aluminum", "Panel Height": "1500 mm", "Body Jets": "4 Adjustable Micro-jets", "Control Valves": "4 independent ceramic knobs", "Hand Shower": "ABS Chrome Plate" },
    reviews: []
  },
  {
    id: 25,
    name: "Hindware Rain-Dance Hand Shower Set",
    brand: "Hindware",
    category: "Showers",
    price: 4800,
    discount: 15,
    rating: 4.3,
    reviewsCount: 41,
    stockStatus: "In Stock",
    inStock: true,
    badge: "",
    images: [
      "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1545693315-85b6be26a3d6?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Ergonomic multi-mode hand shower with a flexible chrome-plated steel hose, sliding bar support, and easy-clean nozzles.",
    specs: { "Modes": "Massage, Rain, Spray, Combined", "Dial Diameter": "120 mm", "Hose": "1.75m flexible", "Sliding Rail": "Included (Stainless Steel)", "Warranty": "5 Years" },
    reviews: []
  },
  {
    id: 26,
    name: "Somany Elite Square Overhead Shower",
    brand: "Somany",
    category: "Showers",
    price: 9800,
    discount: 12,
    rating: 4.4,
    reviewsCount: 15,
    stockStatus: "In Stock",
    inStock: true,
    badge: "",
    images: [
      "https://images.unsplash.com/photo-1504198453319-5ce911bafcde?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1564577160324-112d603f750f?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Thin stainless steel overhead shower with a clean square design. Aerator mixture saves water while maximizing spray sensation.",
    specs: { "Size": "250 x 250 mm", "Thickness": "Only 2.5 mm", "Material": "Stainless Steel SS304", "Arm Length": "450 mm Wall-mounted", "Finish": "Polished Chrome" },
    reviews: []
  },
  {
    id: 27,
    name: "Kohler Statement Luxury Body Spray Jet",
    brand: "Kohler",
    category: "Showers",
    price: 15500,
    discount: 10,
    rating: 4.7,
    reviewsCount: 11,
    stockStatus: "Low Stock",
    inStock: true,
    badge: "Hydrotherapy",
    images: [
      "https://images.unsplash.com/photo-1517502884422-41eaaced0168?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1629079447777-1e605162dc8d?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Wall-embedded luxury body spray jet with target hydro-massage. Fully adjustable angle pivot and anti-clogging screen.",
    specs: { "Type": "Flush Wall Mount", "Adjustment": "30-degree ball joint", "Material": "Brass core", "Spray Technology": "Katalyst Air-induction", "Warranty": "10 Years" },
    reviews: []
  },

  // === VANITIES ===
  {
    id: 28,
    name: "Luxury Wooden Double Vanity Combo",
    brand: "Kohler",
    category: "Bathroom Vanities",
    price: 215000,
    discount: 18,
    rating: 4.9,
    reviewsCount: 16,
    stockStatus: "In Stock",
    inStock: true,
    badge: "Trending",
    images: [
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1628602813485-4e8b09442e98?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Stunning wall-hung luxury washstand with two solid wooden drawer units, a seamless white quartz stone top, and integrated double basins.",
    specs: { "Cabinet Material": "Solid Marine Plywood", "Countertop": "Calacatta Quartz", "Sinks": "Double Ceramic Vessel", "Drawers": "Soft-Close DTC Sliders", "Dimensions": "1200 x 480 x 500 mm" },
    reviews: [
      { name: "Devendra Rathore", rating: 5, comment: "Pure class. Drawers slide in total silence. Top slab is gorgeous.", date: "2026-03-29" }
    ]
  },
  {
    id: 29,
    name: "Cera Classic Oak Single Vanity Cabinet",
    brand: "Cera",
    category: "Bathroom Vanities",
    price: 42000,
    discount: 10,
    rating: 4.6,
    reviewsCount: 25,
    stockStatus: "In Stock",
    inStock: true,
    badge: "Best Seller",
    images: [
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1629079447777-1e605162dc8d?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Warm oak textured single cabinet with high water resistance. Includes single white ceramic sink basin and anti-mist circular mirror.",
    specs: { "Cabinet Material": "Plywood + Melamine Coating", "Countertop": "Integrated Ceramic", "Mirror Size": "600 mm Round LED", "Hinges": "Soft-closing hydraulic", "Dimensions": "800 x 470 x 450 mm" },
    reviews: []
  },
  {
    id: 30,
    name: "Jaquar Artize Floating Luxury Console",
    brand: "Jaquar",
    category: "Bathroom Vanities",
    price: 89000,
    discount: 15,
    rating: 4.8,
    reviewsCount: 10,
    stockStatus: "Low Stock",
    inStock: true,
    badge: "Premium Artize",
    images: [
      "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1695002817411-203c7f19dfa3?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Ultra-luxury marble pattern porcelain console with golden frame details. Includes integrated hidden storage box.",
    specs: { "Frame Material": "Stainless Steel Gold Plated", "Body": "Sintered Stone Slate", "Cabinet": "Waterproof PVC Panel", "Drawers": "Push-to-open", "Dimensions": "1000 x 500 x 400 mm" },
    reviews: []
  },
  {
    id: 31,
    name: "Hindware Classique Compact Vanity Set",
    brand: "Hindware",
    category: "Bathroom Vanities",
    price: 22000,
    discount: 8,
    rating: 4.2,
    reviewsCount: 14,
    stockStatus: "In Stock",
    inStock: true,
    badge: "",
    images: [
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1545693315-85b6be26a3d6?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Space-saving compact vanity console in glossy white PVC, featuring a hinged lower shelf for bathroom towel storage.",
    specs: { "Material": "PVC Board (100% Waterproof)", "Sink": "Premium Vitreous Basin", "Finish": "High Gloss White Lacquer", "Warranty": "3 Years", "Dimensions": "600 x 420 x 820 mm" },
    reviews: []
  },
  {
    id: 32,
    name: "Somany Granite Top Double Drawer Vanity",
    brand: "Somany",
    category: "Bathroom Vanities",
    price: 54000,
    discount: 12,
    rating: 4.5,
    reviewsCount: 19,
    stockStatus: "In Stock",
    inStock: true,
    badge: "",
    images: [
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1564577160324-112d603f750f?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Luxurious black granite slab vanity countertop supported on a rich textured charcoal grey cabinet base.",
    specs: { "Countertop": "Black Granite", "Cabinet": "Waterproof Marine Grade MDF", "Finish": "Charcoal Grey Matt", "Basin Shape": "Under-counter Oval", "Dimensions": "900 x 520 x 480 mm" },
    reviews: []
  },
  {
    id: 33,
    name: "Parryware Prime Wall Vanity Cabinet",
    brand: "Parryware",
    category: "Bathroom Vanities",
    price: 19500,
    discount: 10,
    rating: 4.3,
    reviewsCount: 21,
    stockStatus: "In Stock",
    inStock: true,
    badge: "Budget Choice",
    images: [
      "https://images.unsplash.com/photo-1600573473747-063a8a3014a6?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1628602813485-4e8b09442e98?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Simple, highly functional waterproof bathroom vanity in a beautiful woodgrain finish. Integrated washbasin makes cleaning quick.",
    specs: { "Material": "Waterproof HDMR Board", "Sink": "Ceramic Basin", "Doors": "Double Soft-Close Doors", "Dimensions": "650 x 460 x 480 mm", "Warranty": "2 Years" },
    reviews: []
  },

  // === KITCHEN SINKS ===
  {
    id: 34,
    name: "Kohler Stainless Steel Double Bowl Sink",
    brand: "Kohler",
    category: "Kitchen Sinks",
    price: 38000,
    discount: 10,
    rating: 4.8,
    reviewsCount: 71,
    stockStatus: "In Stock",
    inStock: true,
    badge: "Best Seller",
    images: [
      "https://images.unsplash.com/photo-1542013936693-8848e57b4373?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1629079447777-1e605162dc8d?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Handcrafted 16-gauge heavy-duty stainless steel sink. Featuring SilentShield sound-absorption technology that reduces disposal noise.",
    specs: { "Installation": "Undermount / Topmount", "Material": "SS304 Premium Stainless Steel", "Bowl Configuration": "Double Equal Bowls", "Thickness": "1.5 mm (16 Gauge)", "Dimensions": "860 x 480 x 220 mm" },
    reviews: [
      { name: "Rohit Khanna", rating: 5, comment: "Absolute beast of a sink. Fits large pots, very quiet, doesn't scratch.", date: "2026-05-30" }
    ]
  },
  {
    id: 35,
    name: "Cera Quartz Composite Black Kitchen Sink",
    brand: "Cera",
    category: "Kitchen Sinks",
    price: 24500,
    discount: 15,
    rating: 4.7,
    reviewsCount: 45,
    stockStatus: "In Stock",
    inStock: true,
    badge: "Trending",
    images: [
      "https://images.unsplash.com/photo-1584622781514-c64695cc6952?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1695002817411-203c7f19dfa3?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Stunning metallic granite quartz composite kitchen sink, offering extreme scratch resistance, high heat resistance, and easy cleaning.",
    specs: { "Material": "80% Granite Quartz + 20% Acrylic Resin", "Finish": "Metallic Black", "Drain Hole": "Rear set 90mm", "Heat Limit": "Up to 280°C", "Dimensions": "780 x 460 x 200 mm" },
    reviews: []
  },
  {
    id: 36,
    name: "Hindware Silvery Single Bowl with Drainboard",
    brand: "Hindware",
    category: "Kitchen Sinks",
    price: 11200,
    discount: 8,
    rating: 4.3,
    reviewsCount: 33,
    stockStatus: "In Stock",
    inStock: true,
    badge: "",
    images: [
      "https://images.unsplash.com/photo-1599696838219-c6d5b060d4b9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1628602813485-4e8b09442e98?auto=format&fit=crop&w=800&q=80"
    ],
    description: "High reliability stainless steel single bowl sink integrated with an elegant anti-scratch ribbed drainboard.",
    specs: { "Material": "Grade 202 Stainless Steel", "Bowl Type": "Single Bowl + Right-Side Drainer", "Finish": "Satin Brush Finish", "Dimensions": "910 x 460 x 180 mm", "Warranty": "5 Years" },
    reviews: []
  },
  {
    id: 37,
    name: "Somany Premium Quartz Grey Kitchen Sink",
    brand: "Somany",
    category: "Kitchen Sinks",
    price: 21900,
    discount: 12,
    rating: 4.6,
    reviewsCount: 22,
    stockStatus: "In Stock",
    inStock: true,
    badge: "",
    images: [
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1545693315-85b6be26a3d6?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Sleek volcanic grey quartz composite sink. Non-porous surface protects food safety, doesn't catch oil stains.",
    specs: { "Material": "Premium Grey Quartz", "Bowl Type": "Deep Single Bowl", "Installation": "Under-mount / Flush-mount", "Sound Shielding": "Yes", "Dimensions": "610 x 460 x 220 mm" },
    reviews: []
  },
  {
    id: 38,
    name: "Parryware Stainless Single Compact Sink",
    brand: "Parryware",
    category: "Kitchen Sinks",
    price: 6500,
    discount: 5,
    rating: 4.1,
    reviewsCount: 18,
    stockStatus: "In Stock",
    inStock: true,
    badge: "",
    images: [
      "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1564577160324-112d603f750f?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Budget-friendly, highly durable square single bowl sink for small kitchen configurations and office pantries.",
    specs: { "Material": "Stainless Steel", "Bowl": "Single Square", "Finish": "Glossy Satin", "Dimensions": "480 x 410 x 160 mm", "Warranty": "2 Years" },
    reviews: []
  },
  {
    id: 39,
    name: "Kohler Prolific Workstation Kitchen Sink",
    brand: "Kohler",
    category: "Kitchen Sinks",
    price: 89000,
    discount: 15,
    rating: 4.9,
    reviewsCount: 14,
    stockStatus: "Low Stock",
    inStock: true,
    badge: "Chef's Special",
    images: [
      "https://images.unsplash.com/photo-1594905126367-a249e3dacb4d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1629079447777-1e605162dc8d?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Ultimate workstation sink featuring custom tiers. Includes bamboo cutting board, colander, and utility wash rack.",
    specs: { "Material": "SS304 18-Gauge", "Style": "Multi-tier Workstation", "Included Accs": "Cutting Board, Colander, Drainer Grate", "Dimensions": "838 x 450 x 260 mm" },
    reviews: []
  },

  // === MIRRORS ===
  {
    id: 40,
    name: "Premium Backlit LED Touch Mirror",
    brand: "Somany",
    category: "Mirrors",
    price: 18500,
    discount: 10,
    rating: 4.8,
    reviewsCount: 39,
    stockStatus: "In Stock",
    inStock: true,
    badge: "Best Seller",
    images: [
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1628602813485-4e8b09442e98?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Enhance your grooming experience with this backlit LED mirror. Touch sensor controls dual-tone light temperature and defogger.",
    specs: { "Shape": "Oval Vertical", "Lighting": "Dual Color LED (3000k/6000k)", "Features": "Touch Sensor, Built-in Defogger pad", "Glass": "5mm Copper-Free silver mirror", "Dimensions": "600 x 900 mm" },
    reviews: [
      { name: "Kiran Kapoor", rating: 5, comment: "Defogger works like magic after a hot rainfall shower. Highly recommended.", date: "2026-05-11" }
    ]
  },
  {
    id: 41,
    name: "Jaquar Artize Round LED Smart Mirror",
    brand: "Jaquar",
    category: "Mirrors",
    price: 29000,
    discount: 15,
    rating: 4.9,
    reviewsCount: 20,
    stockStatus: "In Stock",
    inStock: true,
    badge: "Premium Artize",
    images: [
      "https://images.unsplash.com/photo-1567705323043-d0e489de300d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1629079447777-1e605162dc8d?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Symmetric circular mirror outlined by a sleek frosted glass diffuser, embedding brightness dimmer sensors and bluetooth speakers.",
    specs: { "Shape": "Round", "Features": "Dimmer Touch, Bluetooth Speaker, Clock", "Backlight": "RGB Warm White", "Diameter": "800 mm", "Warranty": "3 Years" },
    reviews: []
  },
  {
    id: 42,
    name: "Kohler Essential Decorative Gold Mirror",
    brand: "Kohler",
    category: "Mirrors",
    price: 24000,
    discount: 12,
    rating: 4.7,
    reviewsCount: 18,
    stockStatus: "In Stock",
    inStock: true,
    badge: "",
    images: [
      "https://images.unsplash.com/photo-1631889993959-41b4e9c6e3c5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1695002817411-203c7f19dfa3?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Elegant, decorative pill-shaped wall mirror with a hand-polished matte gold metallic frame. Adds a classic premium look.",
    specs: { "Shape": "Pill / Stadium", "Frame Material": "Anodized Aluminum (Gold Finish)", "Mounting": "Vertical / Horizontal wall studs", "Dimensions": "500 x 1000 mm" },
    reviews: []
  },
  {
    id: 43,
    name: "Cera Smart Mirror with Digital Clock",
    brand: "Cera",
    category: "Mirrors",
    price: 15500,
    discount: 8,
    rating: 4.4,
    reviewsCount: 22,
    stockStatus: "In Stock",
    inStock: true,
    badge: "",
    images: [
      "https://images.unsplash.com/photo-1646345041488-eacb16944e76?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1628602813485-4e8b09442e98?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Rectangular smart mirror equipped with touch control, anti-shatter film, ambient room temperature sensor, and a digital clock display.",
    specs: { "Shape": "Rectangle", "Display": "LED Time & Temp", "Defogger": "Automatic 30-min auto shutoff", "Warranty": "2 Years", "Dimensions": "800 x 600 mm" },
    reviews: []
  },
  {
    id: 44,
    name: "Hindware Classic Silver Beveled Mirror",
    brand: "Hindware",
    category: "Mirrors",
    price: 5900,
    discount: 5,
    rating: 4.2,
    reviewsCount: 15,
    stockStatus: "In Stock",
    inStock: true,
    badge: "Budget Friendly",
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1545693315-85b6be26a3d6?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Simple frameless wall mirror with elegant 1-inch polished beveled edges. Crystal clear Saint-Gobain glass.",
    specs: { "Shape": "Rectangular", "Border": "Beveled Rim", "Glass Brand": "Saint-Gobain", "Dimensions": "600 x 750 mm" },
    reviews: []
  },
  {
    id: 45,
    name: "Somany Round LED Cabin Mirror",
    brand: "Somany",
    category: "Mirrors",
    price: 13900,
    discount: 10,
    rating: 4.5,
    reviewsCount: 16,
    stockStatus: "Low Stock",
    inStock: true,
    badge: "",
    images: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1564577160324-112d603f750f?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Modern round bathroom mirror displaying a halo-style soft backlight. Highly energy-efficient LED modules.",
    specs: { "Shape": "Circle", "Diameter": "700 mm", "Lumen Output": "950 Lm", "IP Rating": "IP44 Splashproof", "Warranty": "2 Years" },
    reviews: []
  },

  // === TILES ===
  {
    id: 46,
    name: "Somany Carrara White Glazed Vitrified Tiles (Box of 2)",
    brand: "Somany",
    category: "Tiles",
    price: 1950, // per sq ft
    discount: 15,
    rating: 4.8,
    reviewsCount: 85,
    stockStatus: "In Stock",
    inStock: true,
    badge: "Best Seller",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Add a luxurious, high-end look to your walls and floors. Features stunning Carrara white marble veins with a high-gloss polished finish.",
    specs: { "Material": "Glazed Vitrified", "Finish": "High Gloss Polished", "Thickness": "9 mm", "Application": "Floor / Wall", "Box Coverage": "15.5 Sq.Ft (2 tiles)" },
    reviews: [
      { name: "Meera Nair", rating: 5, comment: "Absolutely gorgeous marble texture. Made our bathroom look like a 5-star hotel.", date: "2026-05-24" }
    ]
  },
  {
    id: 47,
    name: "Somany Calacatta Gold Marble Tiles (Box of 2)",
    brand: "Somany",
    category: "Tiles",
    price: 2250, // per sq ft
    discount: 10,
    rating: 4.9,
    reviewsCount: 30,
    stockStatus: "In Stock",
    inStock: true,
    badge: "Luxury Favorite",
    images: [
      "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Premium large-format vitrified tiles showcasing rich golden-brown veins overlaying clean white porcelain base.",
    specs: { "Material": "Glazed Vitrified Tile (GVT)", "Finish": "Super Glossy", "Tile Size": "800 x 1600 mm", "Thickness": "10 mm", "Box Weight": "42 kg" },
    reviews: []
  },
  {
    id: 48,
    name: "Somany Terrazzo Gray Modern Tiles (Box of 4)",
    brand: "Somany",
    category: "Tiles",
    price: 1350, // per sq ft
    discount: 12,
    rating: 4.5,
    reviewsCount: 22,
    stockStatus: "In Stock",
    inStock: true,
    badge: "Designer's Choice",
    images: [
      "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Add a playful, retro-modern look with gray terrazzo-effect vitrified tiles. High slip resistance makes them ideal for shower floors.",
    specs: { "Material": "Ceramic Vitrified", "Finish": "Matte Anti-skid", "Tile Size": "600 x 600 mm", "Slip Class": "R10 Rating", "Thickness": "9 mm" },
    reviews: []
  },
  {
    id: 49,
    name: "Somany Concrete Textured Wall Tiles (Box of 6)",
    brand: "Somany",
    category: "Tiles",
    price: 1550, // per sq ft
    discount: 8,
    rating: 4.4,
    reviewsCount: 16,
    stockStatus: "In Stock",
    inStock: true,
    badge: "Industrial Vibe",
    images: [
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Textured porcelain tile reminiscent of raw, architectural concrete. Ideal for creating stunning urban feature walls.",
    specs: { "Material": "Porcelain Tile", "Finish": "Textured Matt", "Tile Size": "300 x 600 mm", "Application": "Wall Only", "Water Absorption": "< 0.5%" },
    reviews: []
  },
  {
    id: 50,
    name: "Somany Onyx Aqua Luxury Tiles (Box of 1)",
    brand: "Somany",
    category: "Tiles",
    price: 2800, // per sq ft
    discount: 18,
    rating: 4.9,
    reviewsCount: 14,
    stockStatus: "Low Stock",
    inStock: true,
    badge: "Exotic",
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Stunning aqua-blue jade onyx pattern stone tiles with deep crystalline layers. Reflects light beautifully under spotlights.",
    specs: { "Material": "Polished Sintered Stone", "Finish": "Mirror Glossy", "Tile Size": "1200 x 2400 mm", "Thickness": "12 mm" },
    reviews: []
  }
];

let PRODUCTS = JSON.parse(localStorage.getItem('bathlux_products'));
// Force updates if client database contains outdated/duplicate images (e.g. check if washbasin ID 8 contains bathtub photo)
const hasOutdatedImages = PRODUCTS && PRODUCTS.length > 0 && PRODUCTS.some(p => p.id === 8 && p.images.some(img => img.includes("photo-1584622650111-993a426fbf0a")));
if (!PRODUCTS || PRODUCTS.length === 0 || hasOutdatedImages) {
  PRODUCTS = DEFAULT_PRODUCTS;
  localStorage.setItem('bathlux_products', JSON.stringify(PRODUCTS));
}

// Helper functions for retrieval
function getProductById(id) {
  return PRODUCTS.find(p => p.id === parseInt(id));
}

function filterProducts(filters) {
  return PRODUCTS.filter(p => {
    if (filters.category && filters.category.length > 0) {
      if (!filters.category.includes(p.category)) return false;
    }
    if (filters.brand && filters.brand.length > 0) {
      if (!filters.brand.includes(p.brand)) return false;
    }
    if (filters.rating && p.rating < parseFloat(filters.rating)) {
      return false;
    }
    const finalPrice = p.price * (1 - p.discount / 100);
    if (filters.minPrice && finalPrice < parseFloat(filters.minPrice)) return false;
    if (filters.maxPrice && finalPrice > parseFloat(filters.maxPrice)) return false;
    
    if (filters.inStock !== undefined) {
      if (filters.inStock && !p.inStock) return false;
    }
    if (filters.discountOnly && p.discount === 0) return false;
    
    if (filters.search) {
      const q = filters.search.toLowerCase();
      const matchName = p.name.toLowerCase().includes(q);
      const matchBrand = p.brand.toLowerCase().includes(q);
      const matchCat = p.category.toLowerCase().includes(q);
      if (!matchName && !matchBrand && !matchCat) return false;
    }
    
    return true;
  });
}
