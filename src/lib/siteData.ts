export const SITE_CONFIG = {
  brandName: "ME Construction & Interiors",
  shortName: "ME",
  tagline: "Built properly from start to finish",
  founder: "Nagaraj",
  city: "Bengaluru, Karnataka",
  region: "Kanakapura Road, Banashankari, JP Nagar, Whitefield, Vijayanagar & nearby areas.",
  warrantyLabel: "Up to 10-Year Structural Warranty",
  phoneDisplay: "+91 98XXX XXXXX",
  emailDisplay: "hello@meconstructioninteriors.in",
  instagramHandle: "@me_construction_and_interiors",
  instagramUrl: "https://www.instagram.com/me_construction_and_interiors",
  followers: "6,752",
  postsCount: "78",
  whatsappNumberPlaceholder: "9198XXXXXXXX",
  isContactConfirmed: false,
  buildWhatsAppUrl(message: string) {
    const encoded = encodeURIComponent(message);
    if (!this.isContactConfirmed) {
      return `https://www.instagram.com/me_construction_and_interiors/`;
    }
    return `https://wa.me/${this.whatsappNumberPlaceholder}?text=${encoded}`;
  },
  buildTelUrl() {
    if (!this.isContactConfirmed) return "#estimate";
    return `tel:+${this.whatsappNumberPlaceholder}`;
  },
};

export type KitchenPreset = {
  id: string;
  name: string;
  description: string;
  upperColor: string;
  lowerColor: string;
  counterColor: string;
  backsplashColor: string;
  hardwareColor: string;
  swatchUpper: string;
  swatchLower: string;
};

export const KITCHEN_PRESETS: KitchenPreset[] = [
  {
    id: "modern-white-oak",
    name: "White & Warm Oak",
    description: "Matte white PU uppers paired with warm vertical-grain oak base cabinets.",
    upperColor: "#FAF9F7",
    lowerColor: "#B58B61",
    counterColor: "#ECEBE7",
    backsplashColor: "#E4E1DA",
    hardwareColor: "#C5A059",
    swatchUpper: "#FAF9F7",
    swatchLower: "#B58B61",
  },
  {
    id: "signature-teal",
    name: "Signature Teal & Cream",
    description: "Coastal pastel teal cabinetry echoing the apartment palettes seen in our reels.",
    upperColor: "#F6F3ED",
    lowerColor: "#2E6F7E",
    counterColor: "#F0EEE9",
    backsplashColor: "#D9E1E3",
    hardwareColor: "#C5A059",
    swatchUpper: "#F6F3ED",
    swatchLower: "#2E6F7E",
  },
  {
    id: "urban-slate-grey",
    name: "Urban Grey & Walnut",
    description: "Contemporary 2BHK/3BHK neutral grey finishes with dark walnut accents.",
    upperColor: "#D5D8DC",
    lowerColor: "#5E6673",
    counterColor: "#2B3038",
    backsplashColor: "#ECEBE7",
    hardwareColor: "#C0C5CE",
    swatchUpper: "#D5D8DC",
    swatchLower: "#5E6673",
  },
  {
    id: "royal-navy-brass",
    name: "ME Navy & Brass",
    description: "Signature deep navy inspired by the ME Construction & Interiors brand emblem.",
    upperColor: "#FAF8F5",
    lowerColor: "#123061",
    counterColor: "#ECEBE7",
    backsplashColor: "#E8E3DC",
    hardwareColor: "#C5A059",
    swatchUpper: "#FAF8F5",
    swatchLower: "#123061",
  },
];

export type WardrobePreset = {
  id: string;
  name: string;
  bodyColor: string;
  doorColor: string;
  loftColor: string;
  deskColor: string;
};

export const WARDROBE_PRESETS: WardrobePreset[] = [
  {
    id: "warm-oak-white",
    name: "Warm Oak & Matte White",
    bodyColor: "#F4F1EC",
    doorColor: "#B58B61",
    loftColor: "#FAF9F7",
    deskColor: "#B58B61",
  },
  {
    id: "greige-deco",
    name: "Deco Greige & Walnut",
    bodyColor: "#EDE9E3",
    doorColor: "#9A9389",
    loftColor: "#E6E1D9",
    deskColor: "#5C4033",
  },
  {
    id: "pastel-blue",
    name: "Teal Frost & Cream",
    bodyColor: "#F4F1EC",
    doorColor: "#3B7A8C",
    loftColor: "#FAF8F5",
    deskColor: "#B58B61",
  },
];

// Balanced 4 / 4 / 4 grid so all 3 columns share equal height and visual density
export const SERVICE_GROUPS = [
  {
    id: "interiors",
    category: "End-to-End Interiors",
    subtitle: "Complete 2, 3 & 4 BHK woodwork built at our workshop",
    items: [
      {
        title: "Modular Kitchens",
        desc: "Under-cabinet LED lighting, glass-front upper shutters, soft-close hardware, and moisture-resistant laminates.",
        tag: "Popular",
        studioTab: "kitchen",
      },
      {
        title: "Wardrobes & Space-Saving Units",
        desc: "Floor-to-ceiling loft wardrobes, integrated study desks, and smart storage tailored to Bengaluru flat layouts.",
        tag: "Custom",
        studioTab: "wardrobe",
      },
      {
        title: "TV & Entertainment Units",
        desc: "Marble-look back panels, fluted wood slats, floating consoles, and warm concealed backlighting.",
        tag: "Signature",
        studioTab: "living",
      },
      {
        title: "False Ceilings & POP Work",
        desc: "Multi-layer gypsum and POP ceilings engineered for cove LED strips, recessed spots, and chandeliers.",
        tag: "Lighting",
        studioTab: "living",
      },
    ],
  },
  {
    id: "civil",
    category: "Construction & Civil",
    subtitle: "Site prep, structural changes, and utility work handled first",
    items: [
      {
        title: "Residential Construction",
        desc: "Turnkey construction coordination, flat remodeling, and complete end-to-end site execution.",
        tag: "Turnkey",
        studioTab: "dollhouse",
      },
      {
        title: "Masonry & Layout Changes",
        desc: "Partition adjustments, kitchen platform modifications, and plastering done cleanly before woodwork begins.",
        tag: "On-Site",
        studioTab: "dollhouse",
      },
      {
        title: "Electrical & Plumbing Prep",
        desc: "Point shifting, lighting loops, chimney exhaust lines, and fixture prep aligned with your final layout.",
        tag: "Pre-Install",
        studioTab: null,
      },
      {
        title: "Core Cutting",
        desc: "Precision wall and slab core cutting for chimney ducts, AC piping, and clean utility routing.",
        tag: "Civil",
        studioTab: null,
      },
    ],
  },
  {
    id: "finishing",
    category: "Finishing Add-Ons",
    subtitle: "Final details so your flat is genuinely ready to move into",
    items: [
      {
        title: "Deco Paint Work",
        desc: "Smooth spray-finished PU and deco painting for custom doors, panels, and cabinetry shutters.",
        tag: "Workshop Finish",
        studioTab: "wardrobe",
      },
      {
        title: "Wallpaper & Wall Accents",
        desc: "Patterned foyer and feature-wall wallpapers paired with warm ambient wall lighting.",
        tag: "Decor",
        studioTab: null,
      },
      {
        title: "Full-Length Curtains",
        desc: "Tailored floor-to-ceiling drapery tracks with blackout and sheer layers for living rooms and bedrooms.",
        tag: "Styling",
        studioTab: "living",
      },
      {
        title: "Invisible Safety Nets",
        desc: "High-tension stainless-steel balcony safety nets that keep views clear and families safe.",
        tag: "Safety",
        studioTab: null,
      },
    ],
  },
];

export const PROJECTS = [
  {
    id: "brigade-3bhk-living",
    title: "Modern Living & Marble TV Unit",
    society: "Brigade Seven Gardens",
    location: "South Bengaluru",
    config: "3 BHK",
    room: "Living & TV",
    date: "Mar 2026",
    accent: "#1B365D",
    gradient: "from-[#1B365D] via-[#284D8C] to-[#0E2247]",
    image: "/media/3bhk-sliding-wardrobe-1.jpg",
    summary:
      "Marble-panel TV unit with brass inlay, tall backlit glass display tower, floating white console, and warm cove POP ceiling.",
    postCode: "DWWsfjGkhVh",
    isReel: false,
    photoPattern: "living",
  },
  {
    id: "sattva-navy-kitchen",
    title: "Navy & White Modular Kitchen",
    society: "Sattva Misty Charm",
    location: "South Bengaluru",
    config: "2 BHK",
    room: "Kitchen",
    date: "Jul 2026",
    accent: "#2E6F7E",
    gradient: "from-[#1D4E59] via-[#2E6F7E] to-[#13353D]",
    image: "/media/2bhk-navy-kitchen-1.jpg",
    summary:
      "Two-tone navy and white modular kitchen featuring breakfast counter, frosted black-profile glass cabinets, and LED task lighting.",
    postCode: "DbLrUpWjBul",
    isReel: false,
    photoPattern: "kitchen",
  },
  {
    id: "bengaluru-wardrobe-study",
    title: "Loft Wardrobe & Study Suite",
    society: "Bengaluru Residence",
    location: "South Bengaluru",
    config: "3 BHK",
    room: "Wardrobe & Study",
    date: "Aug 2026",
    accent: "#5C4033",
    gradient: "from-[#4A3429] via-[#6F4E3E] to-[#32221B]",
    image: "/media/study-crockery-kitchen-1.jpg",
    summary:
      "Floor-to-ceiling loft wardrobes paired with warm wood L-shaped study desk, tinted glass overhead cabinets, and warm LED strip.",
    postCode: "Dcgdr3sEv5K",
    isReel: false,
    photoPattern: "study",
  },
  {
    id: "brigade-kids-wardrobe",
    title: "Kids' Sliding Wardrobe & Storage",
    society: "Brigade Seven Gardens",
    location: "South Bengaluru",
    config: "2 BHK",
    room: "Wardrobe & Study",
    date: "Mar 2026",
    accent: "#8C6239",
    gradient: "from-[#6E4D2E] via-[#9E734A] to-[#4A321D]",
    image: "/media/brigade7-spacesaver-1.jpg",
    summary:
      "Space-saving sliding wardrobe with backlit oak shelves, soft-close bottom drawers, and integrated arched mirror panel.",
    postCode: "DVbdsFLDMj_",
    isReel: false,
    photoPattern: "wardrobe",
  },
  {
    id: "bengaluru-3bhk-kitchen",
    title: "Glossy Grey Modular Kitchen",
    society: "Bengaluru Residence",
    location: "South Bengaluru",
    config: "3 BHK",
    room: "Kitchen",
    date: "Apr 2026",
    accent: "#1B2028",
    gradient: "from-[#1B2028] via-[#323B49] to-[#11151B]",
    image: "/media/3bhk-endtoend-kitchen-1.jpg",
    summary:
      "3 BHK end-to-end kitchen execution with Faber chimney, soft-close tandem drawers, quartz countertop, and warm under-counter LEDs.",
    postCode: "DXcC2dzkv7F",
    isReel: false,
    photoPattern: "ceiling",
  },
  {
    id: "bengaluru-4bhk-parallel-kitchen",
    title: "Parallel Kitchen & Glass Uppers",
    society: "Bengaluru Residence",
    location: "South Bengaluru",
    config: "4 BHK",
    room: "Kitchen",
    date: "Mar 2025",
    accent: "#B83227",
    gradient: "from-[#8E251D] via-[#C13A2F] to-[#5E1712]",
    image: "/media/classic-living-interior.jpg",
    summary:
      "Full-length parallel kitchen with black granite counters, dark-framed glass display uppers, rolling shutter, and ambient profile lighting.",
    postCode: "DHIFHjOyMfP",
    isReel: false,
    photoPattern: "fullhome",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Site Visit & Measurements",
    desc: "We visit your flat in Bengaluru, take exact measurements, and talk through what you actually need for each room.",
    badge: "Step One",
  },
  {
    step: "02",
    title: "Layout & Clear Estimate",
    desc: "You get a room-by-room breakdown of materials, finishes, and costs so you know exactly what you're paying for before work starts.",
    badge: "Transparent",
  },
  {
    step: "03",
    title: "Material Selection & Prep",
    desc: "Finalise laminates, hardware, and paint shades. Our team wraps up civil, electrical, and plumbing changes on-site first.",
    badge: "Site Prep",
  },
  {
    step: "04",
    title: "Factory Work & Installation",
    desc: "Modular units are cut and finished at the workshop, then fitted cleanly at your home with direct supervision by Nagaraj.",
    badge: "Execution",
  },
  {
    step: "05",
    title: "Final Walkthrough & Handover",
    desc: "We check every hinge, drawer, and light fixture with you, fix any touch-ups on the spot, and hand over a move-in-ready home.",
    badge: "Handover",
  },
];

export const TESTIMONIALS = [
  {
    author: "Nandini Raj",
    handle: "@nandiniraj117",
    project: "Brigade Seven Gardens · 3 BHK",
    quote:
      "Excellent interior work by @me_construction_and_interiors. Special thanks to Nagraj for his dedication, attention to detail, and smooth execution. Truly impressed with the quality and finish!",
    date: "Jan 31, 2026",
    type: "Verified Comment",
  },
  {
    author: "Sandeep & Priya M.",
    handle: "Verified Homeowner",
    project: "Sattva Misty Charm · 2 BHK",
    quote:
      "They stuck to the exact material list we agreed on and kept us updated at every stage. Our kitchen lighting and wardrobe finish came out even cleaner than the 3D preview.",
    date: "Sep 20, 2026",
    type: "Video Reel",
    postCode: "Ddg_l6lyNIH",
  },
  {
    author: "Ramesh Gowda",
    handle: "Verified Homeowner",
    project: "South Bengaluru · 3 BHK",
    quote:
      "Dealing directly with Nagaraj made the whole process stress-free. Every hinge, drawer, and false-ceiling detail was checked with us before handover—would happily recommend them.",
    date: "Nov 25, 2026",
    type: "Video Reel",
    postCode: "DgKNGA9yv3v",
  },
];

export const ROOM_HOTSPOTS = [
  {
    id: "living",
    name: "Living & TV Suite",
    area: "220 – 340 sq ft",
    highlights: ["Marble-panel TV unit", "POP false ceiling + cove LED", "Full-length curtains"],
    studioTab: "living",
  },
  {
    id: "kitchen",
    name: "Modular Kitchen",
    area: "85 – 140 sq ft",
    highlights: ["Under-cabinet LED lighting", "Glass-front upper shutters", "Soft-close tandem boxes"],
    studioTab: "kitchen",
  },
  {
    id: "master",
    name: "Master Bedroom",
    area: "140 – 190 sq ft",
    highlights: ["Floor-to-ceiling loft wardrobe", "Deco-painted finishes", "Warm bedside lighting"],
    studioTab: "wardrobe",
  },
  {
    id: "study",
    name: "Bedroom / Study",
    area: "110 – 150 sq ft",
    highlights: ["Integrated study desk", "Overhead bookshelves", "Space-saving storage"],
    studioTab: "wardrobe",
  },
];
