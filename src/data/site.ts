/**
 * =============================================================================
 * SS AUTO INDUSTRIES — EDITABLE SITE CONFIGURATION
 * =============================================================================
 * Edit product categories, manufacturing capabilities, gallery entries, and
 * contact details here without modifying any UI component files.
 *
 * NOTE: Keep product descriptions, capabilities, and claims strictly aligned
 * with verified offerings. Replace image paths inside /public/images/ whenever
 * actual factory photography is available.
 */

export const COMPANY = {
  name: "SS Auto Industries",
  tagline: "Precision Tractor Parts Manufacturing",
  heroHeadline: "Precision Tractor Parts. Trusted Engineering.",
  heroSubheadline:
    "Industrial tractor parts manufacturing from Ludhiana, Punjab — built for dependable fitment, durability, and consistent B2B supply across India.",
  industry: "Tractor Parts Manufacturing",
  addressLine1: "Industrial Area C, Dhandari Kalan",
  addressLine2: "Ludhiana, Punjab 141003, India",
  fullAddress: "Industrial Area C, Dhandari Kalan, Ludhiana, Punjab 141003, India",
  phoneDisplay: "+91 98141 24791",
  phoneRaw: "+919814124791",
  whatsappNumber: "919814124791",
  whatsappDefaultMessage:
    "Hello SS Auto Industries, I would like to enquire about tractor parts and request a quotation.",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Industrial+Area+C,+Dhandari+Kalan,+Ludhiana,+Punjab+141003,+India",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=Industrial%20Area%20C,%20Dhandari%20Kalan,%20Ludhiana,%20Punjab%20141003,%20India&t=&z=14&ie=UTF8&iwloc=&output=embed",
  // Optional: uncomment / update once verified
  email: "",
  businessHours: "Monday – Saturday (Enquire for dispatch timings)",
} as const;

export function getWhatsAppUrl(message?: string): string {
  const text = message || COMPANY.whatsappDefaultMessage;
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Why Us", href: "#why-us" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
] as const;

export interface ProductCategory {
  id: string;
  code: string;
  category: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  /** Keep examples general and editable until verified SKU catalogue is added */
  examples: string[];
  note: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "tractor-components",
    code: "CAT-01",
    category: "Tractor Components",
    title: "Tractor Components",
    summary:
      "Core structural, linkage, and mounting components engineered for dependable performance under demanding agricultural working conditions.",
    image: "/images/tractor-modern.jpg",
    imageAlt: "Modern agricultural tractor representing tractor components",
    examples: [
      "Structural & chassis components",
      "Linkage & mounting hardware",
      "Pins, bushes & sleeves (editable)",
      "Custom drawing-based parts",
    ],
    note: "Specifications & fitment confirmed on enquiry.",
  },
  {
    id: "engine-parts",
    code: "CAT-02",
    category: "Engine Parts",
    title: "Engine Parts",
    summary:
      "Precision-machined engine assembly components manufactured with careful attention to dimensional accuracy, surface finish, and reliability.",
    image: "/images/engine-detail.jpg",
    imageAlt: "Precision machined metal engine components",
    examples: [
      "Machined engine hardware",
      "Turned shafts & sleeves",
      "Brackets & housing components",
      "Batch-to-specification parts",
    ],
    note: "Enquire with part sample or technical drawing.",
  },
  {
    id: "transmission-parts",
    code: "CAT-03",
    category: "Transmission Parts",
    title: "Transmission Parts",
    summary:
      "Heavy-duty drivetrain and transmission components built for smooth power transfer, wear resistance, and consistent field service life.",
    image: "/images/gears-assorted.jpg",
    imageAlt: "Assorted machined steel transmission gears and mechanical components",
    examples: [
      "Gears & gear blanks (editable)",
      "Shafts & coupling parts",
      "Drivetrain spacers & flanges",
      "Matched assembly hardware",
    ],
    note: "Material grades and quantities tailored per order.",
  },
  {
    id: "agri-machinery",
    code: "CAT-04",
    category: "Agricultural Machinery",
    title: "Agricultural Machinery Components",
    summary:
      "Durable replacement and production components supporting allied farm equipment, implements, and regional agricultural machinery workshops.",
    image: "/images/gears-dark.jpg",
    imageAlt: "Dark industrial close-up of interlocking steel machinery gears",
    examples: [
      "Implement spare components",
      "Fabricated & machined brackets",
      "Heavy-duty fastening hardware",
      "Allied farm equipment parts",
    ],
    note: "Available for bulk dealer and distributor enquiries.",
  },
];

export interface CapabilityItem {
  id: string;
  step: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export const MANUFACTURING_CAPABILITIES: CapabilityItem[] = [
  {
    id: "precision-machining",
    step: "01",
    title: "Precision Machining & Turning",
    description:
      "Controlled machining workflows focused on repeatable dimensional accuracy, clean threads, and reliable mating finishes across tractor and machinery parts.",
    highlights: [
      "Turning & facing operations",
      "Milling & slotting workflows",
      "Consistent batch repeatability",
    ],
    image: "/images/milling-cnc.jpg",
    imageAlt: "CNC milling spindle machining a steel component with coolant",
  },
  {
    id: "fabrication-finishing",
    step: "02",
    title: "Metalwork, Fabrication & Finishing",
    description:
      "Structured fabrication, cutting, and surface preparation practices designed to deliver rugged industrial components ready for assembly and field use.",
    highlights: [
      "Industrial cutting & shaping",
      "Welding & structural fabrication",
      "Deburring & protective finishing",
    ],
    image: "/images/welding-factory.jpg",
    imageAlt: "Industrial steel cutting and fabrication with sparks",
  },
  {
    id: "quality-inspection",
    step: "03",
    title: "Quality Control & Inspection",
    description:
      "Stage-wise visual and dimensional checks throughout production to help verify fitment, surface consistency, and alignment with buyer requirements.",
    highlights: [
      "Raw material & batch verification",
      "In-process dimensional checks",
      "Pre-dispatch visual inspection",
    ],
    image: "/images/lathe-work.jpg",
    imageAlt: "Heavy industrial lathe setup in a precision workshop",
  },
  {
    id: "bulk-supply",
    step: "04",
    title: "Production Planning & Packaging",
    description:
      "Order-based manufacturing coordination for OEM requirements, spare parts distributors, and dealers with organised handling and dispatch readiness.",
    highlights: [
      "Small-batch & bulk order support",
      "Sample & drawing review process",
      "Protected industrial packaging",
    ],
    image: "/images/warehouse-blue.jpg",
    imageAlt: "Organised industrial shelving and dispatch storage racks",
  },
];

export interface WhyUsItem {
  id: string;
  title: string;
  description: string;
  icon: "crosshair" | "shield" | "layers" | "headset" | "briefcase";
}

export const WHY_CHOOSE_US: WhyUsItem[] = [
  {
    id: "precision",
    title: "Precision Engineering",
    description:
      "Focused machining discipline that prioritises accurate geometry, reliable fitment, and dependable mechanical alignment in every batch.",
    icon: "crosshair",
  },
  {
    id: "durability",
    title: "Durable Components",
    description:
      "Built for tough agricultural environments, continuous load cycles, and long-term operational reliability on the field.",
    icon: "shield",
  },
  {
    id: "quality-focus",
    title: "Quality-Focused Manufacturing",
    description:
      "Attention to material suitability, surface finish, and stage-wise inspection before components are cleared for dispatch.",
    icon: "layers",
  },
  {
    id: "support",
    title: "Responsive Customer Support",
    description:
      "Direct communication for product enquiries, drawing discussions, order updates, and repeat sourcing without unnecessary friction.",
    icon: "headset",
  },
  {
    id: "service",
    title: "Professional B2B Service",
    description:
      "Straightforward quotations, transparent timelines, and dependable coordination built for dealers, distributors, and industrial buyers.",
    icon: "briefcase",
  },
];

export interface IndustryItem {
  id: string;
  code: string;
  title: string;
  description: string;
  icon: "factory" | "wheat" | "truck" | "store";
}

export const INDUSTRIES_WE_SERVE: IndustryItem[] = [
  {
    id: "tractor-oems",
    code: "01",
    title: "Tractor Manufacturers",
    description:
      "Precision components manufactured to support production lines, sub-assemblies, and repeat industrial supply requirements.",
    icon: "factory",
  },
  {
    id: "agri-businesses",
    code: "02",
    title: "Agricultural Machinery Businesses",
    description:
      "Sturdy mechanical parts tailored for farm implements, allied machinery builders, and equipment fabrication units.",
    icon: "wheat",
  },
  {
    id: "distributors",
    code: "03",
    title: "Spare Parts Distributors",
    description:
      "Consistent bulk manufacturing and organised dispatch supporting regional and pan-India spare parts distribution networks.",
    icon: "truck",
  },
  {
    id: "dealers",
    code: "04",
    title: "Dealers & Trade Buyers",
    description:
      "Reliable sourcing partner for tractor spare parts dealers seeking quality workmanship, fair quotations, and responsive service.",
    icon: "store",
  },
];

export type GalleryFilter = "All" | "Components" | "Machining" | "Facility";

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryFilter, "All">;
  caption: string;
  image: string;
  span?: "wide" | "tall" | "normal";
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-cnc-spindle",
    title: "Precision CNC Gear Machining",
    category: "Machining",
    caption: "Automated spindle operations delivering repeatable component geometry.",
    image: "/images/cnc-hero.jpg",
    span: "wide",
  },
  {
    id: "gal-gears",
    title: "Assorted Transmission Gears",
    category: "Components",
    caption: "Representative mechanical gears, sprockets, and machined steel assemblies.",
    image: "/images/gears-assorted.jpg",
    span: "normal",
  },
  {
    id: "gal-milling",
    title: "Vertical Milling Process",
    category: "Machining",
    caption: "Coolant-assisted milling focused on finish quality and dimensional control.",
    image: "/images/milling-cnc.jpg",
    span: "normal",
  },
  {
    id: "gal-fabrication",
    title: "Industrial Steel Fabrication",
    category: "Machining",
    caption: "Heavy-duty cutting and fabrication for agricultural machinery structures.",
    image: "/images/welding-factory.jpg",
    span: "normal",
  },
  {
    id: "gal-steel-rack",
    title: "Raw Material & Stock Organisation",
    category: "Facility",
    caption: "Systematic storage of industrial bars and steel stock for production readiness.",
    image: "/images/steel-rods-rack.jpg",
    span: "wide",
  },
  {
    id: "gal-welding-arc",
    title: "Arc Welding Workmanship",
    category: "Facility",
    caption: "Skilled metal joining in controlled industrial workshop conditions.",
    image: "/images/sparks-forging.jpg",
    span: "normal",
  },
  {
    id: "gal-chuck",
    title: "Three-Jaw Lathe Chuck Setup",
    category: "Machining",
    caption: "Precision clamping for turned shafts, bushings, and machined components.",
    image: "/images/machinist-tools.jpg",
    span: "normal",
  },
  {
    id: "gal-factory-steel",
    title: "Heavy Metal Processing Floor",
    category: "Facility",
    caption: "Industrial steel processing and foundry environment supporting durable parts.",
    image: "/images/factory-steel.jpg",
    span: "normal",
  },
  {
    id: "gal-tractor-sunset",
    title: "Built for Agricultural Performance",
    category: "Components",
    caption: "Supporting reliable tractor performance across real-world field conditions.",
    image: "/images/tractor-sunset.jpg",
    span: "normal",
  },
];

export const ENQUIRY_PRODUCT_OPTIONS = [
  "Tractor Components",
  "Engine Parts",
  "Transmission Parts",
  "Agricultural Machinery Components",
  "Custom Drawing-Based Manufacturing",
  "Bulk Dealer / Distributor Requirement",
] as const;
