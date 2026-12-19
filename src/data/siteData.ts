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
  | 'Technical Suites'
  | 'Lounge & Millwork'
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
  heroImage: '/assets/gallery/dscf9296.jpg',
  heroShowcaseImage: '/assets/gallery/dscf1057.jpg',
  heroFloatingImage: '/assets/gallery/dscf0885.jpg',
  aboutImage: '/assets/gallery/dscf8481.jpg',
  aboutFloatingImage: '/assets/gallery/dscf8499.jpg',
  aboutPageHeroImage: '/assets/gallery/dscf8590.jpg',
  loungeImage: '/assets/gallery/dscf9297.jpg',
  ctaVignetteImage: '/assets/gallery/dscf8582.jpg',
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
    image: '/assets/gallery/dscf0908.jpg',
    imageAlt: 'Daylight-filled corporate interior with vertical timber louvers, suspended drum pendants, and ergonomic workstations',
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
    image: '/assets/gallery/dscf8567.jpg',
    imageAlt: 'Open-plan corporate and IT workstation floorplate with linear lighting, copper-toned exposed ducting, and biophilic planters',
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
    id: 'acoustic-cabins',
    slug: 'glass-partitions-and-acoustic-cabins',
    index: '03',
    title: 'Glass Partitions & Acoustic Cabins',
    shortTitle: 'Acoustic Cabins',
    subtitle: 'Framed Glass Enclosures & Climate-Controlled Focus Suites',
    summary:
      'Precision-engineered glass partitions, frosted privacy panels, circular architectural luminaires, and dedicated climate zoning for quiet executive suites.',
    description:
      'Modern offices require acoustic privacy without sacrificing daylight or visual openness. TRUCRAFT INTERIOR builds crisp black-framed glass enclosures, frosted privacy glazing, integrated overhead luminaires, and quiet climate-controlled cabins engineered for leadership offices and focused meetings.',
    image: '/assets/gallery/dscf0928.jpg',
    imageAlt: 'Crisp white glass-partitioned executive cabin with circular overhead luminaire, frosted glass wall, and ergonomic seating',
    accentColor: '#A60000',
    highlights: [
      'Full-height acoustic toughened glass partitions with slim dark mullions',
      'Frosted architectural privacy films and precision hardware alignment',
      'Integrated circular LED luminaires and dedicated split/cassette HVAC zoning',
      'Clean monolithic flooring and seamless perimeter acoustic sealing',
    ],
    deliverables: [
      { phase: 'Partition & Acoustic Layout', detail: 'Cabin zoning, door swing clearance, and acoustic rating specification.' },
      { phase: 'Glazing & Lighting Integration', detail: 'Toughened glass panels, privacy films, and glare-free ceiling lighting.' },
      { phase: 'Precision Installation', detail: 'Plumb framing, concealed tracks, and HVAC commissioning.' },
      { phase: 'Verification & Handover', detail: 'Door alignment checks, acoustic seal inspection, and handover walkthrough.' },
    ],
    environments: ['Executive Cabins', 'Glass Meeting Rooms', 'Quiet Focus Suites', 'Private Consultation Pods'],
  },
  {
    id: 'custom-millwork',
    slug: 'custom-millwork-and-huddle-rooms',
    index: '04',
    title: 'Custom Millwork & Collaborative Huddle Rooms',
    shortTitle: 'Millwork & Huddle Rooms',
    subtitle: 'Bespoke Joinery, Backlit Shelving & Acoustic Wall Systems',
    summary:
      'Warm architectural woodwork, illuminated display shelving, upholstered acoustic wall panels, and power-ready huddle suites crafted to exact tolerances.',
    description:
      'Thoughtful joinery and tactile acoustic wall treatments transform small team rooms into inviting, distraction-free collaboration hubs. Our millwork team fabricates and installs custom wood wall cladding, backlit display niches, concealed base cabinetry, and fabric acoustic paneling.',
    image: '/assets/gallery/dscf8525.jpg',
    imageAlt: 'Warm oak cabinetry with backlit display shelving, grey acoustic wall panels, and power-ready huddle table',
    accentColor: '#F5CE22',
    highlights: [
      'Custom wood wall paneling with backlit display shelving and storage cabinetry',
      'Upholstered fabric acoustic panels with integrated power and data outlets',
      'Perforated acoustic ceiling tiles and coordinated biophilic accents',
      'Factory-finished joinery tolerances for crisp edge alignment',
    ],
    deliverables: [
      { phase: 'Joinery & Spatial Study', detail: 'Millwork shop drawings, storage elevations, and lighting integration.' },
      { phase: 'Material & Finish Board', detail: 'Curated wood laminates, acoustic fabrics, hardware, and LED profiles.' },
      { phase: 'Precision Craftsmanship', detail: 'Factory-finished woodwork, concealed wiring, and acoustic wall fitting.' },
      { phase: 'White-Glove Handover', detail: 'Hardware alignment, lighting checks, and ready-to-use presentation.' },
    ],
    environments: ['Huddle & Team Rooms', 'Executive Lounges', 'Custom Storage Walls', 'Acoustic Feature Suites'],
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
    image: '/assets/gallery/dscf0201.jpg',
    imageAlt: 'Executive boardroom featuring suspended rectangular LED lighting, frosted glass partitions, and precision finishing',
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
  'Technical Suites',
  'Lounge & Millwork',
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
    image: '/assets/gallery/dscf8494.jpg',
    imageAlt: 'Sample corporate and IT open office floorplate featuring linear LEDs, suspended acoustic baffles, and ergonomic workstation rows',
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
    image: '/assets/gallery/dscf8361.jpg',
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
    category: 'Lounge & Millwork',
    isSample: true,
    sampleNotice: 'Sample Showcase — Client visual provided; project details are illustrative placeholders until client metadata is supplied.',
    locationPlaceholder: '[Location Placeholder — Client Asset Pending]',
    scopePlaceholder: '[Bespoke Lounge & Custom Millwork — Sample Scope]',
    image: '/assets/gallery/dscf8383.jpg',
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
      { label: 'Category', value: 'Lounge & Millwork Sample' },
      { label: 'Asset Status', value: 'Supplied Client Interior Visual (Sample Entry)' },
      { label: 'Floor Area', value: '[Area Placeholder — To Be Supplied]' },
      { label: 'Delivery Scope', value: 'Concept, Custom Millwork & Installation' },
    ],
  },
  {
    id: 'sample-technical-bays',
    slug: 'sample-partitioned-technical-bays',
    title: 'Partitioned Work Bays & Exposed MEP Suite',
    category: 'Technical Suites',
    isSample: true,
    sampleNotice: 'Sample Showcase — Client visual provided; project details are illustrative placeholders until client metadata is supplied.',
    locationPlaceholder: '[Location Placeholder — Client Asset Pending]',
    scopePlaceholder: '[Partitioned Workstations & Exposed MEP Fit-Out — Sample Scope]',
    image: '/assets/gallery/dscf1106.jpg',
    imageAlt: 'Partitioned workstation bays featuring ribbed glass dividers, suspended linear LEDs, exposed HVAC ducting, and glass writing board',
    summary:
      'Focused workstation bays pairing ribbed fluted-glass desk partitions, suspended linear LED lighting, exposed HVAC ducting, and a wall-mounted glass whiteboard.',
    designNarrative:
      'Engineered for focused technical teams, this fit-out combines warm wood-and-panel modular desking with fluted privacy glass dividers, continuous linear pendant lighting, and cleanly finished exposed overhead HVAC ductwork alongside a seamless glass collaboration board.',
    executionHighlights: [
      'Ribbed fluted-glass desk partitions balancing privacy and daylight',
      'Exposed overhead HVAC ductwork finished to match the warm neutral soffit',
      'Suspended linear LED luminaires aligned directly above work bays',
      'Full-width glass writing wall with wood-clad wainscoting trim',
    ],
    specifications: [
      { label: 'Category', value: 'Technical Suites' },
      { label: 'Asset Status', value: 'Supplied Client Interior Visual (Sample Entry)' },
      { label: 'Floor Area', value: '[Area Placeholder — To Be Supplied]' },
      { label: 'Delivery Scope', value: 'Partitioning, MEP Coordination & Fit-Out' },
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

