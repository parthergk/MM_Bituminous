export const COMPANY = {
  name: 'MM Bituminous Products',
  shortName: 'MM BITUMINOUS',
  trademark: 'MM EMULSION',
  tagline: 'QUALITY BUILDS TOMORROW',
  certifications: 'ISO 9001 Certified & BIS Approved',
  capacity: '100+ MT / Day',
  location: 'Karnal, Haryana',
  address: 'Opposite Chautala Petrol Pump, G.T Road, Garhi Multan, Karnal (HR) – 132114',
  phones: ['+91 98179 76877', '+91 98178 76877'],
  rawPhones: ['9817976877', '9817876877'],
  email: 'mmbitumen@gmail.com',
};

export const PROOF_METRICS = [
  {
    value: '100+',
    unit: 'MT/DAY',
    label: 'Automated daily output',
    note: 'Computerized emulsification plant',
  },
  {
    value: 'IS 8887',
    unit: 'BIS',
    label: 'Standard compliance',
    note: 'Batch-verified to 2017 & 2018 norms',
  },
  {
    value: 'ISO 9001',
    unit: 'CERTIFIED',
    label: 'Quality management',
    note: 'Full in-house analytical QC lab',
  },
  {
    value: '5',
    unit: 'GRADES',
    label: 'Engineered emulsions',
    note: 'PMB, RS-1, SS-1, MS & Cold Mix',
  },
];

export const EMULSION_PRODUCTS = [
  {
    id: 'pmb',
    code: '01',
    name: 'MM PMB Emulsion',
    shortName: 'PMB',
    image: '/images/products/pmb.webp',
    category: 'Polymer Modified Bitumen',
    standard: 'IS 8887:2018',
    tagline: 'Microsurfacing & high-stress expressway surfaces',
    description:
      'Engineered for high-durability surface treatments similar to slurry seals. Incorporates high-grade polymers (SBS + SBR) with a continuous soap matrix via a colloidal high-shear system to maximize adhesive bonds and counter structural slippage.',
    idealFor: [
      'Highway microsurfacing & slurry seals',
      'High-traffic lanes resisting rutting',
      'Crack sealing & waterproofing overlays',
    ],
    keyHighlight: { label: 'Elastic Recovery', value: '50% Min' },
    specs: [
      { property: 'Residue by Evaporation, % Min', requirement: '60' },
      { property: 'Penetration @ 25°C, 0.1 mm / 100g, 5 Sec', requirement: '40 – 100' },
      { property: 'Softening Point, °C Min', requirement: '57' },
      { property: 'Elastic Recovery, % Min', requirement: '50' },
      { property: 'Mix Time, Seconds Min', requirement: '120' },
    ],
  },
  {
    id: 'rs-1',
    code: '02',
    name: 'MM RS-1',
    shortName: 'RS-1',
    image: '/images/products/rs-1.webp',
    category: 'Rapid Setting-1 Emulsion',
    standard: 'IS 8887:2017',
    tagline: 'Fast-breaking tack coat for primed or aged bituminous layers',
    description:
      'A specialized water-based cationic bitumen emulsion with reduced viscosity parameters tailored specifically for fast-breaking tack coat applications across primed or aged bituminous courses.',
    idealFor: [
      'Fast tack coat bonding between asphalt lifts',
      'Primed or aged bituminous pavement layers',
      'Time-critical national highway paving schedules',
    ],
    keyHighlight: { label: 'Avg. Setting Time', value: '~15 Min' },
    specs: [
      { property: 'Residue on 600 Micron IS Sieve, % Max', requirement: '0.05' },
      { property: 'Viscosity @ 50°C (Saybolt Viscometer), Seconds', requirement: '20 – 100' },
      { property: 'Storage Stability after 24 Hours, % Max', requirement: '2' },
      { property: 'Binder Residue by Evaporation, % Min', requirement: '60' },
      { property: 'Average Setting Time, Minutes', requirement: '~15' },
    ],
  },
  {
    id: 'ss-1',
    code: '03',
    name: 'MM SS-1',
    shortName: 'SS-1',
    image: '/images/products/ss-1.webp',
    category: 'Slow Setting-1 Emulsion',
    standard: 'IS 8887:2017',
    tagline: 'Deep capillary penetration prime coat for WMM & WBM bases',
    description:
      'A highly stable, extended-setting oil-in-water emulsion developed to achieve deep structural capillary penetration for prime coat applications across wet-mix macadam (WMM) and water-bound macadam (WBM) base layers.',
    idealFor: [
      'Prime coat on WMM & WBM granular bases',
      'Dust binding & water-proofing porous sub-bases',
      'Longer working-time surface conditioning',
    ],
    keyHighlight: { label: 'Setting Time', value: '< 48 Hrs' },
    specs: [
      { property: 'Residue on 600 Micron IS Sieve, % Max', requirement: '0.05' },
      { property: 'Viscosity @ 25°C (Saybolt Viscometer), Seconds', requirement: '20 – 100' },
      { property: 'Setting Time, Hours', requirement: 'Less than 48 Hours' },
      { property: 'Binder Residue by Evaporation, % Min', requirement: '50' },
      { property: 'Coagulation at Low Temperature', requirement: 'NIL' },
    ],
  },
  {
    id: 'ms',
    code: '04',
    name: 'MM MS',
    shortName: 'MS',
    image: '/images/products/ms.webp',
    category: 'Medium Setting Emulsion',
    standard: 'IS 8887:2017',
    tagline: 'Intermediate break emulsion for premixing & rapid maintenance',
    description:
      'Formulated with intermediate chemical setting breaks, ideal for premixing and surface maintenance applications such as pothole repair work and pre-mix carpets.',
    idealFor: [
      'Pothole patching & emergency road repair',
      'Pre-mix carpet (PMC) surface courses',
      'On-site aggregate premixing with minimal heating',
    ],
    keyHighlight: { label: 'Binder Residue', value: '65% Min' },
    specs: [
      { property: 'Residue on 600 Micron IS Sieve, % Max', requirement: '0.05' },
      { property: 'Viscosity @ 50°C (Saybolt Viscometer), Seconds', requirement: '50 – 300' },
      { property: 'Setting Time, Minutes', requirement: '30' },
      { property: 'Binder Residue by Evaporation, % Min', requirement: '65' },
      { property: 'Coagulation at Low Temperature', requirement: 'NIL' },
    ],
  },
  {
    id: 'cold-mix',
    code: '05',
    name: 'MM Cold Mix',
    shortName: 'Cold Mix',
    image: '/images/products/cold-mix.webp',
    category: 'PMGSY / PWD Cold Asphalt Emulsion',
    standard: 'PMGSY / PWD',
    tagline: 'Emissions-free cold macadam paving even in mountain climates',
    description:
      'Tailored specifically for site conditions and machinery variations under PMGSY/PWD guidelines, facilitating emissions-free cold asphaltic macadam layouts even in extreme mountain environments.',
    idealFor: [
      'PMGSY & PWD rural and hilly-terrain roads',
      'Low-temperature / high-altitude laying',
      'Eco-friendly zero-heating cold mix paving',
    ],
    keyHighlight: { label: 'Binder Residue', value: '63–65%' },
    specs: [
      { property: 'Viscosity by Saybolt Furol @ 25°C, Seconds', requirement: '30 – 150' },
      { property: 'Miscibility with Water', requirement: 'No Coagulation' },
      { property: 'Recovered Residue — Penetration @ 25°C, 0.1 mm', requirement: '60 – 120' },
      { property: 'Recovered Residue — Ductility @ 25°C, cm Min', requirement: '40' },
      { property: 'Binder Residue by Evaporation, % Min', requirement: '63 – 65' },
    ],
  },
];

export const LAB_INSTRUMENTS = [
  {
    id: 'brookfield',
    code: 'QC-01',
    name: 'Brookfield Viscometer DV2T',
    subtitle: 'Digital Thermosel Station',
    parameter: 'Viscosity Evaluation',
    description:
      'Monitors multi-point fluid shear and standard flowing parameters using digital temperature-jacketed cell rings for consistent pumping and spray performance.',
    image: '/images/real-lab/brochure-img-4.jpg',
    tag: 'FLUID SHEAR',
  },
  {
    id: 'tanaka',
    code: 'QC-02',
    name: 'Tanaka ASP-6',
    subtitle: 'Ring-and-Ball Softening Point Analyzer',
    parameter: 'Automated Softening Point',
    description:
      'Pinpoints exact structural softening points automatically to guarantee summer rutting resistance across peak North Indian highway temperatures.',
    image: '/images/real-lab/brochure-img-5.jpg',
    tag: 'THERMAL STABILITY',
  },
  {
    id: 'anton-paar',
    code: 'QC-03',
    name: 'Anton Paar PNR 12',
    subtitle: 'Micro-Penetration Hardness Tester',
    parameter: 'Precision Penetration Testing',
    description:
      'Assesses microscopic depth resistance levels to verify hardness grading and long-term structural flexibility indices on recovered residue.',
    image: '/images/real-lab/brochure-img-6.jpg',
    tag: 'FLEXIBILITY INDEX',
  },
  {
    id: 'scavini',
    code: 'QC-04',
    name: 'Scavini Thermal Ovens',
    subtitle: 'Conditioning & Aging Oven System',
    parameter: 'Aging & Heat Resistance',
    description:
      'Simulates long-term field oxidization behavior under controlled thermal thin-film conditioning cycles to ensure durable road service life.',
    image: '/images/real-lab/brochure-img-7.jpg',
    tag: 'DURABILITY AGING',
  },
];

export const EXECUTION_PILLARS = [
  {
    number: '01',
    title: 'Customer Realization',
    body: 'Deep structural understanding of localized road development environments, aggregate variability, and contractor timelines.',
  },
  {
    number: '02',
    title: 'Absolute Quality Norms',
    body: 'Zero tolerance for standard variation across baseline materials, emulsification processing stages, and final tanker dispatches.',
  },
  {
    number: '03',
    title: 'Continuous R&D',
    body: 'Routine technological upgrades to formulate sustainable, customized chemical solution matrices for modern highways.',
  },
  {
    number: '04',
    title: 'Ecological & Safe Execution',
    body: 'Automated manufacturing operating under clean, energy-efficient, and environmentally safe cold-emulsion parameters.',
  },
];

export const SUPPLY_STEPS = [
  {
    step: '01',
    title: 'Project Spec & Grade Selection',
    detail: 'Share your tender norms (NHAI, PWD, PMGSY), pavement layer, and climate conditions to match the exact IS 8887 grade.',
  },
  {
    step: '02',
    title: 'Automated Emulsification',
    detail: 'Produced inside our computerized Karnal plant delivering 100+ MT/day with calibrated high-shear colloidal milling.',
  },
  {
    step: '03',
    title: 'Batch Lab Certification',
    detail: 'Every lot is tested across Brookfield, Tanaka, Anton Paar, and Scavini stations for zero-deviation compliance.',
  },
  {
    step: '04',
    title: 'Bulk Tanker & Drum Dispatch',
    detail: 'Reliable on-schedule dispatch directly from G.T. Road, Karnal to highway sites across North India.',
  },
];

export const FAQS = [
  {
    id: 'grades',
    question: 'Which bitumen emulsion grades do you manufacture?',
    answer:
      'We manufacture five engineered grades: MM PMB Emulsion (IS 8887:2018), MM RS-1, MM SS-1, MM MS (IS 8887:2017), and MM Cold Mix (PMGSY / PWD), covering expressway microsurfacing, tack and prime coats, premixing, and cold asphalt paving.',
  },
  {
    id: 'testing',
    question: 'How is batch quality verified before dispatch?',
    answer:
      'Every lot is tested in our in-house analytical QC laboratory across Brookfield DV2T, Tanaka ASP-6, Anton Paar PNR 12, and Scavini thermal oven stations, and ships with IS 8887 lab test certificates.',
  },
  {
    id: 'packaging',
    question: 'What packaging and supply formats are available?',
    answer:
      'We dispatch both bulk bitumen tanker loads and 200L steel drums directly from our automated Karnal plant, backed by 100+ MT/day production capacity.',
  },
  {
    id: 'grade-selection',
    question: 'Which grade should I choose for tack coat vs. prime coat?',
    answer:
      'Choose MM RS-1 (~15 min avg. setting time) for fast-breaking tack coats on primed or aged bituminous layers. Choose MM SS-1 (slow setting with deep capillary penetration) for prime coats on WMM and WBM bases.',
  },
  {
    id: 'compliance',
    question: 'Are your emulsions compliant with NHAI, PWD, and PMGSY norms?',
    answer:
      'Yes. MM Bituminous Products is ISO 9001 certified and BIS approved, producing batch-verified emulsions to IS 8887:2017, IS 8887:2018, and PMGSY/PWD tender specifications.',
  },
  {
    id: 'quote',
    question: 'How do I request pricing or schedule a dispatch?',
    answer:
      'Click Request a Quote, call our plant desk on +91 98179 76877 / +91 98178 76877, or email mmbitumen@gmail.com with your required grade, quantity, and site location.',
  },
];
