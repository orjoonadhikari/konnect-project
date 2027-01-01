import { IMAGES } from './images';

export interface WorkArea {
  name: string;
  detail: string;
  image: string;
}

export const WORK_AREAS: WorkArea[] = [
  {
    name: 'Field Technician & Fiber Splicing',
    detail: 'Splice, test and repair the fiber that keeps customers online.',
    image: IMAGES.fiberSplicing,
  },
  {
    name: 'Underground & Aerial Fiber Deployment',
    detail: 'Lay duct under city streets and string cable between poles.',
    image: IMAGES.undergroundFiber,
  },
  {
    name: 'NOC & Network Monitoring',
    detail: 'Watch the network around the clock and send crews when it needs them.',
    image: IMAGES.nocCenter,
  },
  {
    name: 'Route Survey, GIS & Network Planning',
    detail: 'Survey routes on the ground and map where the next fiber will run.',
    image: IMAGES.heroBackbone,
  },
  {
    name: 'Customer Support & Helpdesk',
    detail: 'Help customers get connected and see their problems through to a fix.',
    image: IMAGES.nocCenter,
  },
  {
    name: 'Operations & Project Management',
    detail: 'Coordinate crews, vehicles and schedules across the provinces.',
    image: IMAGES.undergroundFiber,
  },
  {
    name: 'Enterprise & Technical Support',
    detail: 'Keep business connections and equipment running.',
    image: IMAGES.fiberSplicing,
  },
  {
    name: 'General Interest',
    detail: 'Not sure where you fit? Send your details and tell us through your CV.',
    image: IMAGES.aerialAdss,
  },
];
