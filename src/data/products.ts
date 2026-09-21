export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  originalPrice: number;
  image: string;
  gallery?: string[];
  desc: string;
  category: string;
  availability: "in-stock" | "low-stock" | "out-of-stock";
  badge?: "new" | "sale" | "bestseller" | "limited";
  specifications: Record<string, string>;
}

export const products: Product[] = [
  {
    id: "1",
    name: "SKM READY MIX PLASTER",
    slug: "skm-ready-mix-plaster",
    price: 330,
    originalPrice: 380,
    image: "/products/skm-ready-mix-plaster.jpg",
    desc: "SKM READY MIX PLASTER is manufactured at a state-of-the-art facility using Portland cement, fine graded sand, and high-quality polymer additives. Designed for superior bonding and anti-cracking performance, it is ready to use—just add water at site. Suitable for brick, block, and concrete surfaces, it ensures consistent quality and eliminates on-site mixing errors.\n\nKey Features & Benefits:\n• Anti-Crack Technology — High-grade polymers prevent surface cracks\n• Ready to Use — Just mix with water at site, no sand or cement required\n• Superior Compactness — Provides a dense, durable finish\n• Reduced Water Consumption — Saves water during construction\n• Fast Setting & Less Mixing Time — Enhances productivity on site\n• Excellent Workability — Smooth application with minimal rebound loss\n• Improved Paint Life — Provides ideal base, reducing maintenance costs",
    category: "Ready Mix Plaster",
    availability: "in-stock",
    specifications: {
      Subtitle: "Premium Anti-Crack Ready-To-Use Plaster",
      "Key Features":
        "Anti-Crack Technology; Ready to Use; Superior Compactness; Reduced Water Consumption; Fast Setting & Less Mixing Time; Excellent Workability; Improved Paint Life",
      Applications:
        "Internal & External Plastering; Brick Laying & Joint Filling (External); Interior Walls, Ceilings & Brick Joint Finishing (Internal)",
    },
  },
  {
    id: "2",
    name: "SKM SAND FREE PLASTER",
    slug: "skm-sand-free-plaster",
    price: 480,
    originalPrice: 540,
    image: "/products/skm-sand-free-plaster.jpg",
    desc: "SKM SAND FREE PLASTER is a breakthrough product in modern construction, manufactured at a state-of-the-art plant using Portland white cement, fine graded sand, aggregates, advanced polymers, and biocides. This ready-to-use plaster eliminates the need for conventional ceiling plaster and putty, delivering a smooth, durable finish with minimal labour.\n\nKey Benefits & Advantages:\n• Covers 100-150 sq.ft per 40 kg (3 mm thickness)\n• Reduces Ceiling Weight — Enhances structural life and safety\n• No Sand Required — Eliminates cement & sand usage\n• Minimizes Scaffolding & Labour Costs\n• No Water Curing Required — Saves time and water\n• Excellent Workability — Easy to apply with smooth finish\n• Water Resistant & Anti-Fungal — Strong protection and hygiene\n• Strong Base for Putty & Paint — Enhances coverage and finish\n• Only one skilled applicator required — Covers 400-500 sq.ft/day\n• Saves on scaffolding, labour & material wastage",
    category: "Sand Free Plaster",
    availability: "in-stock",
    specifications: {
      Subtitle: "Innovative Sandless Ceiling & Wall Plaster",
      "Key Features":
        "Covers 100-150 sq.ft per 40 kg (3 mm); Reduces Ceiling Weight; No Sand Required; Minimizes Scaffolding & Labour Costs; No Water Curing Required; Excellent Workability; Water Resistant & Anti-Fungal; Strong Base for Putty & Paint; 400-500 sq.ft/day per skilled applicator",
      Applications: "Ceilings; Concrete Surfaces; Plastered Walls (interior and exterior)",
    },
  },
  {
    id: "3",
    name: "SKM BLOCK FIX ADHESIVE",
    slug: "skm-block-fix-adhesive",
    price: 390,
    originalPrice: 450,
    image: "/products/skm-block-fix-adhesive.jpg",
    desc: "SKM BLOCK FIX ADHESIVE is a premium thin-bed adhesive engineered for AAC, ALC, and cellular block masonry. Formulated with high-grade Portland cement, polymers, and graded aggregates, it ensures superior bonding strength, durability, and ease of application. Suitable for interior and exterior block work, it adheres to national and international construction standards.\n\nKey Features & Advantages:\n• No Curing Required — Saves time, labour, and water\n• Flexible & Impact Resistant — Resists cracking under movement\n• Fast & Economical — Thin jointing reduces material consumption\n• Long Working Time — Smooth application and easy adjustments\n• Enhanced Strength — Higher compressive and tensile performance\n• Suitable Substrates: AAC/ALC Blocks, Cellular Concrete Blocks, Fly Ash Bricks, Concrete & Hollow Blocks & Cement Mortar Bricks",
    category: "Block Adhesive",
    availability: "in-stock",
    specifications: {
      Subtitle: "High Performance AAC Block Fix Adhesive",
      "Key Features":
        "No Curing Required; Flexible & Impact Resistant; Fast & Economical; Long Working Time; Enhanced Strength; Suitable for AAC/ALC, Cellular Concrete, Fly Ash Bricks, Concrete & Hollow Blocks, Cement Mortar Bricks",
      Applications:
        "Thin Bed Block Laying; Surface Smoothing / Rendering",
      "Application Method":
        "Thin Bed Block Laying: Ensure blocks are clean and dry; Apply 2-3 mm adhesive layer using a notched trowel; Place and align blocks to plumb; Fill vertical joints with adhesive. Surface Smoothing / Rendering: Apply bonding coat (1-2 mm); Follow with 8-10 mm finish layer if needed; Smooth using sponge or float",
    },
  },
  {
    id: "4",
    name: "SKM BOND - TILE ADHESIVE PREMIUM SB-310",
    slug: "skm-bond-premium-sb-310",
    price: 240,
    originalPrice: 280,
    image: "/products/skm-bond-premium-sb-310.jpg",
    desc: "SKM BOND PREMIUM SB-310 is a single-component, grey, polymer-modified, cement-based adhesive formulated for fixing ceramic tiles, marbles, granites, and slates on floors in interior applications. It complies with BS 5980:1980 and IS 15477:2004 Type 1 standards, ensuring excellent adhesion, workability, and bond strength.\n\nKey Features:\n• Easy mixing and smooth application\n• High bond strength and durability\n• Polymer-modified for enhanced flexibility\n• Suitable for ceramic tiles and natural stones\n• Meets International & Indian Tile Adhesive Standards",
    category: "Tile Adhesives",
    availability: "in-stock",
    specifications: {
      "Product Code": "SB-310",
      Subtitle: "Polymer Modified Ceramic Tile Adhesive",
      Standards: "BS 5980:1980 and IS 15477:2004 Type 1",
      "Key Features":
        "Easy mixing and smooth application; High bond strength and durability; Polymer-modified for enhanced flexibility; Suitable for ceramic tiles and natural stones; Meets International & Indian Tile Adhesive Standards",
      Applications: "Fixing ceramic tiles, marbles, granites, and slates on floors in interior applications",
    },
  },
  {
    id: "5",
    name: "SKM BOND - TILE ADHESIVE SILVER SB-410",
    slug: "skm-bond-silver-sb-410",
    price: 350,
    originalPrice: 400,
    image: "/products/skm-bond-silver-sb-410.jpg",
    desc: "SKM BOND SILVER SB-410 is a polymer-modified, single-component tile adhesive designed for fixing ceramic tiles, marbles, granites, and mosaics on both walls and floors. It ensures excellent adhesion, flexibility, and durability, meeting BS 5980:1980 and IS 15477:2004 Type 1 standards.\n\nKey Features:\n• Smooth and easy mixing\n• High strength adhesion for wall & floor applications\n• Polymer-enhanced flexibility\n• Suitable for ceramic and natural stone tiles\n• Complies with international and Indian standards",
    category: "Tile Adhesives",
    availability: "in-stock",
    specifications: {
      "Product Code": "SB-410",
      Subtitle: "Polymer Modified Wall & Floor Tile Adhesive",
      Standards: "BS 5980:1980 and IS 15477:2004 Type 1",
      "Key Features":
        "Smooth and easy mixing; High strength adhesion for wall & floor applications; Polymer-enhanced flexibility; Suitable for ceramic and natural stone tiles; Complies with international and Indian standards",
      Applications: "Fixing ceramic tiles, marbles, granites, and mosaics on walls and floors",
    },
  },
  {
    id: "6",
    name: "SKM BOND - TILE ADHESIVE GOLD SB-510",
    slug: "skm-bond-gold-sb-510",
    price: 480,
    originalPrice: 550,
    image: "/products/skm-bond-gold-sb-510.jpg",
    desc: "SKM BOND GOLD SB-510 is a single-component, grey, high polymer-modified, cement-based adhesive designed for fixing all types of tiles, marbles, granites, and slates on walls, floors, interiors, exteriors, and elevations. It delivers superior bond strength and water resistance, meeting BS 5980:1980 and IS 15477:2004 Type 2 standards.\n\nKey Features:\n• Suitable for interior, exterior & elevation applications\n• High polymer modification for flexibility & strength\n• Strong water resistance & durability\n• Smooth mixing and easy application\n• Ideal for heavy stones and large format tiles",
    category: "Tile Adhesives",
    availability: "in-stock",
    specifications: {
      "Product Code": "SB-510",
      Subtitle: "High Polymer Modified Tile & Stone Adhesive (Type-2)",
      Standards: "BS 5980:1980 and IS 15477:2004 Type 2",
      "Key Features":
        "Suitable for interior, exterior & elevation applications; High polymer modification for flexibility & strength; Strong water resistance & durability; Smooth mixing and easy application; Ideal for heavy stones and large format tiles",
      Applications:
        "Fixing all types of tiles, marbles, granites, and slates on walls, floors, interiors, exteriors, and elevations",
    },
  },
  {
    id: "7",
    name: "SKM BOND - TILE ADHESIVE DIAMOND SB-610",
    slug: "skm-bond-diamond-sb-610",
    price: 625,
    originalPrice: 720,
    image: "/products/skm-bond-diamond-sb-610.jpg",
    desc: "SKM BOND DIAMOND SB-610 is a single-component, white, high polymer-modified, cement-based adhesive engineered for the installation of all types of tiles, marbles, granites, and slates on walls, floors, interiors, exteriors, elevations, and swimming pool applications. It delivers exceptional bond strength, flexibility, and water resistance, meeting BS 5980:1980 and IS 15477:2004 Type 2 standards.\n\nKey Features:\n• White, high-strength premium adhesive\n• Ideal for swimming pools, exteriors, and heavy stones\n• Superior flexibility & waterproof performance\n• High polymer modification for large format tiles & granite\n• Smooth application with extended open time",
    category: "Tile Adhesives",
    availability: "in-stock",
    specifications: {
      "Product Code": "SB-610",
      Subtitle: "White High Polymer Modified Adhesive (Type 2 Premium Grade)",
      Standards: "BS 5980:1980 and IS 15477:2004 Type 2",
      "Key Features":
        "White, high-strength premium adhesive; Ideal for swimming pools, exteriors, and heavy stones; Superior flexibility & waterproof performance; High polymer modification for large format tiles & granite; Smooth application with extended open time",
      Applications:
        "Walls, floors, interiors, exteriors, elevations, and swimming pool applications; all types of tiles, marbles, granites, and slates",
    },
  },
  {
    id: "8",
    name: "SKM POXY GROUT - SBX-100",
    slug: "skm-poxy-grout-sbx-100",
    price: 1450,
    originalPrice: 1650,
    image: "/products/skm-poxy-grout-sbx-100.jpg",
    desc: "SKM POXY SBX-100 is a 100% solid, stain-free epoxy grout formulated for high-performance applications where maximum resistance to chemical attack, staining, and bacterial growth is required. Ideal for ceramic, vitrified tiles, and natural stone installations in hygienic and heavy-duty environments.\n\nKey Features & Benefits:\n• Stain-proof and colour-fast epoxy formulation\n• High chemical resistance (acid, alkali, solvents)\n• Excellent strength and durability\n• Ideal for wet areas, heavy traffic, and sterile zones\n• Prevents bacterial and fungal growth",
    category: "Epoxy Grout",
    availability: "in-stock",
    specifications: {
      "Product Code": "SBX-100",
      Subtitle: "Stain-Free, Chemical Resistant Epoxy Grout",
      "Key Features":
        "Stain-proof and colour-fast epoxy formulation; High chemical resistance (acid, alkali, solvents); Excellent strength and durability; Ideal for wet areas, heavy traffic, and sterile zones; Prevents bacterial and fungal growth",
      Applications:
        "Walls & Floors (Interior & Exterior); Wet Areas: Bathrooms, Showers, Pools; Hygienic Zones: Hospitals, Kitchens, Labs; Heavy Traffic Floors & Industrial Surfaces. Pools: Do not fill for at least 3 weeks after grouting. Showers: Do not use for at least 2 weeks after grouting",
    },
  },
  {
    id: "9",
    name: "SKM CRACK FILL - SBF-400",
    slug: "skm-crack-fill-sbf-400",
    price: 280,
    originalPrice: 320,
    image: "/products/skm-crack-fill-sbf-400.jpg",
    desc: "SKM SBF-400 Crack Fill is a specially formulated polymer-modified repair mortar designed to effectively fill cracks in plaster and concrete surfaces without the need for costly sealants. Supplied as a dry powder, it forms a smooth, ready-to-use paste when mixed with water, ideal for repairing static cracks and surface imperfections.\n\nKey Features:\n• Strong adhesion to common building substrates\n• Non-shrink formulation prevents crack reappearance\n• Suitable for horizontal, vertical & overhead applications\n• DIY-friendly — just add water and apply\n• No curing or sanding required\n• Easily paintable after 5-6 hours\n• Cost-effective surface levelling before painting\n• Resists carbonation, chlorides & freeze/thaw cycles\n• Ideal for cracks up to 5 mm width",
    category: "Crack Repair",
    availability: "in-stock",
    specifications: {
      "Product Code": "SBF-400",
      Subtitle: "Polymer Modified Crack Repair Mortar",
      "Key Features":
        "Strong adhesion to common building substrates; Non-shrink formulation; Suitable for horizontal, vertical & overhead applications; DIY-friendly; No curing or sanding required; Paintable after 5-6 hours; Cost-effective surface levelling; Resists carbonation, chlorides & freeze/thaw cycles; Ideal for cracks up to 5 mm width",
      Applications:
        "Filling superficial and structural cracks in plaster; Repairing ceiling cracks and junction cracks (wall-column, beam-soffit); Sealing cracks at parapet-wall and roof slab junctions; Surface levelling before painting to reduce paint consumption",
    },
  },
  {
    id: "10",
    name: "SKM BRUSH BIND",
    slug: "skm-brush-bind",
    price: 890,
    originalPrice: 990,
    image: "/products/skm-brush-bind.jpg",
    desc: "SKM BRUSH BIND is a high-performance, two-component acrylic polymer-modified cementitious coating designed for waterproofing and protection of reinforced concrete, masonry, and brick structures. It provides an effective barrier against carbon dioxide, chlorides, sulphates, moisture, and aggressive environmental conditions. Ideal for both new and existing structures, including coastal environments.\n\nKey Advantages & Uses:\n• Excellent barrier to CO₂, chloride & sulphate ions\n• Suitable for potable water tanks (Non-toxic)\n• Waterproof — ideal for water retaining structures\n• UV-resistant & durable in all climates\n• High crack-bridging capability (up to 1 mm)\n• Breathable — allows vapour transmission\n• Strong adhesion to concrete & masonry\n• Minimal surface preparation & low labour cost\n\nTwo-part system: Part A: SKM BRUSH BIND Powder; Part B: SKM SQS Acrylic Emulsion. Only clean water is required on-site to prepare a brushable or trowelable coating.",
    category: "Waterproofing",
    availability: "in-stock",
    specifications: {
      Subtitle: "Two-Component Elastomeric Cementitious Waterproof Coating",
      Composition: "Part A: SKM BRUSH BIND Powder; Part B: SKM SQS Acrylic Emulsion",
      "Key Features":
        "Excellent barrier to CO₂, chloride & sulphate ions; Suitable for potable water tanks (Non-toxic); Waterproof for water retaining structures; UV-resistant & durable; Crack-bridging up to 1 mm; Breathable; Strong adhesion to concrete & masonry; Minimal surface preparation & low labour cost",
      Applications:
        "Waterproofing and protection of reinforced concrete, masonry, and brick structures; potable water tanks; water retaining structures; coastal environments; new and existing structures",
    },
  },
  {
    id: "11",
    name: "SKM WALL CARE PUTTY",
    slug: "skm-wall-care-putty",
    price: 420,
    originalPrice: 480,
    image: "/products/skm-wall-care-putty.jpg",
    desc: "SKM WALL CARE PUTTY is a premium white cement-based, polymer-modified finish putty formulated to cover surface unevenness, pinholes, and minor defects on plastered walls and ceilings. It provides a smooth, durable base for painting and enhances paint performance and aesthetics.\n\nKey Features:\n• Covers surface unevenness, pinholes, and minor defects\n• Provides a smooth, durable base for painting\n• Enhances paint performance and aesthetics",
    category: "Wall Putty",
    availability: "in-stock",
    specifications: {
      Subtitle: "White Cement Based Polymer Modified Wall Finish",
      "Key Features":
        "Covers surface unevenness, pinholes, and minor defects; Smooth, durable base for painting; Enhances paint performance and aesthetics",
      Applications: "Plastered walls and ceilings",
    },
  },
  {
    id: "12",
    name: "SKM SIL - SK-500",
    slug: "skm-sil-sk-500",
    price: 980,
    originalPrice: 1100,
    image: "/products/skm-sil-sk-500.jpg",
    desc: "SKM SIL-SK-500 is a penetrative waterproofing solution specially designed to protect concrete, plaster, and masonry surfaces from seepage and dampness. It penetrates 0.5-2 mm into and nano cracks, transforming water-absorbent surfaces into water-repellent barriers. Ideal for both horizontal and vertical surfaces.\n\nKey Features & Benefits:\n• One-step treatment for seepage and dampness\n• Penetrates deep into cracks and honeycombs\n• Converts absorbent surfaces into water-resistant surfaces\n• UV and heat stable — long-lasting protection\n• Abrasion-resistant — does not peel like surface films\n• Suitable for interior and exterior structures",
    category: "Waterproofing",
    availability: "in-stock",
    specifications: {
      "Product Code": "SK-500",
      Subtitle: "Penetrative Waterproofing Treatment",
      "Key Features":
        "One-step treatment for seepage and dampness; Penetrates deep into cracks and honeycombs; Converts absorbent surfaces into water-resistant surfaces; UV and heat stable; Abrasion-resistant; Suitable for interior and exterior structures",
      Applications:
        "Slabs & Terraces; Basements & Retaining Walls; Balconies & Podiums; Water Tanks (External Surfaces); Vertical Walls & Facades",
    },
  },
  {
    id: "13",
    name: "SKM FILL - SK-210",
    slug: "skm-fill-sk-210",
    price: 320,
    originalPrice: 360,
    image: "/products/skm-fill-sk-210.jpg",
    desc: "SKM FILL SK-210 is a high-performance, polymer-modified grout designed for filling joints in tiles, marbles, and granites. Manufactured using Portland white cement, fine graded sand, advanced polymers, and biocides, it provides excellent durability, smooth finish, and resistance to leakage—especially suitable for roof cooling tiles and exterior applications.\n\nKey Features & Benefits:\n• Suitable for 1-12 mm joints\n• Ideal for roof tile joints — prevents leakage\n• High compressive & flexural strength\n• Reduced shading & efflorescence control\n• Smooth finish with strong adhesion\n• Abrasion and water-resistant\n• Quick curing with minimum shrinkage\n\nSpecial Properties:\n• Enhanced flexibility with polymer emulsion\n• Weatherproof and UV-resistant\n• Suitable for both dry & wet conditions\n• White base can be tinted if required",
    category: "Tile / Roof Grout",
    availability: "in-stock",
    specifications: {
      "Product Code": "SK-210",
      Subtitle: "White Cement Polymer Modified Tile & Roof Grout",
      "Key Features":
        "Suitable for 1-12 mm joints; Ideal for roof tile joints; High compressive & flexural strength; Reduced shading & efflorescence control; Smooth finish with strong adhesion; Abrasion and water-resistant; Quick curing with minimum shrinkage; Enhanced flexibility; Weatherproof and UV-resistant; Suitable for dry & wet conditions; White base can be tinted",
      Applications: "Filling joints in tiles, marbles, and granites; roof cooling tiles; exterior applications",
      "Mixing Ratio": "Mix 3 parts SKM FILL SK-210 powder with 1 part clean water",
    },
  },
  {
    id: "14",
    name: "SKM TILE JOINT FILLER SK-110",
    slug: "skm-tile-joint-filler-sk-110",
    price: 180,
    originalPrice: 220,
    image: "/products/skm-tile-joint-filler-sk-110.jpg",
    desc: "SKM FILL SK-110 is a high-performance, polymer-modified cementitious grout designed for filling joints in ceramic tiles, vitrified tiles, marbles, and granites. It offers smooth finish, reduced efflorescence, quick curing, and enhanced colour stability. Available in multiple colours to match tile aesthetics.\n\nKey Features & Benefits:\n• Suitable for 1-6 mm joints\n• Smooth, uniform finish with colour retention\n• High compressive strength and abrasion resistance\n• Efflorescence control & reduced shading\n• Water-resistant & flexible\n• Interior & exterior application",
    category: "Tile Joint Filler",
    availability: "in-stock",
    specifications: {
      "Product Code": "SK-110",
      Subtitle: "Polymer Modified Cement Grout (1-3 mm Joints)",
      "Key Features":
        "Suitable for 1-6 mm joints; Smooth, uniform finish with colour retention; High compressive strength and abrasion resistance; Efflorescence control & reduced shading; Water-resistant & flexible; Interior & exterior application",
      Applications: "Filling joints in ceramic tiles, vitrified tiles, marbles, and granites",
      "Mixing Ratio": "Mix 3 parts SK-110 powder with 1 part clean water",
    },
  },
  {
    id: "15",
    name: "SKM POLYMIX - RP3",
    slug: "skm-polymix-rp3",
    price: 450,
    originalPrice: 520,
    image: "/products/skm-polymix-rp3.jpg",
    desc: "SKM POLYMIX RP3 is a white, synthetic polymer emulsion specially formulated to enhance the performance of cement-based grouts such as SKM JOINT FILLER SK-110 and SKM FILL SK-210. By replacing water with RP3, it significantly improves grout flexibility, adhesion, stain resistance, and durability—eliminating the need for post-sealing.\n\nKey Features:\n• Enhances flexibility of fine & coarse grouts\n• Increases mechanical & compressive strength\n• Improves water and abrasion resistance\n• Acts as a built-in grout sealer — no extra sealing required\n• Suitable for interior & exterior, wet & dry areas",
    category: "Polymer Additive",
    availability: "in-stock",
    specifications: {
      "Product Code": "RP3",
      Subtitle: "Liquid Polymer Additive for Cement-Based Grouts",
      "Key Features":
        "Enhances flexibility of fine & coarse grouts; Increases mechanical & compressive strength; Improves water and abrasion resistance; Acts as a built-in grout sealer; Suitable for interior & exterior, wet & dry areas",
      Applications:
        "Greater adhesion to tile edges & glass mosaics; Ideal for roof cooling tiles & bathroom tiles; Increased flexural strength & movement resistance; Reduced grout water absorption & efflorescence; Suitable for vibration-prone surfaces (e.g. plasterboard, timber floors)",
    },
  },
];

export const categories = [
  "All",
  "Ready Mix Plaster",
  "Sand Free Plaster",
  "Block Adhesive",
  "Tile Adhesives",
  "Epoxy Grout",
  "Crack Repair",
  "Waterproofing",
  "Wall Putty",
  "Tile / Roof Grout",
  "Tile Joint Filler",
  "Polymer Additive",
];
