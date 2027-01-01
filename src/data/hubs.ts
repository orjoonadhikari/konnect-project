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

/**
 * Head office & regional presence cities drawn directly from the company profile (Slide 8).
 * Head office location is centered on Damkal Marg, Dhobighat-3, Lalitpur, Nepal.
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
