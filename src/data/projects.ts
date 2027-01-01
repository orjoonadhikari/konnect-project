import { IMAGES } from './images';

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

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ftth-managed-2024',
    title: 'Nationwide FTTH Managed Service Program',
    category: 'Managed Ops',
    client: '',
    location: '45 Branch Offices across Nepal',
    year: '2024 – Present',
    summary:
      'Flagship end-to-end managed service program unifying field maintenance, fault restoration, customer support, and network expansion under one accountable SLA framework.',
    scope: [
      'Preventive & corrective fiber maintenance',
      'Last-mile FTTH installation & troubleshooting',
      'Work order dispatch & SLA tracking',
      'Dedicated regional spares & fleet staging',
    ],
    metrics: [
      { label: 'Fiber Network', value: '25,000+ km' },
      { label: 'Customer Base', value: '300K+' },
      { label: 'Field Staff', value: '900+' },
      { label: 'Branch Offices', value: '45' },
    ],
    image: IMAGES.fiberSplicing,
    featured: true,
  },
  {
    id: 'nea-underground-rmu',
    title: 'Underground Fiber & RMU Deployment',
    category: 'Underground',
    client: '',
    location: 'Kathmandu & Lalitpur Urban Corridors',
    year: '2023 – Present',
    summary:
      'Turnkey underground HDPE ducting, fiber pulling, vault termination, and Ring Main Unit (RMU) communication fiber integration executed across major urban utility infrastructure packages.',
    scope: [
      'Urban trenching & HDPE conduit laying',
      'Underground backbone fiber corridor rollout',
      'Underground fiber & RMU integration',
      'OTDR acceptance testing & GIS mapping',
    ],
    metrics: [
      { label: 'Methodology', value: 'Underground' },
      { label: 'Scope', value: 'Turnkey RMU' },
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
    client: '',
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
      { label: 'Response Fleet', value: '105+ Vehicles' },
    ],
    image: IMAGES.aerialAdss,
  },
  {
    id: 'ntc-backbone-maintenance',
    title: 'National Backbone Fiber Maintenance',
    category: 'Aerial',
    client: '',
    location: 'National Backbone Corridors',
    year: '2022 – Present',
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
    client: '',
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
