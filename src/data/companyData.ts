export interface ProjectItem {
  id: string;
  title: string;
  category: 'Underground' | 'Aerial' | 'Managed Ops' | 'NOC';
  client: string;
  location: string;
  year: string;
  summary: string;
  scope: string[];
  metrics: { label: string; value: string }[];
  image: string;
  featured?: boolean;
}

export interface ServiceLine {
  number: string;
  title: string;
  description: string;
  items: string[];
}

export interface RegionalHub {
  id: string;
  name: string;
  province: string;
  role: 'Head Office' | 'Main Office' | 'Regional Hub';
  lat: number;
  lng: number;
  address: string;
  capabilities: string[];
  corridorType: 'Head Office' | 'Underground & Aerial' | 'Aerial Backbone' | 'Managed FTTH';
}

export const IMAGES = {
  heroBackbone: '/src/assets/images/hero_fiber_backbone_1797765924584.jpg',
  undergroundFiber: '/src/assets/images/project_underground_fiber_1797765922074.jpg',
  aerialAdss: '/src/assets/images/project_aerial_adss_1797765925788.jpg',
  nocCenter: '/src/assets/images/project_noc_center_1797765925383.jpg',
  fiberSplicing: '/src/assets/images/project_fiber_splicing_1797765926619.jpg',
  ceoPortrait: '/src/assets/images/ceo_santosh_mishra_1797765925100.jpg',
  coreTeam: '/assets/aistudio/core-team-corrected.jpg',
};

export const COMPANY_INFO = {
  name: 'Konnect Solutions Pvt. Ltd.',
  shortName: 'Konnect Solutions',
  founded: 2022,
  tagline: "Nepal's Trusted Partner for Telecom, Fiber, ISP & Enterprise Managed Services",
  address: 'Damkal Marg, Dhobighat-3, Lalitpur, Nepal',
  addressShort: 'Damkal Marg-03, Dhobighat, Lalitpur',
  phones: ['+977 9801064423', '+977 9851164423'],
  email: 'info@konnectsolution.com.np',
  website: 'www.konnectsolution.com.np',
  vision:
    "To become Nepal's most trusted and technologically advanced managed services and field operations partner, enabling seamless connectivity and infrastructure development throughout the nation.",
  missionIntro:
    'World-class field operations, telecom infrastructure and managed services delivered through:',
  missionPillars: [
    'Skilled manpower',
    'Technology-driven operations',
    'Quality management systems',
    'Nationwide delivery capability',
    'Continuous improvement',
  ],
  ceo: {
    name: 'Santosh Kumar Mishra',
    role: 'Chief Executive Officer',
    bio: "A visionary leader with extensive experience in Nepal's ICT, telecom, and infrastructure sectors, focused on delivering operational excellence, sustainable growth, and customer-centric solutions.",
    message:
      'Since 2022, our focus has remained consistent: build durable fiber infrastructure, maintain disciplined ISO 9001 execution across every province, and give telecom operators, ISPs, and utilities one accountable partner they can rely on 24 hours a day.',
  },
};

export const HERO_METRICS = [
  { value: '15,000+', unit: 'km', label: 'Fiber network delivered' },
  { value: '1,044+', unit: '', label: 'Employees nationwide' },
  { value: '75+', unit: 'cities', label: 'Across all 7 provinces' },
  { value: '300K+', unit: '', label: 'Customers supported' },
];

export const INFRASTRUCTURE_RESOURCES = [
  { value: '870+', label: 'Field technicians & engineers' },
  { value: '55+', label: 'Regional & sub-offices' },
  { value: '85+', label: 'Operational vehicles & fleet' },
  { value: '140+', label: 'Fusion splicing machines' },
  { value: '60', label: 'OTDR testing units' },
  { value: '258', label: 'Optical power meters' },
  { value: '65', label: 'Visual fault locators (VFL)' },
  { value: '24×7', label: 'NOC & mobile generator support' },
];

export const FIBER_SERVICES: ServiceLine[] = [
  {
    number: '01',
    title: 'Underground Fiber Infrastructure',
    description:
      'High-reliability ducted trenching, HDPE conduit laying, manhole vaults, and RMU utility integration built for dense urban corridors.',
    items: [
      'HDPE duct trenching & reinstatement',
      'Fiber vault & manhole engineering',
      'NEA underground fiber & RMU rollout',
      'As-built GIS route documentation',
    ],
  },
  {
    number: '02',
    title: 'Aerial ADSS Fiber Deployment',
    description:
      'Rapid-deployment all-dielectric self-supporting (ADSS) backbones and distribution rings across highway and regional utility poles.',
    items: [
      'Aerial ADSS backbone stringing',
      'ODN & splitter cabinet mounting',
      'High-density splice closure sealing',
      'Telecom tower & feeder integration',
    ],
  },
  {
    number: '03',
    title: 'FTTH Rollout & Commissioning',
    description:
      'End-to-end delivery from optical route survey and capacity planning to active equipment installation and customer premise activation.',
    items: [
      'Route survey & network design',
      'Precision fusion splicing & OTDR certification',
      'Active equipment & power systems',
      'Enterprise connectivity commissioning',
    ],
  },
  {
    number: '04',
    title: 'Managed Field Ops & 24×7 NOC',
    description:
      'Single-contract operational continuity backed by ISO 9001 quality workflows, digital work orders, and rapid regional dispatch.',
    items: [
      'First line, preventive & corrective maintenance',
      '24×7 NOC monitoring & incident dispatch',
      'Customer helpdesk & SLA escalation',
      'Remote diagnostics & KPI reporting',
    ],
  },
];

export const TECH_CAPABILITIES = [
  'Workforce management',
  'Ticket tracking systems',
  'Service monitoring',
  'KPI dashboards',
  'Asset tracking',
  'Project reporting',
  'Digital work orders',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ftth-managed-2024',
    title: 'Nationwide FTTH Managed Service Program',
    category: 'Managed Ops',
    client: 'National ISP Partner',
    location: '45 Branch Offices across Nepal',
    year: '2024 – Present',
    summary:
      'Flagship end-to-end managed service contract signed in January 2024, unifying field maintenance, fault restoration, customer support, and network expansion under one accountable SLA framework.',
    scope: [
      'Preventive & corrective fiber maintenance',
      'Last-mile FTTH installation & troubleshooting',
      'Work order dispatch & SLA tracking',
      'Dedicated regional spares & fleet staging',
    ],
    metrics: [
      { label: 'Fiber Network', value: '15,000 km' },
      { label: 'Customer Base', value: '300K+' },
      { label: 'Field Staff', value: '900+' },
      { label: 'Branch Offices', value: '45' },
    ],
    image: IMAGES.fiberSplicing,
    featured: true,
  },
  {
    id: 'nea-underground-rmu',
    title: 'NEA Underground Fiber & RMU Deployment',
    category: 'Underground',
    client: 'Nepal Electricity Authority (NEA)',
    location: 'Kathmandu & Lalitpur Urban Corridors',
    year: '2023 – 2026',
    summary:
      'Turnkey underground HDPE ducting, fiber pulling, vault termination, and Ring Main Unit (RMU) communication fiber integration executed in coordination with TATA and L&T utility infrastructure packages.',
    scope: [
      'Urban trenching & HDPE conduit laying',
      'NEA-TATA underground fiber corridor',
      'NEA-L&T underground fiber & RMU integration',
      'OTDR acceptance testing & GIS mapping',
    ],
    metrics: [
      { label: 'Methodology', value: 'Underground' },
      { label: 'Packages', value: 'TATA & L&T' },
      { label: 'Standard', value: 'ISO 9001' },
      { label: 'Documentation', value: 'GIS As-Built' },
    ],
    image: IMAGES.undergroundFiber,
    featured: true,
  },
  {
    id: 'aerial-adss-rollout',
    title: 'Nationwide Aerial ADSS Fiber Rollout',
    category: 'Aerial',
    client: 'Telecom & ISP Consortium',
    location: '75+ Cities · All 7 Provinces',
    year: '2022 – Present',
    summary:
      'High-speed deployment of all-dielectric self-supporting (ADSS) aerial fiber corridors connecting urban exchanges with provincial districts and difficult mountainous terrain.',
    scope: [
      'Pole-route structural survey & span tensioning',
      'Aerial ADSS cable stringing & hardware',
      'Weatherproof splice closure installation',
      'Power-meter & VFL continuity verification',
    ],
    metrics: [
      { label: 'Splicing Fleet', value: '140+ Units' },
      { label: 'OTDR Units', value: '60' },
      { label: 'Coverage', value: '7 Provinces' },
      { label: 'Response Fleet', value: '85+ Vehicles' },
    ],
    image: IMAGES.aerialAdss,
  },
  {
    id: 'ntc-backbone-maintenance',
    title: 'NTC Backbone Fiber Maintenance',
    category: 'Aerial',
    client: 'Nepal Telecom (NTC)',
    location: 'National Backbone Corridors',
    year: 'Ongoing',
    summary:
      'Continuous preventive patrol, emergency cut restoration, splice reinforcement, and attenuation optimization supporting mission-critical national telecom backbone links.',
    scope: [
      '24×7 emergency backbone restoration',
      'Scheduled route inspection & sag correction',
      'Core re-splicing & closure refurbishment',
      'Attenuation audit & fault localization',
    ],
    metrics: [
      { label: 'Availability', value: '24×7 Dispatch' },
      { label: 'Support Scope', value: 'Backbone' },
      { label: 'Power Meters', value: '258' },
      { label: 'VFL Devices', value: '65' },
    ],
    image: IMAGES.heroBackbone,
  },
  {
    id: 'ncell-enterprise-amc',
    title: 'Centralized NOC & Enterprise AMC Delivery',
    category: 'NOC',
    client: 'Ncell & Enterprise Partners',
    location: 'Dhobighat-3, Lalitpur Head Office',
    year: '2023 – Present',
    summary:
      'Round-the-clock monitoring, incident correlation, automated ticketing, and rapid field escalation powering enterprise annual maintenance contracts and corporate connectivity.',
    scope: [
      '24×7 Network Operations Center monitoring',
      'Incident management & SLA governance',
      'Remote troubleshooting & diagnostics',
      'Field technical dispatch & reporting',
    ],
    metrics: [
      { label: 'Operations', value: '24×7×365' },
      { label: 'Service Model', value: 'Enterprise AMC' },
      { label: 'Dispatch Base', value: 'Lalitpur Head Office' },
      { label: 'Quality QMS', value: 'ISO 9001' },
    ],
    image: IMAGES.nocCenter,
  },
];

export const CORE_VALUES = [
  {
    number: '01',
    title: 'Customer First',
    description: 'We prioritize customer success and operational uptime in every engagement.',
  },
  {
    number: '02',
    title: 'Integrity',
    description: 'We operate with complete transparency, auditable standards, and accountability.',
  },
  {
    number: '03',
    title: 'Excellence',
    description: 'We pursue disciplined ISO 9001 operational and field service excellence.',
  },
  {
    number: '04',
    title: 'Innovation',
    description: 'We improve continuously through GIS engineering, tracking, and automation.',
  },
  {
    number: '05',
    title: 'Safety',
    description: 'We enforce safe working practices across trenches, towers, and live utility lines.',
  },
  {
    number: '06',
    title: 'Teamwork',
    description: 'Over 1,044 specialists coordinate seamlessly to sustain nationwide networks.',
  },
];

export const CLIENTS = [
  { name: 'Nepal Telecom', sector: 'Telecom Operator' },
  { name: 'Ncell', sector: 'Telecom Operator' },
  { name: 'WorldLink', sector: 'ISP' },
  { name: 'Vianet', sector: 'ISP' },
  { name: 'Subisu', sector: 'ISP' },
  { name: 'DishHome', sector: 'ISP & Media' },
  { name: 'CGNET', sector: 'ISP' },
  { name: 'Nepal Electricity Authority', sector: 'Utility Infrastructure' },
  { name: 'Huawei', sector: 'Technology Partner' },
  { name: 'ZTE', sector: 'Technology Partner' },
];

export const ROADMAP_STEPS = [
  { step: '01', title: 'Expand managed service portfolio' },
  { step: '02', title: 'Increase automation & digitalization' },
  { step: '03', title: 'Strengthen enterprise services' },
  { step: '04', title: 'Grow utility infrastructure business' },
  { step: '05', title: 'Enhance nationwide service coverage' },
  { step: '06', title: 'Invest in employee development' },
  { step: '07', title: 'Implement advanced operational systems' },
];

export const ADVANTAGE_POINTS = [
  { title: 'Nationwide delivery', detail: '75+ cities across all 7 provinces' },
  { title: 'ISO certified quality', detail: 'Auditable ISO 9001 standardized processes' },
  { title: 'Skilled workforce', detail: '1,044+ employees, 870+ field technicians' },
  { title: 'Telecom & fiber expertise', detail: 'FTTH, ODN, underground & aerial ADSS' },
  { title: 'Large-scale experience', detail: '300K+ customers, 15,000+ km fiber' },
  { title: '24×7 support operations', detail: 'NOC monitoring & mobile generator fleet' },
  { title: 'Strong financial growth', detail: 'Sustained national expansion since 2022' },
  { title: 'Technology-driven ops', detail: 'Digital work orders & live KPI dashboards' },
];

/**
 * Headquarters & regional presence cities drawn directly from the company profile (Slide 8).
 * HQ location is centered on Damkal Marg, Dhobighat-3, Lalitpur, Nepal and optionally refined
 * at runtime via Google Maps Places API when the user opens the locator control.
 */
export const REGIONAL_HUBS: RegionalHub[] = [
  {
    id: 'hq-lalitpur',
    name: 'Lalitpur Head Office (Dhobighat-3)',
    province: 'Bagmati Province',
    role: 'Head Office',
    lat: 27.674971363110743,
    lng: 85.30398949838124,
    address: 'Damkal Marg, Dhobighat-3, Lalitpur, Nepal',
    capabilities: [
      'Corporate Head Office',
      '24×7 Central NOC',
      'Underground & RMU Command',
      'Enterprise AMC Hub',
    ],
    corridorType: 'Head Office',
  },
  {
    id: 'kathmandu',
    name: 'Kathmandu Valley',
    province: 'Bagmati Province',
    role: 'Main Office',
    lat: 27.7172,
    lng: 85.324,
    address: 'Kathmandu Metropolitan Corridor',
    capabilities: ['Underground Fiber', 'Aerial ADSS', 'FTTH Operations'],
    corridorType: 'Underground & Aerial',
  },
  {
    id: 'pokhara',
    name: 'Pokhara',
    province: 'Gandaki Province',
    role: 'Main Office',
    lat: 28.2096,
    lng: 83.9856,
    address: 'Gandaki Regional Hub, Pokhara',
    capabilities: ['Aerial Backbone', 'FTTH Maintenance', 'Emergency Dispatch'],
    corridorType: 'Managed FTTH',
  },
  {
    id: 'bharatpur',
    name: 'Bharatpur',
    province: 'Bagmati Province',
    role: 'Regional Hub',
    lat: 27.6833,
    lng: 84.4333,
    address: 'Chitwan Central Corridor, Bharatpur',
    capabilities: ['Backbone Transit', 'Aerial ADSS', 'Fiber Splicing'],
    corridorType: 'Aerial Backbone',
  },
  {
    id: 'hetauda',
    name: 'Hetauda',
    province: 'Bagmati Province',
    role: 'Regional Hub',
    lat: 27.4287,
    lng: 85.0322,
    address: 'Makwanpur Utility Corridor, Hetauda',
    capabilities: ['Underground Ducting', 'Power & Generator Support'],
    corridorType: 'Underground & Aerial',
  },
  {
    id: 'birgunj',
    name: 'Birgunj',
    province: 'Madhesh Province',
    role: 'Main Office',
    lat: 27.0104,
    lng: 84.8774,
    address: 'Industrial Border Corridor, Birgunj',
    capabilities: ['Enterprise Connectivity', 'Backbone Maintenance'],
    corridorType: 'Underground & Aerial',
  },
  {
    id: 'janakpur',
    name: 'Janakpur',
    province: 'Madhesh Province',
    role: 'Regional Hub',
    lat: 26.7288,
    lng: 85.9263,
    address: 'Madhesh Regional Office, Janakpur',
    capabilities: ['FTTH Rollout', 'ODN Deployment'],
    corridorType: 'Managed FTTH',
  },
  {
    id: 'biratnagar',
    name: 'Biratnagar',
    province: 'Koshi Province',
    role: 'Main Office',
    lat: 26.4525,
    lng: 87.2718,
    address: 'Eastern Regional Office, Biratnagar',
    capabilities: ['Backbone Fiber', 'Managed Field Ops', 'FTTH'],
    corridorType: 'Underground & Aerial',
  },
  {
    id: 'dharan',
    name: 'Dharan',
    province: 'Koshi Province',
    role: 'Regional Hub',
    lat: 26.8065,
    lng: 87.2846,
    address: 'Eastern Foothills Hub, Dharan',
    capabilities: ['Aerial ADSS', 'Preventive Maintenance'],
    corridorType: 'Aerial Backbone',
  },
  {
    id: 'butwal',
    name: 'Butwal',
    province: 'Lumbini Province',
    role: 'Main Office',
    lat: 27.7006,
    lng: 83.4484,
    address: 'Lumbini Operations Office, Butwal',
    capabilities: ['Aerial Backbone', 'Underground Fiber', 'FTTH'],
    corridorType: 'Underground & Aerial',
  },
  {
    id: 'nepalgunj',
    name: 'Nepalgunj',
    province: 'Lumbini Province',
    role: 'Main Office',
    lat: 28.05,
    lng: 81.6167,
    address: 'Mid-Western Dispatch Hub, Nepalgunj',
    capabilities: ['Emergency Restoration', 'Regional Fiber Ops'],
    corridorType: 'Managed FTTH',
  },
  {
    id: 'dhangadhi',
    name: 'Dhangadhi',
    province: 'Sudurpashchim Province',
    role: 'Main Office',
    lat: 28.6989,
    lng: 80.5897,
    address: 'Far-Western Regional Office, Dhangadhi',
    capabilities: ['Backbone Maintenance', 'FTTH Rollout', 'Power Support'],
    corridorType: 'Aerial Backbone',
  },
];
