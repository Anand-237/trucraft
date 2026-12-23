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
    address: '1st Floor, No, D9. C.M.D.A. Truck Terminal Complex, Ponniamman medu, Madhavaram, Chennai- 110',
    contactName: 'Rajibalochan Swain',
    phone: '098843 49299',
    phoneHref: 'tel:+919884349299',
    whatsappNumber: '919884349299',
    whatsappDisplay: '098843 49299',
    email: 'janiram86@gmail.com',
    emailHref: 'mailto:janiram86@gmail.com',
    hours: 'Monday – Saturday | 9:30 AM – 6:30 PM',
    socials: [
      { name: 'LinkedIn', handle: 'TRUCRAFT INTERIOR LinkedIn', url: '#contact-social-placeholder' },
      { name: 'Instagram', handle: 'TRUCRAFT INTERIOR Instagram', url: '#contact-social-placeholder' },
      { name: 'YouTube', handle: 'TRUCRAFT INTERIOR YouTube', url: '#contact-social-placeholder' },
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
    id: 'specialized-laboratory',
    slug: 'specialized-laboratory',
    index: '03',
    title: 'Specialized Laboratory',
    shortTitle: 'Specialized Laboratory',
    subtitle: 'Precision Technical & Clean Environments Built for Rigor',
    summary:
      'Purpose-engineered laboratory and technical spaces integrating cleanable surfaces, controlled utilities, ventilation, and disciplined safety workflows.',
    description:
      'Specialized laboratory environments demand exact tolerances, cleanability, and reliable utility distribution. TRUCRAFT INTERIOR approaches laboratory fit-outs with methodical engineering discipline—coordinating clean partitions, lighting lux levels, specialized surfaces, HVAC interfaces, and safety zones.',
    image: '/assets/gallery/dscf0928.jpg',
    imageAlt: 'Crisp white glass-partitioned technical suite with circular overhead luminaire, clean sealed surfaces, and climate control',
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
    id: 'commercial-spaces',
    slug: 'commercial-spaces',
    index: '04',
    title: 'Commercial Spaces',
    shortTitle: 'Commercial Spaces',
    subtitle: 'High-Impact Workplaces, Boardrooms & Client-Facing Hubs',
    summary:
      'Functional commercial interiors uniting acoustic boardrooms, glass enclosures, collaborative zones, and brand-aligned architectural finishes.',
    description:
      'From executive boardrooms and client briefing lounges to multi-zone retail and institutional spaces, TRUCRAFT INTERIOR designs and executes commercial environments built for heavy daily traffic, acoustic comfort, and lasting visual authority.',
    image: '/assets/gallery/dscf0201.jpg',
    imageAlt: 'Commercial boardroom and glass-partitioned office featuring suspended linear LED lighting and ergonomic seating',
    accentColor: '#8CCCEB',
    highlights: [
      'Full-height acoustic glass partitions, conference rooms, and briefing suites',
      'Integrated suspended architectural lighting and zoned HVAC distribution',
      'High-durability commercial flooring, ceiling grids, and custom wall treatments',
      'Disciplined execution timelines aligned with commercial lease handovers',
    ],
    deliverables: [
      { phase: 'Commercial Space Planning', detail: 'Circulation flow, occupancy zoning, and brand-aligned concept boards.' },
      { phase: 'MEP & Acoustic Engineering', detail: 'Sound attenuation, linear lighting layouts, and HVAC balancing.' },
      { phase: 'Turnkey Fit-Out Execution', detail: 'Glazing, partitions, flooring, ceiling systems, and custom joinery.' },
      { phase: 'Commissioning & Handover', detail: 'Final snag closure, safety compliance, and ready-to-operate delivery.' },
    ],
    environments: ['Executive Boardrooms', 'Business Centers', 'Showrooms & Lounges', 'Multi-Tenant Commercial Floors'],
  },
  {
    id: 'residential',
    slug: 'residential',
    index: '05',
    title: 'Residential',
    shortTitle: 'Residential',
    subtitle: 'Refined Living Spaces Tailored to Everyday Comfort',
    summary:
      'Thoughtfully crafted residential interiors combining warm architectural woodwork, bespoke joinery, layered lighting, and intelligent spatial storage.',
    description:
      'A home should balance timeless visual calm with effortless daily functionality. Our residential practice designs and executes bespoke living rooms, modular kitchens, serene bedrooms, and custom storage walls—crafted with meticulous attention to joinery tolerances, lighting warmth, and material longevity.',
    image: '/assets/gallery/dscf8525.jpg',
    imageAlt: 'Warm oak custom shelving with backlit display niches, tactile wall panels, and tailored residential-grade joinery',
    accentColor: '#F5CE22',
    highlights: [
      'Bespoke modular kitchens, wardrobes, and illuminated wood display niches',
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

export interface ManagingDirectorProfile {
  eyebrow: string;
  fullName: string;
  designation: string;
  qualification: string;
  experienceValue: string;
  experienceLabel: string;
  credentialsLine: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappHref: string;
  email: string;
  emailHref: string;
  photoSrc: string;
  photoAlt: string;
  biography: string[];
  areasOfExpertise: string[];
  experienceHighlights: {
    title: string;
    subtitle: string;
  }[];
}

export const MANAGING_DIRECTOR_PROFILE: ManagingDirectorProfile = {
  eyebrow: 'LEADERSHIP',
  fullName: 'Janakiraman V',
  designation: 'Managing Director',
  qualification: 'MBA',
  experienceValue: '16+ Years',
  experienceLabel: 'of Experience',
  credentialsLine: 'MBA | 16+ Years of Experience',
  phoneDisplay: '+91 87545 58713',
  phoneHref: 'tel:+918754558713',
  whatsappHref: 'https://wa.me/918754558713',
  email: 'janiram86@gmail.com',
  emailHref: 'mailto:janiram86@gmail.com',
  photoSrc: '/assets/managing-director-janakiraman-v.jpg',
  photoAlt:
    'Portrait of Janakiraman V, Managing Director at TRUCRAFT INTERIOR PRIVATE LIMITED',
  biography: [
    'Janakiraman V is a dynamic business leader and MBA graduate with over 16 years of professional experience in procurement, operations management, strategic sourcing, and business process excellence.',
    'With a strong foundation in commercial management, vendor partnerships, cost optimization, and operational governance, he brings a strategic and results-oriented approach to business leadership.',
    'As Managing Director, he oversees business strategy, operational performance, procurement excellence, and organizational growth, ensuring that every project is delivered with a commitment to quality, efficiency, transparency, and customer satisfaction.',
    'His vision is to build a future-ready organization recognized for delivering innovative interior solutions, reliable turnkey execution, and lasting value to clients.',
  ],
  areasOfExpertise: [
    'Procurement Management',
    'Operations Management',
    'Strategic Sourcing',
    'Business Process Excellence',
    'Commercial Management',
    'Vendor Partnerships',
    'Cost Optimization',
    'Operational Governance',
  ],
  experienceHighlights: [
    { title: '16+ Years', subtitle: 'Professional Experience' },
    { title: 'MBA', subtitle: 'Academic Qualification' },
    { title: 'Strategic Sourcing', subtitle: 'Business Expertise' },
    { title: 'Procurement', subtitle: 'Commercial Excellence' },
    { title: 'Operations', subtitle: 'Organizational Management' },
  ],
};

export interface DirectorProfile {
  eyebrow: string;
  headingPrefix: string;
  headingHighlight: string;
  fullName: string;
  designation: string;
  experienceValue: string;
  experienceLabel: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappHref: string;
  photoSrc: string;
  photoAlt: string;
  biography: string[];
  areasOfExpertise: {
    title: string;
    description: string;
  }[];
  experienceHighlights: {
    title: string;
    subtitle: string;
  }[];
  clientsHeading: string;
  clients: {
    name: string;
    logoSrc: string;
  }[];
}

export const DIRECTOR_PROFILE: DirectorProfile = {
  eyebrow: 'LEADERSHIP',
  headingPrefix: 'Meet Our',
  headingHighlight: 'Director',
  fullName: 'Rajibalochan Swain',
  designation: 'Director – Interior Solutions & Turnkey Projects',
  experienceValue: '20+ Years',
  experienceLabel: 'of Experience',
  phoneDisplay: '+91 98843 49299',
  phoneHref: 'tel:+919884349299',
  whatsappHref: 'https://wa.me/919884349299',
  photoSrc: '/assets/director-rajibalochan-swain.jpg',
  photoAlt:
    'Portrait of Rajibalochan Swain, Director – Interior Solutions & Turnkey Projects at TRUCRAFT INTERIOR PRIVATE LIMITED',
  biography: [
    'With over 20 years of industry experience, Rajibalochan Swain brings extensive expertise in delivering comprehensive interior solutions and turnkey projects across corporate, commercial, industrial, laboratory, and institutional sectors.',
    'Having managed projects for prestigious clients including Cognizant, HUL, Vestas, Kawasaki, SRM, and Kiwani Labs, the Director possesses a strong track record in project planning, design coordination, execution management, and delivering quality-driven solutions.',
    'Combining technical expertise with strategic leadership, the Director is committed to transforming spaces through innovative design, efficient execution, and uncompromising quality, ensuring every project delivers exceptional value and client satisfaction.',
  ],
  areasOfExpertise: [
    {
      title: 'Turnkey Project Management',
      description:
        'End-to-end project delivery, from conceptualization and design coordination to execution and handover.',
    },
    {
      title: 'Corporate & Commercial Interiors',
      description:
        'Expertise in creating functional, modern, and efficient workspaces.',
    },
    {
      title: 'Industrial & Institutional Projects',
      description:
        'Experience handling specialized interior requirements for manufacturing facilities, laboratories, and educational institutions.',
    },
    {
      title: 'Design & Build Solutions',
      description:
        'Integrating innovative design concepts with practical construction methodologies.',
    },
    {
      title: 'Project Planning & Execution',
      description:
        'Managing budgets, timelines, resources, contractors, and quality standards.',
    },
    {
      title: 'Client Relationship Management',
      description:
        'Building long-term relationships through transparent communication and reliable project delivery.',
    },
    {
      title: 'Vendor & Contractor Management',
      description:
        'Coordinating multidisciplinary teams to ensure seamless project execution.',
    },
  ],
  experienceHighlights: [
    { title: '20+ Years', subtitle: 'Industry Experience' },
    { title: 'Corporate', subtitle: 'Interior Solutions' },
    { title: 'Industrial', subtitle: 'Specialized Projects' },
    { title: 'Laboratory', subtitle: 'Technical Interiors' },
    { title: 'Turnkey', subtitle: 'End-to-End Execution' },
  ],
  clientsHeading: 'Trusted by Leading Organizations',
  clients: [
    { name: 'Cognizant', logoSrc: '/assets/clients/cognizant.svg?v=3' },
    { name: 'HUL', logoSrc: '/assets/clients/hul.svg?v=3' },
    { name: 'Vestas', logoSrc: '/assets/clients/vestas.svg?v=3' },
    { name: 'Kawasaki', logoSrc: '/assets/clients/kawasaki.svg?v=3' },
    { name: 'SRM', logoSrc: '/assets/clients/srm.svg?v=4' },
    { name: 'Kiwani Labs', logoSrc: '/assets/clients/kiwani-labs.svg?v=3' },
  ],
};


