export const COMPANY = {
  name: 'Aguilar Roofings LLC',
  shortName: 'AGUILAR',
  tagline: 'ROOFINGS LLC',
  city: 'Smithfield',
  state: 'NC',
  county: 'Johnston County',
  region: 'Smithfield, NC & Greater Johnston County',
  phoneDisplay: '(919) 555-0184',
  phoneHref: 'tel:+19195550184',
  email: 'estimates@aguilarroofings.com',
  address: 'Smithfield, NC 27577',
  hours: 'Mon – Sat: 7:00 AM – 6:30 PM',
  emergency: '24/7 Storm Response Available',
  licenseNote: 'NC Licensed & Insured Roofing Contractor · Bonded',
  serviceAreas: [
    'Smithfield',
    'Selma',
    'Clayton',
    'Benson',
    'Four Oaks',
    'Kenly',
    'Garner',
    'Princeton',
  ],
};

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Residential Roofing', to: '/residential-roofing' },
  { label: 'Storm Damage Claims', to: '/storm-damage-claims' },
  { label: 'Case Studies', to: '/case-studies' },
];

export const TRUST_BADGES = [
  {
    id: 'nc-licensed',
    title: 'NC Licensed Contractor',
    subtitle: 'Verified State Credentials',
    icon: 'ShieldCheck',
  },
  {
    id: 'bonded-insured',
    title: 'Bonded & $2M Insured',
    subtitle: 'General Liability & Workers’ Comp',
    icon: 'FileCheck2',
  },
  {
    id: 'certainteed',
    title: 'CertainTeed Authorized',
    subtitle: 'Landmark® & Landmark® PRO Installer',
    icon: 'Award',
  },
  {
    id: 'gaf',
    title: 'GAF Timberline® Certified',
    subtitle: 'WindProven™ Limited Warranty Ready',
    icon: 'BadgeCheck',
  },
  {
    id: 'drone',
    title: 'FAA-Compliant Drone Inspections',
    subtitle: '4K Thermal & Aerial Mapping',
    icon: 'ScanSearch',
  },
];

export const HERO_STATS = [
  { value: '100%', label: 'Free Drone Inspections' },
  { value: '130 MPH', label: 'Wind-Rated Shingle Systems' },
  { value: '50-Yr', label: 'Manufacturer Warranty Options' },
  { value: '24 Hr', label: 'Storm Response Turnaround' },
];

export const SHINGLE_CATALOG = {
  certainteed: {
    brand: 'CertainTeed',
    productLine: 'Landmark® PRO Architectural',
    warranty: 'Lifetime Limited + 15-Yr StreakFighter® Algae Warranty',
    windRating: 'Up to 130 MPH (with 6-nail high-wind pattern)',
    fireRating: 'Class A Fire Resistance (UL 790)',
    profile: 'Dual-layered dimensional fiberglass shingle engineered for deep shadow lines and Max Def color depth.',
    colors: [
      {
        id: 'moire-black',
        name: 'Moiré Black',
        swatch: '#26292E',
        tint: '#1C222A',
        blend: 'multiply',
        opacity: 0.72,
        undertone: 'Crisp Obsidian Charcoal',
        pairsWith: 'White, cream, gray, and red brick exteriors',
      },
      {
        id: 'georgetown-gray',
        name: 'Georgetown Gray',
        swatch: '#6B7278',
        tint: '#5E6870',
        blend: 'multiply',
        opacity: 0.56,
        undertone: 'Classic Coastal Neutral Gray',
        pairsWith: 'Colonial white siding, black shutters, stone foundations',
      },
      {
        id: 'weathered-wood',
        name: 'Weathered Wood',
        swatch: '#7B7368',
        tint: '#7A6C5C',
        blend: 'multiply',
        opacity: 0.62,
        undertone: 'Warm Taupe-Gray Driftwood',
        pairsWith: 'Warm beige, cream board-and-batten, tan stone',
      },
      {
        id: 'heather-blend',
        name: 'Heather Blend',
        swatch: '#7D6A5E',
        tint: '#856554',
        blend: 'multiply',
        opacity: 0.64,
        undertone: 'Subtle Rose-Taupe & Charcoal',
        pairsWith: 'Traditional Southern brick and muted olive trim',
      },
      {
        id: 'burnt-sienna',
        name: 'Burnt Sienna',
        swatch: '#8B4A32',
        tint: '#A24B28',
        blend: 'multiply',
        opacity: 0.66,
        undertone: 'Rich Terracotta & Aged Copper',
        pairsWith: 'Cream stucco, stacked river stone, warm timber',
      },
      {
        id: 'colonial-slate',
        name: 'Colonial Slate',
        swatch: '#4F5A66',
        tint: '#3F5266',
        blend: 'multiply',
        opacity: 0.64,
        undertone: 'Deep Blue-Slate Mineral',
        pairsWith: 'Crisp white, soft gray, and historic Craftsman homes',
      },
      {
        id: 'driftwood',
        name: 'Driftwood',
        swatch: '#8F8476',
        tint: '#94836E',
        blend: 'multiply',
        opacity: 0.52,
        undertone: 'Sun-Bleached Sand & Pebble',
        pairsWith: 'Warm white, greige siding, cedar accents',
      },
      {
        id: 'hunter-green',
        name: 'Hunter Green',
        swatch: '#384C42',
        tint: '#2D4A3C',
        blend: 'multiply',
        opacity: 0.68,
        undertone: 'Deep Southern Pine Forest',
        pairsWith: 'Cream clapboard, red brick, natural cedar posts',
      },
    ],
  },
  gaf: {
    brand: 'GAF',
    productLine: 'Timberline HDZ® with LayerLock™',
    warranty: 'Lifetime Limited + WindProven™ Infinite Wind Speed Eligibility',
    windRating: 'No Maximum Wind Speed (with 4 eligible GAF accessories)',
    fireRating: 'Class A Fire Resistance (UL 790)',
    profile: 'North America’s #1-selling architectural shingle featuring StrikeZone™ nailing accuracy and StainGuard Plus™.',
    colors: [
      {
        id: 'charcoal',
        name: 'Charcoal',
        swatch: '#2D3035',
        tint: '#1F242C',
        blend: 'multiply',
        opacity: 0.74,
        undertone: 'Bold Architectural Matte Black',
        pairsWith: 'White modern farmhouse, brick, black-framed windows',
      },
      {
        id: 'pewter-gray',
        name: 'Pewter Gray',
        swatch: '#6F757C',
        tint: '#626B74',
        blend: 'multiply',
        opacity: 0.58,
        undertone: 'Balanced Silver-Stone Gray',
        pairsWith: 'Blue-gray, white, and cool stone siding',
      },
      {
        id: 'barkwood',
        name: 'Barkwood',
        swatch: '#6D5D4E',
        tint: '#6D543F',
        blend: 'multiply',
        opacity: 0.66,
        undertone: 'Earthy Walnut-Gray Blend',
        pairsWith: 'Warm stone, beige siding, natural oak trees',
      },
      {
        id: 'hickory',
        name: 'Hickory',
        swatch: '#7B4F3A',
        tint: '#854D32',
        blend: 'multiply',
        opacity: 0.68,
        undertone: 'Deep Chestnut & Roasted Cedar',
        pairsWith: 'Warm brick, cream siding, copper gutters',
      },
      {
        id: 'slate',
        name: 'Slate',
        swatch: '#4D5A68',
        tint: '#3C4F63',
        blend: 'multiply',
        opacity: 0.65,
        undertone: 'Cool Steel Blue-Gray',
        pairsWith: 'White trim, navy shutters, timeless Colonial homes',
      },
      {
        id: 'fox-hollow-gray',
        name: 'Fox Hollow Gray',
        swatch: '#8D9399',
        tint: '#7A838D',
        blend: 'multiply',
        opacity: 0.45,
        undertone: 'Light Coastal Mist Gray',
        pairsWith: 'Bright white, pale blue, and brick ranches',
      },
      {
        id: 'mission-brown',
        name: 'Mission Brown',
        swatch: '#57463A',
        tint: '#5A4131',
        blend: 'multiply',
        opacity: 0.72,
        undertone: 'Rich Espresso Timber',
        pairsWith: 'Natural stone, ivory stucco, dark bronze trim',
      },
      {
        id: 'shakewood',
        name: 'Shakewood',
        swatch: '#866D55',
        tint: '#8C6B4B',
        blend: 'multiply',
        opacity: 0.6,
        undertone: 'Warm Hand-Split Cedar Tone',
        pairsWith: 'Craftsman wood beams, taupe siding, stone bases',
      },
    ],
  },
};

export const CASE_STUDIES = [
  {
    id: 'smithfield-craftsman',
    category: 'Residential',
    title: 'West Market St. Full Architectural Re-Roof',
    location: 'Smithfield, NC',
    image: '/images/hero-roof.jpg',
    system: 'CertainTeed Landmark® PRO · Moiré Black',
    size: '3,400 sq ft',
    duration: '2 Days',
    value: '$18,900',
    warranty: 'Lifetime Limited + 15-Yr Algae',
    summary:
      'Complete tear-off of aging 22-year 3-tab shingles, replacement of 4 sheets of moisture-damaged OSB decking, synthetic underlayment upgrade, ice & water shield along valleys, ridge ventilation rebalance, and seamless copper-toned flashing.',
    results: [
      'Lowered attic summer temperatures by 18°F via continuous ridge vent upgrade',
      'Zero stray nails left behind — verified with triple-pass magnetic yard sweep',
      'Delivered complete 4K before-and-after drone documentation package for homeowner records',
    ],
  },
  {
    id: 'selma-storm-claim',
    category: 'Storm Claim',
    title: 'Neuse River Hail Damage Insurance Recovery',
    location: 'Selma, NC',
    image: '/images/storm-inspection.jpg',
    system: 'GAF Timberline HDZ® · Charcoal',
    size: '2,850 sq ft',
    duration: '1.5 Days',
    value: '$15,400',
    warranty: 'WindProven™ Eligible',
    summary:
      'Following a severe spring Johnston County hail event, our team mapped 26 bruising impacts across a 10×10 test square, compiled an adjuster-ready photo report, and met directly on-site with the carrier representative to secure full replacement approval.',
    results: [
      'Homeowner paid only their standard policy deductible',
      'Full roof + drip edge + pipe boot replacement approved after initial inspection',
      'Completed tear-off, dry-in, and clean-up in under 36 hours before next rain front',
    ],
  },
  {
    id: 'johnston-commercial-tpo',
    category: 'Commercial',
    title: 'Brightleaf Blvd. Retail Plaza TPO Membrane',
    location: 'Smithfield, NC',
    image: '/images/commercial-tpo.jpg',
    system: '60-Mil Heat-Welded White TPO + Standing-Seam Coping',
    size: '14,200 sq ft',
    duration: '7 Days',
    value: '$68,500',
    warranty: '20-Year NDL System Warranty',
    summary:
      'Full commercial flat roof retrofit over active retail suites with zero business disruption. Installed high-R tapered polyiso insulation to eliminate ponding water, heat-welded reflective white TPO seams, custom HVAC curb flashing, and matte bronze parapet coping.',
    results: [
      'Zero tenant closures or interior water intrusion during full installation',
      'Reflective cool-roof membrane projected to trim summer HVAC cooling loads',
      'Eliminated recurring chronic leaks around 6 rooftop HVAC units',
    ],
  },
  {
    id: 'clayton-aerial-replacement',
    category: 'Residential',
    title: 'Flowers Plantation Multi-Gable Estate',
    location: 'Clayton, NC',
    image: '/images/drone-aerial.jpg',
    system: 'CertainTeed Landmark® · Georgetown Gray',
    size: '4,100 sq ft',
    duration: '2.5 Days',
    value: '$23,200',
    warranty: 'Lifetime Limited Warranty',
    summary:
      'High-pitch complex roofline featuring a tall brick chimney requiring custom step flashing and lead counter-flashing. Completed precision valley weaving, synthetic felt underlayment, and aerial quality assurance audit.',
    results: [
      'Custom soldered chimney cricket prevents future debris & water buildup',
      'Full aerial QA drone audit verified every ridge cap, boot, and valley seam',
      'Increased curb appeal and appraised resale confidence for the homeowner',
    ],
  },
];

export const STORM_STEPS = [
  {
    step: '01',
    title: 'Free 4K Drone Inspection',
    description:
      'Within 24 hours of your request, we capture crisp aerial and hands-on roof imagery documenting hail bruising, creased tabs, lifted flashing, and soft-metal dents.',
  },
  {
    step: '02',
    title: 'Photo & Chalk Documentation',
    description:
      'Every slope is clearly marked and cataloged in a structured digital inspection packet showing exact storm impact locations—no guesswork, no high-pressure sales.',
  },
  {
    step: '03',
    title: 'Open Your Claim with Confidence',
    description:
      'If qualifying storm damage is confirmed, we walk you through what to share with your insurer and provide clear scope documentation ready for claim review.',
  },
  {
    step: '04',
    title: 'Adjuster On-Site Meeting',
    description:
      'Our project specialist meets your insurance adjuster on the roof so overlooked soft-metal damage, ridge caps, drip edge, and code items are properly discussed.',
  },
  {
    step: '05',
    title: 'Scope & Shingle Color Selection',
    description:
      'Once approved, we review your carrier estimate line by line and help you select your CertainTeed or GAF architectural shingle color using our live visualizer.',
  },
  {
    step: '06',
    title: 'Precision Build & Final Walkthrough',
    description:
      'Most Johnston County homes are stripped, waterproofed, replaced, magnet-swept, and audited by drone in 1–2 days with registered manufacturer warranties.',
  },
];

export const STORM_CHECKLIST = [
  {
    id: 'granules',
    label: 'Dark sand-like granules collecting in downspouts or at driveway edges',
    severity: 'High Indicator',
  },
  {
    id: 'creased-tabs',
    label: 'Lifted, missing, or horizontally creased shingle tabs after high winds',
    severity: 'High Indicator',
  },
  {
    id: 'soft-metal',
    label: 'Dents on gutters, downspouts, roof vents, or mailbox from hail impact',
    severity: 'Strong Proof',
  },
  {
    id: 'interior-stains',
    label: 'Faint tan water rings on upstairs ceilings or damp attic rafters',
    severity: 'Urgent',
  },
  {
    id: 'flashing-gaps',
    label: 'Loose or bent flashing around chimney, skylights, or pipe boots',
    severity: 'Moderate',
  },
  {
    id: 'storm-age',
    label: 'Neighbors recently had roof adjusters or replacement crews on your street',
    severity: 'Check Recommended',
  },
];

export const STORM_FAQS = [
  {
    question: 'Does a free drone roof inspection obligate me to file an insurance claim?',
    answer:
      'Never. Many roofs we inspect simply need minor maintenance or have no storm damage at all. We show you the exact drone footage and chalk-test photos so you can decide confidently with zero pressure.',
  },
  {
    question: 'How long do I have to file a hail or wind damage claim in North Carolina?',
    answer:
      'Most North Carolina homeowners insurance policies require prompt reporting—typically within 6 to 12 months of the documented storm date. Early drone inspection preserves dated visual evidence before further weathering occurs.',
  },
  {
    question: 'What if I don’t see any leaks inside my house yet?',
    answer:
      'Hail bruising compromises the protective asphalt mat and knocks off UV-blocking granules long before water penetrates your ceiling. Waiting for an interior stain can lead to rotted decking or denied claims due to delayed maintenance.',
  },
  {
    question: 'Do you handle emergency tarping after severe storms?',
    answer:
      'Yes. We provide rapid temporary dry-in and tarping across Smithfield, Selma, Clayton, Benson, and surrounding Johnston County communities to prevent secondary interior water damage while permanent repairs are scheduled.',
  },
];

export const RESIDENTIAL_LAYERS = [
  {
    number: '01',
    title: 'Decking Inspection & Replacement',
    detail: 'After full tear-off, every square foot of plywood/OSB decking is walked and inspected for soft spots or nail pops.',
  },
  {
    number: '02',
    title: 'Ice & Water Leak Barrier',
    detail: 'Self-adhering membrane shields vulnerable eaves, valleys, chimneys, and skylights against wind-driven rain.',
  },
  {
    number: '03',
    title: 'Synthetic Breathable Underlayment',
    detail: 'Tear-resistant synthetic barrier outperforms traditional felt, offering superior secondary waterproofing during installs.',
  },
  {
    number: '04',
    title: 'Precision Flashing & Drip Edge',
    detail: 'Code-compliant metal drip edge, step flashing, and upgraded neoprene pipe boots seal every roof transition permanently.',
  },
  {
    number: '05',
    title: 'CertainTeed / GAF Architectural Shingles',
    detail: 'High-wind 6-nail pattern installation using factory-matched starter strips, hip & ridge caps, and continuous ridge ventilation.',
  },
];

export const TESTIMONIALS = [
  {
    name: 'David & Sarah Whitaker',
    location: 'Smithfield, NC',
    project: 'Full Roof Replacement · GAF Charcoal',
    quote:
      'Aguilar Roofings stood out immediately. They flew a drone over our roof, sent crystal-clear photos with zero pushiness, matched our exact GAF shingle color, and finished our entire 3,200 sq ft home in two spotless days.',
  },
  {
    name: 'Marcus Holloway',
    location: 'Selma, NC',
    project: 'Hail Damage Insurance Claim',
    quote:
      'After the hailstorm last spring, I didn’t know where to start. Their inspector walked our adjuster through every bruised shingle and gutter dent. Everything was approved smoothly and our property was left cleaner than before.',
  },
  {
    name: 'Elena Morales',
    location: 'Clayton, NC',
    project: 'Commercial Retail Plaza Re-Roof',
    quote:
      'Hiring a contractor for a $65k+ commercial flat roof takes serious trust. Aguilar’s crew delivered on schedule, kept all four storefronts open with zero interruptions, and sent daily aerial progress reports.',
  },
];

export const WARRANTY_COMPARISON = [
  {
    feature: 'Full Tear-Off & Decking Audit',
    standard: true,
    pro: true,
    signature: true,
  },
  {
    feature: 'Synthetic Underlayment + Leak Barrier',
    standard: true,
    pro: true,
    signature: true,
  },
  {
    feature: '6-Nail High-Wind Fastening (130 MPH)',
    standard: false,
    pro: true,
    signature: true,
  },
  {
    feature: 'Algae-Resistant Shingles (15+ Yr)',
    standard: true,
    pro: true,
    signature: true,
  },
  {
    feature: 'Upgraded Ridge Vent Airflow Balancing',
    standard: false,
    pro: true,
    signature: true,
  },
  {
    feature: 'Workmanship Coverage',
    standard: '5 Years',
    pro: '10 Years',
    signature: '15 Years',
  },
  {
    feature: '4K Drone QA Completion Audit',
    standard: true,
    pro: true,
    signature: true,
  },
];
