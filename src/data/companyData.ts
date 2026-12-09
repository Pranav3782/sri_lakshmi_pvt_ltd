export interface SubService {
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  category: string;
  imageUrl: string;
  iconName: string;
  features: string[];
  subServices: SubService[];
  benefits: string[];
  industriesServed: string[];
}

export interface FeaturePillar {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ManpowerCategory {
  id: string;
  slug: string;
  title: string;
  badge: string;
  shortDesc: string;
  fullDesc: string;
  simpleOverview?: string;
  whereTheyHelp?: string[];
  whyChooseThisTier?: string[];
  examples: string[];
  keyAttributes: string[];
  typicalRoles: string[];
  imageUrl: string;
  colorScheme: string;
}

export interface IndustryItem {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  workforceSolutions: string[];
  rolesSupplied: string[];
  imageUrl: string;
  statsHighlight: string;
}

export interface SpecializationArea {
  id: string;
  title: string;
  description: string;
  bulletPoints: string[];
  imageUrl: string;
  tag: string;
}

export interface StrategyPillar {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ClientBrand {
  id: string;
  name: string;
  category: string;
  badgeText?: string;
  brandColor?: string;
}

// Centralized company notification recipients for all website inquiry & consultation forms.
export const COMPANY_INQUIRY_RECIPIENTS = [
  "rishimuni413@gmail.com",
  "pathakavinash685@gmail.com",
] as const;

export const FORM_DESTINATION_EMAIL = COMPANY_INQUIRY_RECIPIENTS.join(", ");

export const COMPANY_INFO = {
  name: "SRI LAXMI ENTERPRISES SERVICE",
  shortName: "SRI LAXMI ENTERPRISES SERVICE",
  subBrand: "Riddhi & Siddhi",
  proprietor: "Rishimuni Pathak",
  tagline: "Reliable Workforce, Staffing & Facility Management Solutions",
  philosophy: "Do What You Commit",
  establishedNote: "Industry Pioneer in Contractual Staffing & Facility Management",
  experienceYears: "10+",
  phone: "7776909413",
  phoneFormatted: "+91 77769 09413",
  phones: [
    "+91 77769 09413",
    "+91 94934 29413",
    "+91 85200 97151",
    "+91 94945 28413",
  ],
  emails: {
    primary: "rishimuni413@gmail.com",
    operations: "pathakavinash685@gmail.com",
    support: "rishimuni413@gmail.com",
  },
  registeredOffice: {
    addressLine1: "Shop No. 23, Mamidipally Village",
    building: "Post: Jalpally, PS: Pahadi Shareef, Balapur Mandal",
    cityStateZip: "R.R. District, Hyderabad, Telangana – 500005",
    country: "India",
  },
  workingHours: "Monday - Saturday: 9:00 AM - 7:00 PM (24/7 Field Support)",
  aboutParagraphs: [
    "SRI LAXMI ENTERPRISES SERVICE is a leading provider of comprehensive manpower, contractual staffing, and facility management services across India. We specialize in warehousing, logistics, manufacturing production, housekeeping, loading/unloading, corporate security, and office management.",
    "With a customer-centric approach, we deliver tailored workforce solutions that enhance operational efficiency, maximize floor productivity, and ensure total statutory legal compliance. Backed by a team of experienced HR professionals, legal experts, and mobile field supervisors, we ensure top-tier service quality and reliability.",
    "We have pleasure in providing manpower services on 'CONTRACTUAL' basis—whether temporary, casual, seasonal, or need-based. From large-scale dispatch, goods handling, and cross-docking to assembly line operations, security guarding, and corporate facility housekeeping, our active field supervisors are facilitated with mobile phones and bikes to provide immediate on-site problem resolution.",
    "We assume total legal and operational responsibility for workers engaged in your premises. We strictly adhere to all timely statutory legal compliance (EPF, ESIC, Minimum Wages Act, Contract Labour Regulation Act) in a systematic manner. Guided by our philosophy of 'Do What You Commit,' we guarantee zero botheration services at a very nominal cost."
  ],
  vision: "Our vision is to be the preferred global partner for innovative manpower solutions and facility management, setting industry benchmarks through exceptional service, continuous improvement, and creating lasting value for businesses and communities worldwide.",
  mission: "Our mission is to provide reliable, high-quality manpower and support services that drive operational excellence, ensuring client success through tailored solutions, skilled professionals, and a commitment to industry-leading service standards."
};

export const WHY_CHOOSE_US_ITEMS: FeaturePillar[] = [
  {
    id: "industry-expertise",
    title: "Industry Expertise",
    description: "Our team's deep knowledge and experience across various sectors enable us to deliver targeted, compliance-backed, and effective workforce solutions.",
    iconName: "Users"
  },
  {
    id: "tailored-solutions",
    title: "Tailored Solutions",
    description: "We customize our services to meet the specific operational needs of each client, ensuring solutions are always aligned with your business goals.",
    iconName: "Target"
  },
  {
    id: "commitment-quality",
    title: "Commitment to Quality",
    description: "We adhere to the highest standards of service and quality, consistently exceeding client expectations while bearing total on-site responsibility.",
    iconName: "ShieldCheck"
  },
  {
    id: "dedicated-support",
    title: "Dedicated Support",
    description: "Our focus on personalized service ensures our mobile field supervisors are always responsive and proactive in addressing day-to-day requirements.",
    iconName: "Handshake"
  }
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: "housekeeping-services",
    slug: "housekeeping-services",
    title: "Housekeeping Services",
    category: "Facility Management",
    shortDesc: "Complete corporate, commercial, and industrial housekeeping solutions including deep cleaning, washroom hygiene, and round-the-clock facility maintenance.",
    fullDesc: "SRI LAXMI ENTERPRISES SERVICE provides professional, mechanized, and manual housekeeping services tailored for modern corporate headquarters, manufacturing plants, logistics hubs, retail complexes, and healthcare facilities. Our trained housekeeping personnel follow rigorous sanitation protocols, utilizing eco-friendly chemicals and advanced cleaning machinery to maintain impeccable cleanliness, hygienic environments, and healthy workplaces.",
    imageUrl: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=85",
    iconName: "Sparkles",
    features: [
      "Mechanized & manual cleaning methodologies",
      "Hospital-grade sanitation & disinfection standards",
      "Rigorous chemical safety & 5S hygiene protocols",
      "Dedicated on-site housekeeping supervisors"
    ],
    subServices: [
      {
        title: "Corporate and Office Housekeeping",
        description: "Scheduled daily desk cleaning, workstation sanitization, glass cleaning, trash management, and carpet vacuuming for executive offices and IT complexes."
      },
      {
        title: "Industrial Housekeeping",
        description: "Heavy-duty factory floor degreasing, shop-floor dust removal, machinery exterior wipedowns, scrap clearing, and compliance with industrial safety codes."
      },
      {
        title: "Commercial Building Cleaning",
        description: "Lobby maintenance, common corridor sanitization, staircase dusting, elevator polishing, and facade glass upkeep for multi-tenant commercial centers."
      },
      {
        title: "Deep Cleaning Services",
        description: "Intensive periodic sanitization including floor scrubbing, carpet shampooing, upholstery steam cleaning, high-level dusting, and post-renovation cleanups."
      },
      {
        title: "Washroom and Pantry Maintenance",
        description: "Continuous washroom hygiene tracking, odor control, consumable replenishments, pantry assistant staffing, and appliance sterilization."
      },
      {
        title: "General Facility Maintenance",
        description: "Basic preventive maintenance, pest control coordination, minor touch-ups, plumbing checks, and comprehensive premises upkeep."
      }
    ],
    benefits: [
      "Spotless, hygienic work environments that enhance company prestige and employee productivity",
      "Strict compliance with ISO 9001 quality and environmental hygiene guidelines",
      "Zero equipment hassles: option for complete mechanized cleaning tools & green chemicals supplied",
      "Trained, courteous, and background-verified cleaning staff with uniform and ID badges",
      "Proactive inspection checklists maintained daily by mobile field supervisors"
    ],
    industriesServed: [
      "Corporate offices & IT parks",
      "Manufacturing & industrial plants",
      "Hospitals & healthcare centers",
      "Shopping malls & retail stores",
      "Hotels, restaurants & banquet halls",
      "Educational institutions & campuses"
    ]
  },
  {
    id: "loading-unloading-services",
    slug: "loading-unloading-services",
    title: "Loading & Unloading Services",
    category: "Supply Chain & Logistics",
    shortDesc: "Vigorous, safety-certified manpower for container stuffing/destuffing, warehouse material handling, packing, and high-velocity goods shifting.",
    fullDesc: "Our Loading & Unloading Services deliver physically fit, safety-oriented, and disciplined workforce specialized in handling fast-turnaround freight, container shipments, heavy machinery, delicate merchandise, and palletized cargo. SRI LAXMI ENTERPRISES SERVICE ensures zero cargo damage, rapid truck turnaround times, and round-the-clock availability for logistics parks, freight terminals, and distribution centers.",
    imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85",
    iconName: "Truck",
    features: [
      "Container stuffing & destuffing speed records",
      "Heavy crate and machinery handling experts",
      "Trained in pallet jack & hydraulic lifter safety",
      "24/7 night shift & surge load deployment"
    ],
    subServices: [
      {
        title: "Loading and Unloading Manpower",
        description: "Dedicated crews for 20ft/40ft shipping containers, multi-axle trucks, trailers, and cargo vans with rapid turnaround SLAs."
      },
      {
        title: "Warehouse Workers",
        description: "Trained warehouse hands for binning, put-away, cross-docking, dispatch bay staging, and inventory cycle count assistance."
      },
      {
        title: "Goods Handling",
        description: "Careful manual and mechanical handling of fragile goods, electronics, FMCG cartons, chemicals, and industrial hardware."
      },
      {
        title: "Packing and Unpacking",
        description: "Industrial carton packaging, protective bubble wrapping, pallet shrink-wrapping, strapping, and custom crating for domestic & export transit."
      },
      {
        title: "Material Handling",
        description: "Skilled handling utilizing hand pallet trucks, dock levelers, sack barrows, roller conveyors, and hydraulic platform lifters."
      },
      {
        title: "Shifting and Logistics Support",
        description: "Complete inter-facility inventory shifting, machinery relocation assistance, plant changeover movement, and bulk consignment transfers."
      }
    ],
    benefits: [
      "Dramatically reduced turnaround times (TAT) for freight vehicles and export containers",
      "Zero-damage handling standards with structured loading patterns and weight balance expertise",
      "Flexible gang deployment: scale from 5 to 100+ loaders during festive volume spikes",
      "100% compliant with labor safety laws, personal protective equipment (PPE), and ESIC coverage",
      "Supervised on-site by dedicated team leads with motorized transit for urgent shift additions"
    ],
    industriesServed: [
      "Warehousing and 3PL logistics parks",
      "E-commerce fulfillment centers",
      "Manufacturing & assembly plants",
      "FMCG, food & cold chain hubs",
      "Freight terminals & inland container depots",
      "Retail distribution centers"
    ]
  },
  {
    id: "security-services",
    slug: "security-services",
    title: "Security Services",
    category: "Asset & Personnel Protection",
    shortDesc: "Vigilant, disciplined security guards, perimeter monitoring, gate pass control, and visitor management for commercial and industrial facilities.",
    fullDesc: "SRI LAXMI ENTERPRISES SERVICE provides comprehensive physical security and access management solutions engineered to protect enterprise assets, industrial premises, corporate personnel, and intellectual property. Our security guards undergo stringent background verification, fitness assessments, emergency response drills, and customer service orientation before deployment.",
    imageUrl: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1200&q=85",
    iconName: "Shield",
    features: [
      "Rigorous background & police record verification",
      "Digital visitor log & material inward/outward tracking",
      "Fire safety & emergency evacuation certified guards",
      "24/7 central operational control room oversight"
    ],
    subServices: [
      {
        title: "Security Guards",
        description: "Smartly uniformed, disciplined static and patrolling male & female security guards for round-the-clock physical protection."
      },
      {
        title: "Industrial Security",
        description: "Specialized security for factories, plants, refineries, and stockyards with focus on perimeter patrolling, theft deterrence, and asset tracking."
      },
      {
        title: "Corporate Security",
        description: "Front-desk security executives and concierge security officers delivering seamless corporate reception, badge issuance, and access control."
      },
      {
        title: "Commercial Building Security",
        description: "Dedicated security management for shopping malls, tech parks, hospitals, and educational institutions with high footfall screening."
      },
      {
        title: "Gate Management",
        description: "Strict vehicle entry/exit inspection, driver verification, vehicle undercarriage mirrors, weighbridge coordination, and dock access management."
      },
      {
        title: "Visitor Management & Premises Monitoring",
        description: "Digital badge check-ins, escorting VIP visitors, baggage screening, surveillance monitoring, and emergency response coordination."
      }
    ],
    benefits: [
      "Round-the-clock protection of personnel, premises, raw materials, finished stock, and sensitive data",
      "Detailed material inward/outward challan reconciliation eliminating inventory leakage",
      "Trained in first aid, fire drill management, CPR, and disaster response procedures",
      "Surprise night visits and perimeter inspection audits conducted by field officers",
      "Complete statutory compliance with PSARA standards, PF, ESI, and gratuity obligations"
    ],
    industriesServed: [
      "Industrial & manufacturing facilities",
      "IT/ITES corporate campuses",
      "Warehousing & logistic parks",
      "Hospitals & healthcare institutions",
      "Shopping malls & multiplexes",
      "Residential townships & gated commercial zones"
    ]
  },
  {
    id: "manpower-sourcing",
    slug: "manpower-sourcing",
    title: "Comprehensive Manpower Sourcing and Management",
    category: "Talent Acquisition & Deployment",
    shortDesc: "End-to-end talent sourcing, thorough background vetting, and contractual management across technical, skilled, and general workforce pools.",
    fullDesc: "SRI LAXMI ENTERPRISES SERVICE handles the entire workforce lifecycle from candidate sourcing, rigorous document verification, and medical checks to payroll administration and on-site attendance management, ensuring zero friction for enterprise operations.",
    imageUrl: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85",
    iconName: "Users",
    features: [
      "Rigorous background & reference verification",
      "Pan-India candidate pipeline across industrial belts",
      "Seamless digital onboarding and contract documentation",
      "Dedicated account management"
    ],
    subServices: [
      {
        title: "Candidate Sourcing & Screening",
        description: "Multi-channel sourcing across semi-urban and industrial hubs with skill verification and medical fitness assessments."
      },
      {
        title: "Statutory Payroll Administration",
        description: "Automated wage calculation, bank transfer disbursements, EPF, ESIC, Professional Tax, and payslip generation."
      },
      {
        title: "On-Site Attendance Management",
        description: "Biometric and roster tracking with daily muster roll reporting directly to client facility managers."
      },
      {
        title: "Compliance Audit Support",
        description: "Monthly compilation of compliance dossiers and legal audit readiness for state labor commissioners."
      }
    ],
    benefits: [
      "Zero recruitment headaches and minimized overhead costs for human resource teams",
      "Complete legal indemnification under Contract Labour (Regulation and Abolition) Act",
      "Vast talent repository enabling deployment within 24 to 48 hours notice",
      "Transparent commercial model with zero hidden markups"
    ],
    industriesServed: [
      "Manufacturing & heavy engineering",
      "Automotive & component makers",
      "Warehousing, 3PL & freight forwarding",
      "Corporate IT/BPO centers"
    ]
  },
  {
    id: "logistics-warehouse",
    slug: "logistics-warehouse",
    title: "Efficient Logistics & Warehouse Manpower Solutions",
    category: "Supply Chain & Fulfillment",
    shortDesc: "High-productivity warehouse personnel for inventory management, order picking, sorting, packaging, and dispatch bays.",
    fullDesc: "Specialized staffing solutions engineered for fast-paced fulfillment centers, 3PL hubs, and distribution facilities. Our workforce is trained in material handling, palletization, barcode scanning, dock staging, and safety protocols.",
    imageUrl: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=85",
    iconName: "Warehouse",
    features: [
      "Trained order pickers, packers, and sorters",
      "Heavy loading & unloading crews",
      "Inventory reconciliation & cycle count support",
      "Cross-docking and dispatch team leaders"
    ],
    subServices: [
      {
        title: "Order Picking & Fulfillment",
        description: "RF scanner-enabled pick-to-light and zone picking ensuring high order accuracy and minimal pick errors."
      },
      {
        title: "Packaging & Labelling",
        description: "Barcode tagging, secondary packaging, bundle wrapping, and dispatch address label verification."
      },
      {
        title: "Inventory Audits & Cycle Counts",
        description: "Systematic bin verification, discrepancy documentation, and shrinkage tracking."
      },
      {
        title: "Staging & Vehicle Dispatch",
        description: "Outbound truck scheduling, pallet staging, and gate exit documentation."
      }
    ],
    benefits: [
      "99.8% order fulfillment accuracy with trained picker-packers",
      "Rapid scalability during festival sales and seasonal spikes without permanent headcount burden",
      "Reduced warehouse shrinkage and damaged goods incidence",
      "Supervisor-managed shift transitions ensuring continuous dock operation"
    ],
    industriesServed: [
      "E-commerce & retail",
      "FMCG & consumer goods",
      "Pharmaceutical cold chains",
      "Automotive spare parts distribution"
    ]
  },
  {
    id: "production-staffing",
    slug: "production-staffing",
    title: "Industrial Production & Assembly Line Staffing",
    category: "Manufacturing Operations",
    shortDesc: "Trained operators and technical assistants for assembly line operations, machine tending, defect sorting, and packaging integration.",
    fullDesc: "We provide skilled machine operators, assembly line workers, and quality assistants for continuous manufacturing plants. Our personnel undergo rigorous shop-floor safety induction and 5S operational alignment to minimize downtime.",
    imageUrl: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=85",
    iconName: "Factory",
    features: [
      "Assembly line workers & machine tenders",
      "Quality assurance defect inspectors",
      "Material feeders & line balance crews",
      "5S & safety protocol adherence"
    ],
    subServices: [
      {
        title: "Assembly Line Operations",
        description: "Component assembly, mechanical fastening, wire harness insertion, and manual fitting."
      },
      {
        title: "Machine Operating Assistance",
        description: "Supporting primary CNC, stamping, moulding, and packaging machinery under supervisor direction."
      },
      {
        title: "In-line Quality Checking",
        description: "Visual inspection, gauge measurement, tolerance verification, and rejection segregation."
      },
      {
        title: "Raw Material In-feed",
        description: "Continuous line replenishment, hopper loading, and scrap removal to prevent production bottlenecks."
      }
    ],
    benefits: [
      "Consistent shift output rates with pre-trained industrial operators",
      "Significant reduction in machine idle times and changeover delays",
      "Strict personal protective equipment (PPE) compliance on shop floors",
      "Zero labor unrest or union friction due to transparent statutory compliance"
    ],
    industriesServed: [
      "Automotive & component manufacturing",
      "Electrical & electronics assembly",
      "Textiles & apparel production",
      "Plastic & packaging industries"
    ]
  },
  {
    id: "cost-effective-packages",
    slug: "cost-effective-packages",
    title: "Cost-Effective Workforce Packages",
    category: "Commercial Flexibility",
    shortDesc: "Optimized labor pricing structures, transparent contractual models, and SLA-driven workforce billing designed to minimize operational overheads.",
    fullDesc: "Structured contractual workforce agreements with transparent pass-through costs and minimal management fees. Eliminate the heavy costs of permanent bench capacity, administrative overheads, and severance liabilities.",
    imageUrl: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=85",
    iconName: "BadgePercent",
    features: [
      "Highly competitive, transparent rate cards",
      "Zero hidden overheads or surprise surcharges",
      "Scalable contracts aligned to business volume",
      "Significant reduction in HR administrative burn"
    ],
    subServices: [
      {
        title: "Volume-Based Rate Cards",
        description: "Discounted management markups for large headcount requirements exceeding 50+ workers."
      },
      {
        title: "Seasonal Surge Staffing",
        description: "Short-term temporary agreements for 15-day to 3-month peak operational periods."
      },
      {
        title: "Facility Total Package",
        description: "Combined bundling of housekeeping, security, and material handling under single SLA invoicing."
      },
      {
        title: "Vendor Consolidation",
        description: "Single-point billing replacing fragmented local labor contractors across multiple client sites."
      }
    ],
    benefits: [
      "Up to 25% savings in HR administrative, hiring, and compliance maintenance expenditure",
      "Predictable monthly workforce expenses with detailed invoice breakdowns",
      "Zero legal liability for severance, retrenchment, or idle bench capacity",
      "Flexible payment terms structured to enterprise cash flow requirements"
    ],
    industriesServed: [
      "All industrial, logistics, healthcare, and corporate sectors"
    ]
  },
  {
    id: "room-shifting-services",
    slug: "room-shifting-services",
    title: "Room Shifting & Relocation Services",
    category: "Supply Chain & Logistics",
    shortDesc: "Safe, organized packing, lifting, room shifting, and office/residential relocation support with trained handling crews.",
    fullDesc: "SRI LAXMI ENTERPRISES SERVICE provides dependable Room Shifting & Relocation manpower for offices, hostels, residential complexes, and commercial premises. Our disciplined shifting teams handle dismantling, careful packing, furniture movement, loading, transit coordination, and re-arrangement with zero damage.",
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    iconName: "Truck",
    features: [
      "Damage-free furniture & appliance shifting",
      "Systematic packing, labelling & unpacking",
      "Trained multi-floor lifting & handling crews",
      "Same-day office & room relocation turnaround"
    ],
    subServices: [
      {
        title: "Home & Room Shifting",
        description: "End-to-end room and household shifting including packing, careful loading, and placement at destination."
      },
      {
        title: "Office & Workstation Relocation",
        description: "Organized shifting of desks, IT equipment, files, and cabin furniture with minimal business downtime."
      },
      {
        title: "Packing & Furniture Handling",
        description: "Protective wrapping, dismantling, and reassembly of beds, wardrobes, and commercial fixtures."
      }
    ],
    benefits: [
      "Verified, courteous shifting crew under supervisor oversight",
      "Zero breakage handling for fragile and heavy items",
      "Flexible weekend and off-hour shifting slots"
    ],
    industriesServed: [
      "Corporate offices & IT parks",
      "Residential societies & hostels",
      "Commercial establishments & retail stores"
    ]
  },
  {
    id: "helpers-support-services",
    slug: "helpers-support-services",
    title: "Helpers & General Support Staff",
    category: "Talent Acquisition & Deployment",
    shortDesc: "Dedicated helpers, floor assistants, and skilled & unskilled labour for factories, warehouses, offices, and commercial sites.",
    fullDesc: "We supply reliable, background-verified Helpers and Skilled & Unskilled Labour tailored to day-to-day operational needs. Whether you need factory floor helpers, dispatch assistants, pantry helpers, or general maintenance hands, our teams integrate seamlessly into your workflow.",
    imageUrl: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80",
    iconName: "Users",
    features: [
      "Both skilled & unskilled labour availability",
      "Background-verified and medically fit helpers",
      "Immediate standby replacement guarantee",
      "Full EPF, ESIC & statutory compliance coverage"
    ],
    subServices: [
      {
        title: "Factory & Production Helpers",
        description: "Shop-floor assistants for material movement, line feeding, sorting, and general plant support."
      },
      {
        title: "Warehouse & Dispatch Helpers",
        description: "Support hands for stacking, labelling, bin replenishment, and order staging."
      },
      {
        title: "Office & Facility Helpers",
        description: "Trained office boys, pantry assistants, and utility support staff for daily premises upkeep."
      }
    ],
    benefits: [
      "Rapid deployment within 24–48 hours",
      "Zero absenteeism disruption with standby backup pools",
      "Transparent contractual billing with zero HR overhead"
    ],
    industriesServed: [
      "Manufacturing & industrial plants",
      "Warehousing & logistics hubs",
      "Corporate offices & commercial complexes"
    ]
  },
  {
    id: "pest-control-services",
    slug: "pest-control-services",
    title: "Pest Control Services",
    category: "Facility Management",
    shortDesc: "Safe, certified residential, commercial, and industrial pest control treatments for termites, rodents, cockroaches, and mosquitoes.",
    fullDesc: "SRI LAXMI ENTERPRISES SERVICE delivers comprehensive Pest Control Services for factories, warehouses, offices, hospitals, and residential properties. Using government-approved, low-odor formulations and trained technicians, we eliminate pests while keeping employees, inventory, and food-grade zones completely safe.",
    imageUrl: "https://images.unsplash.com/photo-1558036117-15d82a90b9b1?auto=format&fit=crop&w=1200&q=80",
    iconName: "Shield",
    features: [
      "Eco-safe & odorless commercial treatments",
      "Rodent, termite, cockroach & mosquito control",
      "Scheduled AMC & audit-ready hygiene logs",
      "Warehouse & food-grade compliance protocols"
    ],
    subServices: [
      {
        title: "General Disinfestation & Cockroach Control",
        description: "Targeted gel baiting and residual spray treatments for pantries, washrooms, and office zones."
      },
      {
        title: "Rodent & Warehouse Pest Management",
        description: "Bait stations, trapping, and perimeter proofing to protect stored inventory and packaging."
      },
      {
        title: "Anti-Termite & Fogging Services",
        description: "Pre/post-construction termite barriers and thermal fogging for campuses and open grounds."
      }
    ],
    benefits: [
      "Protects raw materials, finished goods, and workplace hygiene",
      "Trained technicians with full PPE and safety gear",
      "Scheduled quarterly/monthly AMC packages"
    ],
    industriesServed: [
      "Warehouses & cold storages",
      "Hospitals, hotels & restaurants",
      "Corporate offices & residential complexes"
    ]
  },
  {
    id: "gardening-services",
    slug: "gardening-services",
    title: "Gardening & Landscaping Services",
    category: "Facility Management",
    shortDesc: "Professional garden maintenance, lawn mowing, pruning, indoor plant care, and campus landscaping by trained malis.",
    fullDesc: "Our Gardening Services keep corporate campuses, industrial parks, hotels, hospitals, and residential societies lush, clean, and welcoming year-round. Our experienced gardeners (malis) handle lawn mowing, hedge trimming, seasonal planting, irrigation upkeep, and organic fertilization.",
    imageUrl: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=80",
    iconName: "Sparkles",
    features: [
      "Experienced gardeners & landscaping teams",
      "Lawn mowing, hedge pruning & weed control",
      "Indoor potted plant & lobby greenery upkeep",
      "Seasonal flowering & organic soil care"
    ],
    subServices: [
      {
        title: "Campus & Lawn Maintenance",
        description: "Regular mowing, edging, watering, and turf care for corporate and industrial lawns."
      },
      {
        title: "Pruning, Trimming & Tree Care",
        description: "Shaping hedges, clearing dry foliage, and maintaining clean pathways and green belts."
      },
      {
        title: "Indoor Plant & Terrace Gardening",
        description: "Care of indoor decorative planters, reception greenery, and landscaped terraces."
      }
    ],
    benefits: [
      "Enhances corporate campus aesthetics and air quality",
      "Reliable daily or scheduled visiting gardener rosters",
      "Complete tool & supervisory coordination"
    ],
    industriesServed: [
      "Corporate offices & IT parks",
      "Hotels, resorts & hospitals",
      "Educational campuses & residential townships"
    ]
  },
  {
    id: "welder-electrician-iti-services",
    slug: "welder-electrician-iti-services",
    title: "Welder, Electrician & ITI Workers",
    category: "Talent Acquisition & Deployment",
    shortDesc: "Certified Welders, Licensed Electricians, and trade-qualified ITI Workers for industrial fabrication, electrical maintenance, and plant operations.",
    fullDesc: "SRI LAXMI ENTERPRISES SERVICE supplies trade-certified Welders, Electricians, and ITI Workers for manufacturing plants, construction projects, commercial complexes, and facility maintenance teams. Every technician is vetted for trade credentials, safety compliance, and hands-on troubleshooting experience.",
    imageUrl: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1200&q=80",
    iconName: "Factory",
    features: [
      "MIG, TIG & Arc certified industrial Welders",
      "Licensed commercial & industrial Electricians",
      "ITI-certified fitters, mechanics & technicians",
      "Strict PPE, LOTO & electrical safety adherence"
    ],
    subServices: [
      {
        title: "Certified Welders & Fabricators",
        description: "Skilled arc, MIG, and TIG welders for structural fabrication, repair, and industrial assembly."
      },
      {
        title: "Licensed Industrial & Commercial Electricians",
        description: "Panel wiring, DG/UPS support, lighting maintenance, and fault troubleshooting."
      },
      {
        title: "ITI Trade Technicians & Fitters",
        description: "ITI-qualified mechanical, electrical, and utility maintenance workers for continuous plant uptime."
      }
    ],
    benefits: [
      "Verified trade certificates and practical skill screening",
      "Minimizes machinery and electrical downtime",
      "100% statutory compliance and safety coverage"
    ],
    industriesServed: [
      "Manufacturing & engineering plants",
      "Construction & infrastructure projects",
      "Commercial buildings & warehousing hubs"
    ]
  }
];

export const MANPOWER_CATEGORIES: ManpowerCategory[] = [
  {
    id: "highly-skilled",
    slug: "highly-skilled-employees",
    title: "Highly Skilled Employees",
    badge: "Specialized & Technical Leadership",
    shortDesc: "Engineers, technical specialists, senior technicians, experienced supervisors and other specialized professionals.",
    fullDesc: "Our Highly Skilled personnel represent top-tier technical and supervisory talent. Possessing accredited engineering qualifications, specialized industry certifications, and proven leadership experience, they oversee complex industrial machinery, ensure rigorous quality standards, and coordinate daily facility workflows.",
    simpleOverview: "Think of Highly Skilled staff as the captains of your workplace. They have strong technical degrees or years of hands-on experience, so they can run complex machines, check product quality, guide big teams of workers, and solve tough problems on the spot without needing constant direction. Whether you run a busy factory, a large warehouse, or a commercial plant, they take full charge of daily floor operations.",
    whereTheyHelp: [
      "Managing complete factory shifts, planning worker attendance, and keeping daily production targets on track",
      "Checking finished products at every stage to make sure there are zero defects before dispatch",
      "Handling workplace safety rules, fire drills, and government or client compliance audits",
      "Leading large warehouse teams, coordinating truck arrivals, and solving unexpected machinery breakdowns",
      "Training junior workers on safe work habits and standard operating steps (SOPs)"
    ],
    whyChooseThisTier: [
      "Saves management time because they can independently lead teams and solve technical issues",
      "Reduces machine downtime and prevents costly production mistakes or delays",
      "Ensures strict safety and quality standards are followed on every single shift",
      "Acts as a reliable bridge between your company management and the daily floor workforce"
    ],
    imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1000&q=85",
    colorScheme: "border-l-[#F36B21]",
    examples: [
      "Project & Production Engineers",
      "Technical Specialists",
      "Senior Industrial Technicians",
      "Experienced Shift Supervisors",
      "Quality Assurance & QC Leads",
      "Safety & Environmental Compliance Officers",
      "Automation & PLC System Specialists"
    ],
    keyAttributes: [
      "Engineering degrees, polytechnic diplomas or advanced certifications",
      "5 to 10+ years of proven shop-floor / facility leadership experience",
      "Comprehensive knowledge of industrial SOPs, 5S, and safety regulations",
      "Analytical troubleshooting and crisis-resolution capabilities"
    ],
    typicalRoles: [
      "Factory Shift In-Charge",
      "Chief Maintenance Engineer",
      "Warehouse Operations Supervisor",
      "Quality Assurance Specialist",
      "Health & Safety Executive"
    ]
  },
  {
    id: "skilled",
    slug: "skilled-employees",
    title: "Skilled Employees",
    badge: "Certified Crafts & Machinery Operations",
    shortDesc: "Electricians, plumbers, machine operators, equipment operators, technicians and maintenance personnel.",
    fullDesc: "Skilled personnel possess formal trade credentials (such as ITI certifications) and hands-on mechanical, electrical, or technical expertise. They operate heavy plant machinery, execute precision maintenance, troubleshoot plant breakdowns, and ensure seamless infrastructure continuity.",
    simpleOverview: "Skilled workers are trained, certified specialists who know a specific trade inside and out—like electricians, welders, plumbers, ITI workers, and forklift or CNC machine operators. They have proper trade certificates and real practical experience to do technical jobs safely, neatly, and accurately from day one without long training.",
    whereTheyHelp: [
      "Running CNC machines, welding units, and heavy warehouse equipment like forklifts and reach trucks",
      "Fixing electrical panels, wiring, lighting, AC systems, and plumbing issues quickly",
      "Doing regular machine check-ups and preventive maintenance so factory lines never stop unexpectedly",
      "Supporting construction, metal fabrication, pipefitting, and building maintenance projects",
      "Reading technical drawings and operating specialized tools with complete accuracy"
    ],
    whyChooseThisTier: [
      "Trade-tested and ITI-certified staff who can start working productively from day one",
      "Follows proper electrical and machine safety rules (PPE & lock-out procedures) to avoid accidents",
      "Keeps your building, utilities, and machinery running smoothly every day",
      "Eliminates the headache of searching for reliable, verified technical workers yourself"
    ],
    imageUrl: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1000&q=85",
    colorScheme: "border-l-[#2F8B62]",
    examples: [
      "Licensed Industrial Electricians",
      "Certified Commercial Plumbers",
      "CNC & Heavy Machine Operators",
      "Forklift & MHE Certified Drivers",
      "Plant & HVAC Technicians",
      "Fabricators & Precision Welders",
      "Preventive Maintenance Personnel"
    ],
    keyAttributes: [
      "ITI trade certifications, vocational diplomas or state licenses",
      "Proficient in interpreting technical schematics and machinery manuals",
      "Trained in high-voltage safety, pressure systems, and lock-out tag-out (LOTO)",
      "High operational precision with minimal supervision requirement"
    ],
    typicalRoles: [
      "Plant Maintenance Electrician",
      "Heavy Forklift Operator",
      "CNC Lathe / Milling Operator",
      "Industrial Pipefitter & Plumber",
      "Commercial HVAC Technician"
    ]
  },
  {
    id: "semi-skilled",
    slug: "semi-skilled-employees",
    title: "Semi-Skilled Employees",
    badge: "Trained Operations & Process Support",
    shortDesc: "Packing operators, warehouse assistants, machine assistants, housekeeping assistants and other trained support workers.",
    fullDesc: "Semi-skilled workers bridge the gap between heavy technical trades and general labor. Having undergone rigorous operational orientation and on-the-job training, they execute repetitive, high-speed tasks with accuracy—from barcode scanning and high-volume packing to machine assisting and floor leadership.",
    simpleOverview: "Semi-Skilled workers are trained hands who already know how to handle everyday factory, warehouse, and facility tasks—such as packing orders, scanning barcodes, assisting machine operators, and leading cleaning teams. They do not need a technical degree, but they have practical experience that keeps work moving fast, smoothly, and with very few mistakes.",
    whereTheyHelp: [
      "Fast and neat packing, sealing, shrink-wrapping, and labelling of goods in warehouses and e-commerce hubs",
      "Helping main machine operators with raw material feeding, sorting, and basic quality checks",
      "Using barcode and RF scanners to track stock, pick orders, and organize warehouse shelves",
      "Coordinating daily housekeeping checklists and supporting busy dispatch and receiving bays",
      "Working smoothly on fast assembly lines where speed and consistency matter"
    ],
    whyChooseThisTier: [
      "Faster work speed and fewer packing or sorting errors compared to untrained labour",
      "Cost-effective workforce for high-volume assembly lines, 3PL parks, and warehouses",
      "Easy to scale up quickly during festive seasons, sales peaks, or urgent client orders",
      "Already familiar with workplace safety rules, attendance discipline, and team coordination"
    ],
    imageUrl: "https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?auto=format&fit=crop&w=1000&q=85",
    colorScheme: "border-l-[#005CAB]",
    examples: [
      "High-Speed Packing & Sealing Operators",
      "Warehouse Inventory Assistants",
      "Machine Feeding & Tender Assistants",
      "Trained Housekeeping Assistants",
      "Dispatch Bay Coordinators",
      "Barcode & RF Scanner Operators",
      "Assembly Line Sub-unit Handlers"
    ],
    keyAttributes: [
      "Structured hands-on vocational orientation and shop-floor training",
      "High dexterity and consistency in fast-paced production lines",
      "Trained in barcode technology, packaging equipment, and basic quality checks",
      "Strict adherence to personal safety gear and attendance rosters"
    ],
    typicalRoles: [
      "E-Commerce Order Packer",
      "Assembly Line Feeder",
      "Warehouse Binning Assistant",
      "Housekeeping Team Leader",
      "Dispatch Verification Hand"
    ]
  },
  {
    id: "unskilled",
    slug: "unskilled-employees",
    title: "Unskilled Employees",
    badge: "Physical Labor, Loading & Facility Hygiene",
    shortDesc: "General helpers, loaders, unloaders, cleaners, housekeeping workers and basic labour personnel.",
    fullDesc: "Our Unskilled workforce provides the vital physical muscle and hygiene foundation for industrial complexes, construction sites, and distribution facilities. Selected for physical stamina, discipline, and reliability, every worker is fully background-checked, insured, and supervised by our mobile field officers.",
    simpleOverview: "Unskilled workers are hardworking, dependable helpers who handle essential physical and support work—like loading and unloading trucks, shifting materials, cleaning offices and factories, and helping on the shop floor. Every person is ID-verified, medically fit, and guided by our mobile field supervisors so you never have to worry about attendance, discipline, or daily management.",
    whereTheyHelp: [
      "Loading and unloading trucks, containers, and heavy cartons safely and on time",
      "Keeping offices, factories, hospitals, malls, and warehouses clean and hygienic every day",
      "Moving raw materials, scrap, and packed goods from one area to another smoothly",
      "Assisting pantry, cafeteria, gardening, room shifting, and general facility upkeep",
      "Providing extra helping hands wherever urgent physical work is needed on site"
    ],
    whyChooseThisTier: [
      "100% background-verified and police-checked staff with full EPF, ESIC, and legal compliance",
      "Quick replacement support from our standby pool if any worker is absent or on leave",
      "Managed directly by our mobile field supervisors so your management stays completely stress-free",
      "Flexible hiring for daily, monthly, seasonal, or long-term contractual needs"
    ],
    imageUrl: "https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&w=1000&q=85",
    colorScheme: "border-l-[#171717]",
    examples: [
      "Container Loading & Unloading Crews",
      "General Factory Floor Helpers",
      "Warehouse Laborers & Porters",
      "Office & Industrial Cleaners",
      "Housekeeping General Workers",
      "Pantry & Cafeteria Support Hands",
      "Basic Material Shifting Personnel"
    ],
    keyAttributes: [
      "Physically agile, vigorous, and verified for medical fitness",
      "Comprehensive police verification and government KYC documentation",
      "Trained in safe heavy-lifting postures and basic workplace etiquette",
      "Direct supervision and backup replacement by our mobile field supervisors"
    ],
    typicalRoles: [
      "Container Freight Loader",
      "Warehouse Goods Helper",
      "Facility Cleaner",
      "Packaging Helper",
      "Shop-Floor Material Porter"
    ]
  }
];

export const INDUSTRIES_SERVED: IndustryItem[] = [
  {
    id: "manufacturing-industrial",
    slug: "manufacturing-and-industrial",
    name: "Manufacturing and Industrial Facilities",
    tagline: "High-productivity workforce for factories, automotive, chemicals & plants",
    description: "SRI LAXMI ENTERPRISES SERVICE supplies specialized production operators, assembly line workers, maintenance technicians, and shop-floor helpers to manufacturing facilities across India. We ensure maximum line uptime and complete labor law compliance.",
    workforceSolutions: [
      "Multi-shift assembly line operators and sub-unit tenders",
      "Industrial housekeeping and shop-floor degreasing crews",
      "Machinery maintenance technicians, welders and electricians",
      "Factory gate security and perimeter protection guards"
    ],
    rolesSupplied: [
      "Machine Operators",
      "Assembly Hands",
      "Industrial Cleaners",
      "Maintenance Technicians",
      "Shift Supervisors",
      "Security Guards"
    ],
    imageUrl: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=85",
    statsHighlight: "Zero line stoppages with dedicated standby worker pools"
  },
  {
    id: "warehousing-logistics",
    slug: "warehousing-and-logistics",
    name: "Warehousing and Logistics",
    tagline: "End-to-end personnel for 3PL parks, fulfillment hubs & distribution depots",
    description: "From peak season container unloading to daily order picking, sorting, and dispatch, our trained logistics workforce keeps supply chains operating with speed, accuracy, and zero cargo damage.",
    workforceSolutions: [
      "High-velocity container stuffing and destuffing gangs",
      "Trained order pickers with RF scanner proficiency",
      "Palletizing, shrink-wrapping and packaging operators",
      "Logistics park gate control and weighbridge inspectors"
    ],
    rolesSupplied: [
      "Container Loaders",
      "Forklift Operators",
      "Order Pickers & Packers",
      "Dispatch Bay Coordinators",
      "Inventory Assistants",
      "Weighbridge Guards"
    ],
    imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=85",
    statsHighlight: "Rapid turnaround times with 24/7 night shift deployment"
  },
  {
    id: "hospitals-healthcare",
    slug: "hospitals-and-healthcare",
    name: "Hospitals and Healthcare",
    tagline: "Disinfection, patient assistance & sterile hospital housekeeping",
    description: "Healthcare facilities demand the highest standards of cleanliness and empathy. We deploy thoroughly vetted, medically vaccinated housekeeping staff, ward assistants, and security personnel trained in bio-medical waste protocols.",
    workforceSolutions: [
      "NABH & hospital-grade surface sanitization and OT cleaning",
      "Patient escorting, stretcher handling, and wheelchair assistance",
      "Biomedical waste segregation and safe disposal handling",
      "Round-the-clock hospital entrance and emergency gate security"
    ],
    rolesSupplied: [
      "Hospital Housekeepers",
      "Ward Boys & Ayahs",
      "Sanitation Specialists",
      "Patient Transport Helpers",
      "Triage Security Personnel"
    ],
    imageUrl: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=85",
    statsHighlight: "Strict infection-control & hospital hygiene protocols"
  },
  {
    id: "corporate-offices",
    slug: "corporate-offices",
    name: "Corporate Offices",
    tagline: "Polished front-office, pantry, executive housekeeping & security",
    description: "We help leading enterprises, MNCs, IT/ITES hubs, and financial institutions project an impeccable corporate image through polished pantry stewards, courteous reception security, and discrete office cleaners.",
    workforceSolutions: [
      "Daily executive workstation, cabin, and conference room cleaning",
      "Pantry stewards, barista service, and executive tea/coffee runners",
      "Front-desk visitor management, badge printing, and access monitoring",
      "Preventive HVAC, lighting, and electrical facility upkeep"
    ],
    rolesSupplied: [
      "Office Housekeepers",
      "Pantry Attendants",
      "Corporate Security Officers",
      "Handyman Electricians",
      "Concierge Receptionists"
    ],
    imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=85",
    statsHighlight: "Uniformed, groomed & English-conversant service staff"
  },
  {
    id: "hotels-hospitality",
    slug: "hotels-and-hospitality",
    name: "Hotels and Hospitality",
    tagline: "Guest-centric housekeeping, stewarding, banquet & facility hands",
    description: "Our hospitality workforce provides the dedicated backbone for hotels, luxury resorts, convention venues, and corporate guest houses. Every team member is trained in five-star guest etiquette and rapid room turnarounds.",
    workforceSolutions: [
      "Guest room turnover, bed-making, and deep linen sanitization",
      "Kitchen stewarding, commercial dishwashing, and cutlery polish",
      "Banquet setup, table service, plate clearance, and tear-down crews",
      "Hotel lobby security and VIP parking escorting"
    ],
    rolesSupplied: [
      "Room Stewards",
      "Kitchen Stewards",
      "Banquet Helpers",
      "Linen & Laundry Hands",
      "Hospitality Security Guards"
    ],
    imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=85",
    statsHighlight: "Guest-first hospitality grooming & etiquette certified"
  },
  {
    id: "shopping-malls-retail",
    slug: "shopping-malls-and-retail",
    name: "Shopping Malls and Retail",
    tagline: "Crowd control, public washroom hygiene, stockroom & security staffing",
    description: "High-footfall commercial retail environments require spotless public areas and watchful loss-prevention security. We supply mechanized cleaning crews, stockroom assistants, and alert security officers for shopping malls.",
    workforceSolutions: [
      "Continuous common concourse and glass balustrade cleaning",
      "High-frequency washroom hygiene inspection and odor control",
      "Retail stockroom unboxing, inventory replenishment, and hanger tagging",
      "Loss prevention, baggage screening, and emergency crowd management"
    ],
    rolesSupplied: [
      "Concourse Cleaners",
      "Washroom Attendants",
      "Retail Security Guards",
      "Stockroom Unloaders",
      "Escalator / Entry Stewards"
    ],
    imageUrl: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=900&q=80",
    statsHighlight: "Flawless visitor hygiene & vigilant retail loss prevention"
  },
  {
    id: "construction-companies",
    slug: "construction-companies",
    name: "Construction Companies",
    tagline: "Sturdy civil labor, certified equipment operators & site security",
    description: "Large infrastructure and building construction projects need disciplined civil labor and certified equipment operators. We deploy physically fit labor gangs backed by full on-site insurance and statutory ESIC compliance.",
    workforceSolutions: [
      "General civil construction labor, brick and mortar carrying",
      "Certified equipment operators for batching plants, cranes and earthmovers",
      "Site material shifting, rebar tying assistance, and debris clearing",
      "Construction yard perimeter guarding and material theft prevention"
    ],
    rolesSupplied: [
      "Civil Laborers",
      "Equipment Operators",
      "Site Helpers",
      "Scaffold Assistants",
      "Construction Site Security"
    ],
    imageUrl: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80",
    statsHighlight: "100% PPE compliant with on-site safety helmet discipline"
  },
  {
    id: "educational-institutions",
    slug: "educational-institutions",
    name: "Educational Institutions",
    tagline: "Child-safe, background-verified campus cleaners, guards & support staff",
    description: "Schools, universities, and research institutes require trustworthy, thoroughly vetted personnel. We provide child-safe campus housekeeping, hostel attendants, laboratory helpers, and campus gate security officers.",
    workforceSolutions: [
      "Classroom, laboratory, library, and sports facility sanitization",
      "Strict campus perimeter security and school bus boarding assistance",
      "Student hostel housekeeping, laundry and corridor maintenance",
      "Campus event seating, auditorium cleaning, and ground upkeep"
    ],
    rolesSupplied: [
      "Campus Housekeepers",
      "School Security Guards",
      "Hostel Attendants",
      "Lab Helpers",
      "Grounds & Facility Helpers"
    ],
    imageUrl: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80",
    statsHighlight: "Vetted with clean police records for safe campus environments"
  }
];

export const SCALE_UP_STRATEGY_ITEMS: StrategyPillar[] = [
  {
    id: "market-expansion",
    title: "Market Expansion",
    description: "Expand service coverage to new regions across India and explore international markets to support expanding enterprise networks.",
    iconName: "Globe"
  },
  {
    id: "service-diversification",
    title: "Service Diversification",
    description: "Introduce advanced facility management, tech-driven workforce solutions, and specialized industry-focused services.",
    iconName: "Layers"
  },
  {
    id: "technology-integration",
    title: "Technology Integration",
    description: "Implement AI-powered recruitment, automated workforce management systems, and data-driven service optimization.",
    iconName: "Cpu"
  },
  {
    id: "strategic-partnerships",
    title: "Strategic Partnerships",
    description: "Collaborate with industry leaders, government agencies, and global clients to strengthen market presence and boost revenue growth.",
    iconName: "Building2"
  }
];

export const SPECIALIZATION_AREAS: SpecializationArea[] = [
  {
    id: "warehousing-logistics",
    title: "Warehousing and Logistics Expertise",
    tag: "High Velocity Fulfillment",
    description: "Our specialization in warehousing and logistics includes providing manpower for inventory management, order fulfillment, packaging, loading/unloading, dispatch, and material distribution across complex supply chain networks.",
    bulletPoints: [
      "Inventory control, cycle counts & barcode scanning",
      "High-speed order picking, packing & palletizing",
      "Cross-docking, loading/unloading & staging",
      "Forklift, pallet truck & MHE certified handlers"
    ],
    imageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "production-staffing",
    title: "Production Staffing and Support",
    tag: "Industrial Manufacturing",
    description: "We offer specialized staffing solutions for production facilities, with a focus on maintaining high productivity levels and ensuring adherence to quality standards. Our personnel are trained to manage diverse production environments effectively.",
    bulletPoints: [
      "Assembly line operations & machine tending",
      "Quality assurance inspection & defect sorting",
      "Raw material feeding & packaging integration",
      "Adherence to 5S, safety protocols & ISO standards"
    ],
    imageUrl: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "facility-security",
    title: "Housekeeping & Facility Security",
    tag: "Facility Management & Protection",
    description: "We deploy disciplined security guards and trained housekeeping crews to protect enterprise facilities, maintain pristine hygiene standards, and safeguard company personnel and physical assets round-the-clock.",
    bulletPoints: [
      "Corporate & industrial mechanized housekeeping",
      "Vigilant static & patrolling security guards",
      "Visitor management & material gate tracking",
      "Emergency response & fire safety compliance"
    ],
    imageUrl: "https://images.unsplash.com/photo-1577412647305-991150c7d163?auto=format&fit=crop&w=900&q=80"
  }
];

export const CLIENT_BRANDS: ClientBrand[] = [
  { id: "kranex-micro-systems", name: "Kranex Micro Systems India Ltd", category: "Electronics & Micro Systems" },
  { id: "zen-technology-india", name: "Zen Technology India", category: "Defense & Simulation Tech" },
  { id: "delivery-com", name: "Delivery.com", category: "Logistics & Delivery" },
  { id: "reliance-industries", name: "Reliance Industries Ltd", category: "Industrial & Conglomerate" },
  { id: "avishkaram-industries", name: "Avishkaram Industries Pvt Ltd", category: "Manufacturing & Industrial" },
  { id: "skyroot-india", name: "Skyroot India Ltd", category: "Aerospace & Engineering" },
  { id: "schneider-electric-airport", name: "Schneider Electric Airport", category: "Energy & Airport Infrastructure" },
  { id: "yusen-logistics", name: "Yusen Logistics Amazon", category: "Global Supply Chain & 3PL" },
  { id: "amity-university", name: "Amity University", category: "Education & Campus Operations" },
  { id: "garuda-distributor", name: "Garuda Distributor Pvt Ltd", category: "Distribution & Logistics" }
];
