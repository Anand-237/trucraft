export interface ServiceItem {
  id: string;
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  accentColor: string;
  highlights: string[];
  deliverables: {
    phase: string;
    detail: string;
  }[];
  environments: string[];
}

export type ProjectCategory =
  | 'Corporate'
  | 'Laboratory'
  | 'Residential'
  | 'Turnkey Projects';

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  isSample: boolean;
  sampleNotice: string;
  locationPlaceholder: string;
  scopePlaceholder: string;
  image: string;
  imageAlt: string;
  summary: string;
  designNarrative: string;
  executionHighlights: string[];
  specifications: {
    label: string;
    value: string;
  }[];
}

export interface ProcessStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconKey:
    | 'responsibility'
    | 'design'
    | 'workmanship'
    | 'transparency'
    | 'cost'
    | 'delivery';
}

export interface TestimonialPlaceholder {
  id: string;
  quote: string;
  author: string;
  role: string;
  sector: string;
  notice: string;
}

export const BRAND = {
  name: 'TRUCRAFT INTERIOR',
  legalName: 'TRUCRAFT INTERIOR PRIVATE LIMITED',
  tagline: 'Spaces Crafted for a Better Tomorrow.',
  heroDescription:
    'Transforming ideas into exceptional spaces through innovative design, precision execution and complete interior solutions.',
  logoPath: '/assets/trucraft-logo.png',
  heroImage: '/assets/trucraft-hero-cafeteria.jpg',
  aboutImage: '/assets/trucraft-corporate-workspace.jpg',
  loungeImage: '/assets/trucraft-lounge-interior.jpg',
  contactPlaceholders: {
    address: '[Client Office Address Placeholder — City, State, PIN]',
    phone: '[+91 00000 00000 — Replace with Client Number]',
    whatsappNumber: '', // Empty until supplied; UI opens interactive WhatsApp prep modal or placeholder notice
    whatsappDisplay: '[WhatsApp Business Number — Placeholder]',
    email: '[info@trucraft-placeholder.example — Replace with Official Email]',
    hours: '[Monday – Saturday | Hours Placeholder]',
    socials: [
      { name: 'LinkedIn', handle: '[Client LinkedIn URL Placeholder]', url: '#contact-social-placeholder' },
      { name: 'Instagram', handle: '[Client Instagram URL Placeholder]', url: '#contact-social-placeholder' },
      { name: 'YouTube', handle: '[Client YouTube URL Placeholder]', url: '#contact-social-placeholder' },
    ],
  },
};

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Our Process', to: '/process' },
  { label: 'Contact', to: '/contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'turnkey',
    slug: 'turnkey-interior-solutions',
    index: '01',
    title: 'Turnkey Interior Solutions',
    shortTitle: 'Turnkey Interiors',
    subtitle: 'Single-Point Responsibility from Concept to Keys',
    summary:
      'Complete end-to-end delivery uniting architectural design, technical planning, material procurement, site execution, and final commissioning.',
    description:
      'TRUCRAFT INTERIOR manages every discipline under one accountable roof. By integrating spatial design, MEP coordination, civil works, custom joinery, procurement, and quality sign-off into a unified schedule, we eliminate multi-vendor friction and deliver cohesive environments ready for immediate occupancy.',
    image: BRAND.heroImage,
    imageAlt: 'Bright contemporary collaborative dining and break-out interior with modular ceiling and crisp furnishings',
    accentColor: '#8CCCEB',
    highlights: [
      'Unified design-and-build contract with single-point accountability',
      'Integrated MEP, HVAC, electrical, data, and fire-safety coordination',
      'Transparent BOQ budgeting, procurement tracking, and milestone sign-offs',
      'Comprehensive commissioning, snag resolution, and handover documentation',
    ],
    deliverables: [
      { phase: 'Spatial & Technical Blueprint', detail: 'Layout optimization, 3D visualization, and coordinated engineering drawings.' },
      { phase: 'Procurement & Joinery', detail: 'Vetted material sourcing, factory-finished cabinetry, and acoustic systems.' },
      { phase: 'Site Execution & QA', detail: 'Dedicated site supervision with staged inspections and safety compliance.' },
      { phase: 'Handover & Commissioning', detail: 'As-built documentation, systems testing, and ready-to-occupy delivery.' },
    ],
    environments: ['Commercial Campuses', 'Multi-Floor Offices', 'Institutional Facilities', 'Private Residences'],
  },
  {
    id: 'corporate-it',
    slug: 'corporate-and-it-interiors',
    index: '02',
    title: 'Corporate & IT Interiors',
    shortTitle: 'Corporate & IT',
    subtitle: 'High-Performance Workplaces & Collaborative Hubs',
    summary:
      'Ergonomic workstations, acoustically balanced meeting rooms, executive suites, break-out cafés, and resilient IT infrastructure integration.',
    description:
      'Modern corporate and technology teams require spaces that support deep focus, spontaneous collaboration, and continuous connectivity. We engineer bright, biophilic, and adaptable workplaces featuring precision lighting, clean cable management, exposed or modular ceilings, and inviting social zones.',
    image: BRAND.aboutImage,
    imageAlt: 'Open-plan corporate and IT workstation floorplate with linear lighting, exposed ducting, and biophilic planters',
    accentColor: '#8CCCEB',
    highlights: [
      'High-density ergonomic workstation bays with structured cabling',
      'Acoustic boardrooms, huddle pods, and executive briefing lounges',
      'Integrated cafeteria, pantry, and employee break-out environments',
      'Energy-efficient linear lighting, HVAC balancing, and biophilic elements',
    ],
    deliverables: [
      { phase: 'Workplace Strategy', detail: 'Headcount zoning, circulation analysis, and collaborative ratio planning.' },
      { phase: 'IT & Acoustic Engineering', detail: 'Server room coordination, power redundancy routing, and sound attenuation.' },
      { phase: 'Modular & Custom Fit-Out', detail: 'Glass partitions, acoustic ceiling grids, flooring, and custom millwork.' },
      { phase: 'Facility Readiness', detail: 'Full workstation testing, lighting calibration, and operational walkthrough.' },
    ],
    environments: ['IT & Software Campuses', 'Corporate Headquarters', 'R&D Hubs', 'Co-Working Floors'],
  },
  {
    id: 'laboratory',
    slug: 'laboratory-setup-and-specialized-interiors',
    index: '03',
    title: 'Laboratory Setup & Specialized Interiors',
    shortTitle: 'Laboratory & Specialized',
    subtitle: 'Precision Environments Built for Technical Rigor',
    summary:
      'Purpose-engineered laboratory and technical spaces integrating chemical-resistant surfaces, controlled utilities, ventilation, and safety workflows.',
    description:
      'Specialized laboratory environments demand exact tolerances, cleanability, and reliable utility distribution. TRUCRAFT INTERIOR approaches laboratory fit-outs with methodical engineering discipline—coordinating lab furniture layouts, specialized flooring, air-handling interfaces, and emergency safety zones.',
    image: BRAND.loungeImage,
    imageAlt: 'Precision architectural interior surfaces and coordinated ceiling utilities in a bright modern facility',
    accentColor: '#A60000',
    highlights: [
      'Task-specific zoning for wet labs, dry instrumentation, and clean areas',
      'Coordinated service spines for power, data, compressed air, and exhaust',
      'Chemical-resistant, low-particulate, and easy-to-sanitize surface specs',
      'Strict adherence to safety clearances, egress, and workflow ergonomics',
    ],
    deliverables: [
      { phase: 'Technical Requirements Mapping', detail: 'Equipment load schedules, utility matrices, and containment zoning.' },
      { phase: 'MEP & Utility Coordination', detail: 'Dedicated service routing, filtration interfaces, and lighting lux planning.' },
      { phase: 'Specialized Installation', detail: 'Precision benching, seamless vinyl/epoxy flooring, and sealed partitions.' },
      { phase: 'Verification & Handover', detail: 'Utility integrity checks, safety signage, and maintenance manuals.' },
    ],
    environments: ['Testing & Quality Labs', 'Clean Technical Rooms', 'Diagnostic Centers', 'R&D Instrumentation Suites'],
  },
  {
    id: 'residential',
    slug: 'residential-interiors',
    index: '04',
    title: 'Residential Interiors',
    shortTitle: 'Residential Interiors',
    subtitle: 'Refined Living Spaces Tailored to Everyday Life',
    summary:
      'Thoughtfully crafted residences combining natural daylight, bespoke joinery, tactile materials, and intelligent spatial storage.',
    description:
      'A home should balance timeless visual calm with effortless daily functionality. Our residential practice designs and executes bespoke living rooms, modular kitchens, serene bedrooms, and home offices—crafted with meticulous attention to joinery tolerances, lighting warmth, and material longevity.',
    image: BRAND.loungeImage,
    imageAlt: 'Warm timber architectural cladding, crisp white counter, and contemporary lounge seating',
    accentColor: '#F5CE22',
    highlights: [
      'Bespoke modular kitchens, wardrobes, and architectural wall paneling',
      'Layered ambient, task, and accent lighting scenes',
      'Material curation balancing aesthetics, durability, and maintenance ease',
      'Clean execution schedules respectful of residential communities',
    ],
    deliverables: [
      { phase: 'Lifestyle & Spatial Study', detail: 'Family workflow mapping, storage planning, and daylight optimization.' },
      { phase: 'Material & Finish Board', detail: 'Curated veneers, stones, fabrics, hardware, and lighting fixtures.' },
      { phase: 'Precision Craftsmanship', detail: 'Factory-precision woodwork, stone cladding, and paint finishing.' },
      { phase: 'White-Glove Handover', detail: 'Deep cleaning, hardware alignment, and move-in ready presentation.' },
    ],
    environments: ['Apartments & Penthouses', 'Independent Villas', 'Executive Residences', 'Private Home Studios'],
  },
  {
    id: 'quality-delivery',
    slug: 'quality-commitment-and-on-time-delivery',
    index: '05',
    title: 'Quality, Commitment & On-Time Delivery',
    shortTitle: 'Quality & Delivery',
    subtitle: 'Disciplined Project Governance & Execution Assurance',
    summary:
      'Structured quality assurance, transparent cost control, milestone tracking, and reliable project handover across every engagement.',
    description:
      'Great design only succeeds when executed with discipline. Quality, Commitment & On-Time Delivery is both a core pillar and a dedicated service promise at TRUCRAFT INTERIOR—anchored by proactive procurement scheduling, multi-stage site audits, and clear client reporting.',
    image: BRAND.heroImage,
    imageAlt: 'Crisp, clean-finished architectural interior reflecting precision workmanship and aligned grid geometry',
    accentColor: '#8CCCEB',
    highlights: [
      'Milestone-driven project schedules with proactive critical-path tracking',
      'Multi-point material and workmanship checklists before closure',
      'Transparent cost governance with documented change-management protocols',
      'Dedicated post-handover support and structured snag closure',
    ],
    deliverables: [
      { phase: 'Baseline Schedule & BOQ', detail: 'Clear timeline milestones, procurement lead-time locks, and cost transparency.' },
      { phase: 'Weekly Progress Governance', detail: 'Visual site updates, quality audit logs, and risk mitigation.' },
      { phase: 'Pre-Handover Snag Audit', detail: 'Line-by-line inspection of finishes, MEP points, and hardware.' },
      { phase: 'Committed Handover', detail: 'On-schedule key transfer with complete documentation.' },
    ],
    environments: ['Fast-Track Fit-Outs', 'Multi-Site Rollouts', 'Phased Renovations', 'Critical-Timeline Handovers'],
  },
];

export const PROJECT_CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'Corporate',
  'Laboratory',
  'Residential',
  'Turnkey Projects',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sample-corp-workplace',
    slug: 'sample-corporate-it-floorplate',
    title: 'Corporate & IT Open Workplace',
    category: 'Corporate',
    isSample: true,
    sampleNotice: 'Sample Showcase — Client visual provided; project details are illustrative placeholders until client metadata is supplied.',
    locationPlaceholder: '[Location Placeholder — Client Asset Pending]',
    scopePlaceholder: '[Corporate & IT Interior Fit-Out — Sample Scope]',
    image: BRAND.aboutImage,
    imageAlt: 'Sample corporate and IT open office interior featuring linear LEDs, exposed HVAC ducts, ergonomic seating, and planter dividers',
    summary:
      'An expansive, daylight-balanced technology floorplate pairing exposed architectural MEP services with acoustic carpet zoning and biophilic planter partitions.',
    designNarrative:
      'Designed to maximize spatial openness and visual clarity across high-density workstation bays. Exposed copper-toned HVAC ductwork and continuous suspended linear luminaires establish rhythmic architectural lines overhead, while timber-clad planter cabinets introduce natural greenery and gentle acoustic separation along primary circulation corridors.',
    executionHighlights: [
      'Suspended linear architectural lighting aligned to workstation rows',
      'Exposed mechanical ducting finished for clean industrial precision',
      'Custom timber-finish biophilic divider cabinetry with integrated storage',
      'Modular acoustic carpet tile zoning for circulation vs. focus bays',
    ],
    specifications: [
      { label: 'Category', value: 'Corporate & IT Interiors' },
      { label: 'Asset Status', value: 'Supplied Client Interior Visual (Sample Entry)' },
      { label: 'Floor Area', value: '[Area Placeholder — To Be Supplied]' },
      { label: 'Delivery Scope', value: 'Design, MEP Coordination & Execution' },
    ],
  },
  {
    id: 'sample-turnkey-cafeteria',
    slug: 'sample-turnkey-breakout-cafeteria',
    title: 'Modular Break-Out & Cafeteria Hub',
    category: 'Turnkey Projects',
    isSample: true,
    sampleNotice: 'Sample Showcase — Client visual provided; project details are illustrative placeholders until client metadata is supplied.',
    locationPlaceholder: '[Location Placeholder — Client Asset Pending]',
    scopePlaceholder: '[Turnkey Interior Solution — Sample Scope]',
    image: BRAND.heroImage,
    imageAlt: 'Sample turnkey cafeteria and break-out interior with modular ceiling grid, warm wood flooring, glass office partitions, and yellow accent seating',
    summary:
      'A bright, high-capacity collaborative dining and informal meeting zone seamlessly connected to glass-partitioned workspace bays.',
    designNarrative:
      'Flooded with natural perimeter light along full-height glazing, this turnkey break-out zone balances warm wood-look flooring with an architectural grid ceiling, clean white surfaces, and energetic yellow-and-charcoal seating clusters. Full-height acoustic glass partitions maintain visual transparency into adjacent work zones.',
    executionHighlights: [
      'Modular acoustic ceiling tile grid with recessed diffusers and linear LEDs',
      'Full-height perimeter window counters maximizing daylight utilization',
      'Frameless glass office partitions linking social and operational zones',
      'Durable high-traffic timber-tone flooring and coordinated loose furniture',
    ],
    specifications: [
      { label: 'Category', value: 'Turnkey Projects' },
      { label: 'Asset Status', value: 'Supplied Client Interior Visual (Sample Entry)' },
      { label: 'Floor Area', value: '[Area Placeholder — To Be Supplied]' },
      { label: 'Delivery Scope', value: 'End-to-End Turnkey Execution' },
    ],
  },
  {
    id: 'sample-lounge-pantry',
    slug: 'sample-collaborative-pantry-lounge',
    title: 'Timber-Batten Lounge & Pantry',
    category: 'Residential',
    isSample: true,
    sampleNotice: 'Sample Showcase — Client visual provided; project details are illustrative placeholders until client metadata is supplied.',
    locationPlaceholder: '[Location Placeholder — Client Asset Pending]',
    scopePlaceholder: '[Bespoke Lounge / Residential-Grade Joinery — Sample Scope]',
    image: BRAND.loungeImage,
    imageAlt: 'Sample architectural lounge interior with timber batten ceiling, recessed artwork niche, white waterfall counter, and vivid accent walls',
    summary:
      'Tactile wood-plank feature wall with an illuminated recessed art niche, timber ceiling battens, and a monolithic crisp white counter.',
    designNarrative:
      'Demonstrating TRUCRAFT INTERIOR’s joinery craftsmanship and surface detailing, this space pairs a custom slatted timber ceiling and horizontally paneled feature wall with a clean waterfall-edge counter and bold architectural color blocking. Precision recessed lighting highlights the framed niche and surface textures.',
    executionHighlights: [
      'Custom architectural timber batten ceiling integration',
      'Flush wood-plank cladding with backlit recessed display niche',
      'Monolithic crisp white bar/pantry counter with concealed services',
      'High-contrast architectural accent panels and coordinated stool seating',
    ],
    specifications: [
      { label: 'Category', value: 'Residential / Bespoke Lounge Sample' },
      { label: 'Asset Status', value: 'Supplied Client Interior Visual (Sample Entry)' },
      { label: 'Floor Area', value: '[Area Placeholder — To Be Supplied]' },
      { label: 'Delivery Scope', value: 'Concept, Custom Millwork & Installation' },
    ],
  },
  {
    id: 'sample-lab-concept',
    slug: 'sample-specialized-laboratory-concept',
    title: 'Specialized Laboratory Environment',
    category: 'Laboratory',
    isSample: true,
    sampleNotice: 'Sample Placeholder — Replace with verified TRUCRAFT INTERIOR laboratory photography and project specifications when supplied.',
    locationPlaceholder: '[Location Placeholder — Client Asset Pending]',
    scopePlaceholder: '[Laboratory Setup & Specialized Interiors — Sample Framework]',
    image: BRAND.aboutImage,
    imageAlt: 'Representative bright technical interior layout illustrating structured ceiling utilities and disciplined spatial zoning (Sample Placeholder)',
    summary:
      'Illustrative project framework showcasing TRUCRAFT INTERIOR’s capability in structured utility routing, clean architectural surfaces, and precision laboratory zoning.',
    designNarrative:
      'Note: Real laboratory photography and client specifications are pending supply. This sample entry outlines our standard laboratory interior architecture—prioritizing unobstructed service spines, controlled ventilation coordination, chemically resilient worktops, and strict ergonomic safety clearances.',
    executionHighlights: [
      'Service spine layout for coordinated power, data, and utility drops',
      'Cleanable, seamless architectural wall and floor finishes',
      'Dedicated instrumentation benches and calibrated task lighting',
      'Clear safety egress aisles and emergency station zoning',
    ],
    specifications: [
      { label: 'Category', value: 'Laboratory' },
      { label: 'Asset Status', value: 'Sample Framework Placeholder (Awaiting Lab Photos)' },
      { label: 'Floor Area', value: '[Area Placeholder — To Be Supplied]' },
      { label: 'Delivery Scope', value: 'Specialized Planning, MEP & Fit-Out' },
    ],
  },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: 'responsibility',
    title: 'End-to-End Project Responsibility',
    description:
      'One accountable team guiding your project from initial spatial brief and technical drawings through procurement, site execution, and final handover.',
    iconKey: 'responsibility',
  },
  {
    id: 'design',
    title: 'Practical Design',
    description:
      'Architecture that looks extraordinary and works effortlessly—balancing daylight, acoustics, circulation, maintenance durability, and human ergonomics.',
    iconKey: 'design',
  },
  {
    id: 'workmanship',
    title: 'Quality Workmanship',
    description:
      'Precision joinery, clean MEP alignment, and verified materials inspected against strict engineering tolerances at every stage of construction.',
    iconKey: 'workmanship',
  },
  {
    id: 'transparency',
    title: 'Transparent Project Management',
    description:
      'Structured communication, clear documentation, and milestone visibility so stakeholders always know exact progress, decisions, and next steps.',
    iconKey: 'transparency',
  },
  {
    id: 'cost',
    title: 'Cost Control',
    description:
      'Detailed bills of quantities, smart value-engineering, and disciplined procurement planning that protect your budget without compromising quality.',
    iconKey: 'cost',
  },
  {
    id: 'delivery',
    title: 'On-Time Delivery',
    description:
      'Realistic scheduling, synchronized vendor sequencing, and proactive site coordination engineered to achieve reliable, committed handover dates.',
    iconKey: 'delivery',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Consultation',
    subtitle: 'Discovery, Site Audit & Requirements Brief',
    description:
      'We begin by listening closely—assessing your spatial goals, functional workflows, site conditions, timeline constraints, and budget framework.',
    deliverables: ['Site measurement & technical inspection', 'Operational & aesthetic brief', 'Preliminary feasibility & schedule'],
  },
  {
    step: '02',
    title: 'Design & Concept',
    subtitle: 'Spatial Planning, 3D Visualization & Materiality',
    description:
      'Our designers translate requirements into intelligent floor plans, circulation diagrams, 3D architectural views, and curated finish palettes.',
    deliverables: ['2D space planning & zoning layouts', '3D concept renders & material boards', 'Lighting & acoustic direction'],
  },
  {
    step: '03',
    title: 'Planning & Procurement',
    subtitle: 'Working Drawings, BOQ & Vendor Mobilization',
    description:
      'Every detail is engineered before site mobilization—locking technical MEP drawings, transparent BOQ pricing, and long-lead material procurement.',
    deliverables: ['Detailed GFC & MEP coordination drawings', 'Itemized BOQ & cost alignment', 'Material procurement & fabrication schedule'],
  },
  {
    step: '04',
    title: 'Execution',
    subtitle: 'Civil, MEP, Partitions & Quality Supervision',
    description:
      'On-site teams execute civil modifications, electrical, HVAC, fire safety, ceiling grids, and partitioning under continuous engineering supervision.',
    deliverables: ['Daily site governance & safety compliance', 'Multi-stage MEP & civil quality audits', 'Weekly photographic progress reporting'],
  },
  {
    step: '05',
    title: 'Installation',
    subtitle: 'Bespoke Joinery, Fixtures, Lab/IT Fit-Out & Finishes',
    description:
      'Factory-finished millwork, modular workstations or laboratory systems, lighting luminaires, glass partitions, and final architectural surfaces are installed.',
    deliverables: ['Precision cabinetry & workstation installation', 'Fixture, lighting & glass alignment', 'Surface protection & final detailing'],
  },
  {
    step: '06',
    title: 'Final Handover',
    subtitle: 'Testing, Snag Closure & Ready-to-Occupy Keys',
    description:
      'We conduct exhaustive walkthroughs, commission all systems, resolve every punch-list item, and hand over a spotless, documentation-backed space.',
    deliverables: ['Joint client snag inspection & closure', 'Systems testing & commissioning sign-off', 'As-built drawings & handover kit'],
  },
];

export const TESTIMONIAL_PLACEHOLDERS: TestimonialPlaceholder[] = [
  {
    id: 'placeholder-1',
    quote:
      '[Placeholder Testimonial — Replace with verified client feedback after handover of corporate or IT workplace project.]',
    author: '[Client Representative Name]',
    role: '[Designation / Organization Placeholder]',
    sector: 'Corporate & IT Sector (Placeholder)',
    notice: 'Placeholder Content — Awaiting Verified Client Review',
  },
  {
    id: 'placeholder-2',
    quote:
      '[Placeholder Testimonial — Replace with verified client feedback highlighting turnkey delivery, schedule adherence, and execution quality.]',
    author: '[Project Director Name]',
    role: '[Company / Facility Placeholder]',
    sector: 'Turnkey Interior Solutions (Placeholder)',
    notice: 'Placeholder Content — Awaiting Verified Client Review',
  },
  {
    id: 'placeholder-3',
    quote:
      '[Placeholder Testimonial — Replace with verified client feedback regarding specialized laboratory or residential interior craftsmanship.]',
    author: '[Client Name Placeholder]',
    role: '[Organization / Residence Placeholder]',
    sector: 'Specialized & Residential (Placeholder)',
    notice: 'Placeholder Content — Awaiting Verified Client Review',
  },
];

