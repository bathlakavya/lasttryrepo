import type { Project, ProjectCategory, ServiceItem } from "./types";

export const STUDIO = {
  name: "EMPHASIS INTERIOR",
  owner: "Rahul Kumar Sinha",
  ownerRole: "Founder & Principal Interior Designer",
  tagline: "Spaces That Inspire. Designs That Last.",
  city: "Patna, Bihar",
  phone: process.env.NEXT_PUBLIC_STUDIO_PHONE || "[NUMBER]",
  whatsapp: process.env.NEXT_PUBLIC_STUDIO_WHATSAPP || "[NUMBER]",
  email: process.env.NEXT_PUBLIC_STUDIO_EMAIL || "[EMAIL]",
  address: process.env.NEXT_PUBLIC_STUDIO_ADDRESS || "[ADDRESS — Patna, Bihar]",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  apiUrl: (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/, ""),
};

export const PROJECT_CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Residential",
  "Commercial",
  "Modular Kitchen",
  "Bedroom",
  "Office",
];

export const BUDGET_OPTIONS = [
  "₹5L – ₹10L",
  "₹10L – ₹20L",
  "₹20L – ₹35L",
  "₹35L – ₹60L",
  "₹60L+",
  "To be discussed",
];

export const PROPERTY_TYPES = [
  "2 BHK Apartment",
  "3 BHK Apartment",
  "4 BHK / Duplex / Villa",
  "Modular Kitchen Only",
  "Bedroom / Suite",
  "Office / Commercial Space",
];

export const PATNA_LOCALITIES = [
  "Boring Road",
  "Bailey Road",
  "Kankarbagh",
  "Patliputra Colony",
  "Rajendra Nagar",
  "Fraser Road",
  "Danapur / Khagaul",
  "Saguna More",
  "Other Patna Locality",
];

export const PROCESS_STAGES = [
  {
    number: "01",
    title: "Discovery & Brief",
    subtitle: "Listening before drawing.",
    description:
      "We begin with an in-depth conversation about how you live or work, your spatial priorities, aesthetic references, timeline, and investment comfort—on site in Patna or online.",
    image: "/images/living-hero.jpg",
  },
  {
    number: "02",
    title: "Spatial Concept",
    subtitle: "Proportion, light, and flow.",
    description:
      "Floor plans, zoning studies, mood direction, and architectural elevations translate your brief into a cohesive design narrative anchored in natural light and calm geometry.",
    image: "/images/office-commercial.jpg",
  },
  {
    number: "03",
    title: "Material & Finish Curation",
    subtitle: "Tactile palettes built to age well.",
    description:
      "Together we select stone, timber veneers, textiles, hardware, and lighting temperatures—reviewing physical samples so every surface works quietly together.",
    image: "/images/kitchen-detail.jpg",
  },
  {
    number: "04",
    title: "Execution & Handover",
    subtitle: "Detail-led supervision to completion.",
    description:
      "Clear drawings, vendor coordination, and disciplined site checks guide every junction and shadow gap until handover—leaving a space ready to live in.",
    image: "/images/bedroom-suite.jpg",
  },
];

// Clearly labelled fallback placeholders shown only if the backend/database isn't connected yet.
export const PLACEHOLDER_SERVICES: ServiceItem[] = [
  {
    id: "srv-1",
    slug: "residential-interiors",
    display_number: "01",
    title: "Residential Interiors",
    short_description:
      "Thoughtfully tailored homes balancing calm proportions, natural light, and lasting materials.",
    full_description:
      "[Placeholder service copy — edit via /admin] Complete interior architecture and styling for apartments, duplexes, and independent residences across Patna.",
    deliverables: [
      "Space planning & zoning",
      "Material & finish palette",
      "Custom furniture & millwork",
      "Lighting & ceiling design",
    ],
    image_url: "/images/living-hero.jpg",
    is_active: true,
    sort_order: 1,
  },
  {
    id: "srv-2",
    slug: "modular-kitchens",
    display_number: "02",
    title: "Modular Kitchens",
    short_description:
      "Ergonomic, clutter-free kitchens engineered for Indian cooking with refined architectural finishes.",
    full_description:
      "[Placeholder service copy — edit via /admin] Precision-planned modular kitchens combining durable carcasses, soft-close hardware, and stone countertops.",
    deliverables: [
      "Work-triangle layout",
      "3D elevation & finish selection",
      "Appliance & hardware integration",
      "Lighting & ventilation plan",
    ],
    image_url: "/images/kitchen-detail.jpg",
    is_active: true,
    sort_order: 2,
  },
  {
    id: "srv-3",
    slug: "bedroom-suites",
    display_number: "03",
    title: "Bedroom Suites",
    short_description:
      "Restorative private sanctuaries with bespoke wardrobes, soft acoustics, and layered warm lighting.",
    full_description:
      "[Placeholder service copy — edit via /admin] Master and guest suites crafted around calm colour palettes, tactile textiles, and seamless storage.",
    deliverables: [
      "Wardrobe & dresser detailing",
      "Headboard & wall panelling",
      "Ambient lighting layers",
      "Soft furnishings direction",
    ],
    image_url: "/images/bedroom-suite.jpg",
    is_active: true,
    sort_order: 3,
  },
  {
    id: "srv-4",
    slug: "commercial-and-office",
    display_number: "04",
    title: "Commercial & Office",
    short_description:
      "Composed workspaces and retail environments designed to communicate brand clarity and focus.",
    full_description:
      "[Placeholder service copy — edit via /admin] Workspaces, clinics, studios, and boutiques engineered for flow, acoustic comfort, and understated authority.",
    deliverables: [
      "Workplace planning",
      "Reception & brand wall",
      "Acoustic & lighting strategy",
      "Turnkey supervision",
    ],
    image_url: "/images/office-commercial.jpg",
    is_active: true,
    sort_order: 4,
  },
];

export const PLACEHOLDER_PROJECTS: Project[] = [
  {
    id: "prj-1",
    slug: "placeholder-boring-road-residence",
    title: "[Placeholder] Quiet Timber Residence",
    category: "Residential",
    location: "Boring Road, Patna",
    area_sqft: "2,400 sq ft (Placeholder)",
    year: "2026",
    short_description:
      "A calm, sunlit living and dining volume anchored by fluted walnut, travertine stone, and warm brass accents.",
    design_concept:
      "Designed around Patna's bright afternoon western light, this residence pairs matte fluted walnut panelling with honed travertine flooring to keep the main living volume cool, glare-free, and acoustically calm.",
    materials: ["Fluted walnut veneer", "Honed travertine slab", "Brushed champagne brass", "Textured limewash plaster"],
    finishes: ["Matte open-pore PU", "Honed stone sealer", "Satin brushed metal"],
    details: { Scope: "Full Home Interior", Timeline: "16 Weeks (Indicative)", "Estimate Band": "₹20L – ₹35L (Demo)" },
    cover_image_url: "/images/living-hero.jpg",
    featured: true,
    gated: true,
  },
  {
    id: "prj-2",
    slug: "placeholder-stone-and-brass-kitchen",
    title: "[Placeholder] Monolith Stone Kitchen",
    category: "Modular Kitchen",
    location: "Kankarbagh, Patna",
    area_sqft: "280 sq ft (Placeholder)",
    year: "2026",
    short_description:
      "A sculptural modular kitchen pairing matte charcoal cabinetry with vein-cut stone and concealed storage.",
    design_concept:
      "Engineered for daily Indian cooking without visual clutter—featuring a seamless quartz waterfall island, pocket pantry doors, moisture-resistant BWR carcasses, and warm recessed task lighting.",
    materials: ["Anti-fingerprint matte charcoal", "Veined quartz monolith", "Smoked fluted glass", "Soft-close concealed hardware"],
    finishes: ["Matte acrylic", "Bevelled stone edge", "Anodised champagne profile"],
    details: { Scope: "Modular Kitchen & Utility", Timeline: "6 Weeks (Indicative)", "Estimate Band": "₹5L – ₹10L (Demo)" },
    cover_image_url: "/images/kitchen-detail.jpg",
    featured: true,
    gated: true,
  },
  {
    id: "prj-3",
    slug: "placeholder-ivory-sanctuary-suite",
    title: "[Placeholder] Warm Ivory Suite",
    category: "Bedroom",
    location: "Bailey Road, Patna",
    area_sqft: "420 sq ft (Placeholder)",
    year: "2026",
    short_description:
      "A serene primary bedroom layered with linen wall panelling, low-profile oak joinery, and quiet shadow gaps.",
    design_concept:
      "A restorative retreat shaped by indirect cove lighting, breathable warm ivory limewash walls, and a custom fluted oak headboard wall that conceals bedside wiring.",
    materials: ["Natural linen upholstery", "White oak veneer", "Bouclé lounge fabric", "Smoked mirror panelling"],
    finishes: ["Low-sheen matte timber", "Warm brushed brass", "Soft mineral lime paint"],
    details: { Scope: "Master Suite & Walk-in Wardrobe", Timeline: "8 Weeks (Indicative)", "Estimate Band": "₹5L – ₹10L (Demo)" },
    cover_image_url: "/images/bedroom-suite.jpg",
    featured: true,
    gated: true,
  },
  {
    id: "prj-4",
    slug: "placeholder-charcoal-executive-studio",
    title: "[Placeholder] Atelier Workspace",
    category: "Office",
    location: "Fraser Road, Patna",
    area_sqft: "1,850 sq ft (Placeholder)",
    year: "2026",
    short_description:
      "A composed executive office defined by dark timber slats, architectural linear lighting, and bespoke stone joinery.",
    design_concept:
      "Balancing executive privacy with client hospitality through acoustic charcoal oak slats, bronzed glass partitions, and a monolithic stone desk.",
    materials: ["Charcoal oak slats", "Dark honed granite", "Bronzed acoustic glass", "Full-grain saddle leather"],
    finishes: ["Matte lacquer", "Brushed dark bronze", "Acoustic felt backing"],
    details: { Scope: "Commercial Office Interior", Timeline: "12 Weeks (Indicative)", "Estimate Band": "₹10L – ₹20L (Demo)" },
    cover_image_url: "/images/office-commercial.jpg",
    featured: true,
    gated: true,
  },
  {
    id: "prj-5",
    slug: "placeholder-minimalist-gallery-lounge",
    title: "[Placeholder] Gallery Reception Lounge",
    category: "Commercial",
    location: "Patliputra Colony, Patna",
    area_sqft: "1,100 sq ft (Placeholder)",
    year: "2026",
    short_description:
      "A boutique reception environment combining curved plaster partitions, sculptural seating, and warm architectural light.",
    design_concept:
      "First impressions shaped through quiet materiality: sculpted ivory walls, concealed linear grazing light, and monolithic stone reception joinery.",
    materials: ["Micro-cement flooring", "Venetian plaster", "Walnut reception desk", "Brushed brass signage"],
    finishes: ["Satin mineral coat", "Matte natural timber", "Hand-waxed plaster"],
    details: { Scope: "Commercial Lobby & Lounge", Timeline: "10 Weeks (Indicative)", "Estimate Band": "₹10L – ₹20L (Demo)" },
    cover_image_url: "/images/dining-arch.jpg",
    featured: true,
    gated: true,
  },
];
