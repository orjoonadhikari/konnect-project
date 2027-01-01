export interface ServiceLine {
  number: string;
  title: string;
  description: string;
  items: string[];
}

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
