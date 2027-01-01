import holi from '../assets/optimized/gallery-holi.webp';
import holiPreview from '../assets/optimized/gallery-holi-preview.webp';
import regionalMeetup from '../assets/optimized/gallery-regional-meetup.webp';
import regionalMeetupPreview from '../assets/optimized/gallery-regional-meetup-preview.webp';
import townHall from '../assets/optimized/gallery-town-hall.webp';
import townHallPreview from '../assets/optimized/gallery-town-hall-preview.webp';
import yearEnd from '../assets/optimized/gallery-year-end.webp';
import yearEndPreview from '../assets/optimized/gallery-year-end-preview.webp';

export interface GalleryMoment {
  id: string;
  src: string;
  /** Smaller copy for the card. The full photo loads when it is opened. */
  preview: string;
  title: string;
  category: string;
  description: string;
  alt: string;
}

export const GALLERY_MOMENTS: GalleryMoment[] = [
  {
    id: 'regional-meetup-hotel-seven-star',
    src: regionalMeetup,
    preview: regionalMeetupPreview,
    title: 'Regional Operations Team Meetup',
    category: 'Field Coordination',
    description:
      'Operations managers and regional coordinators gathered outside Hotel Seven Star to align deployment schedules, quality targets, and field support priorities across provinces.',
    alt: 'Konnect Solutions operations team standing together outside Hotel Seven Star',
  },
  {
    id: 'annual-team-conference',
    src: townHall,
    preview: townHallPreview,
    title: 'Nationwide Operations Town Hall',
    category: 'Team Strength',
    description:
      'Field engineers, technical leads, and support teams coming together for operational review, cross-region alignment, and shared milestone recognition.',
    alt: 'Large group of Konnect Solutions team members seated together during an indoor conference session',
  },
  {
    id: 'holi-rooftop-celebration',
    src: holi,
    preview: holiPreview,
    title: 'Holi Celebration at the Terrace',
    category: 'Company Culture',
    description:
      'Our Lalitpur team celebrating the festival of colors together on the rooftop terrace, reflecting the camaraderie and teamwork behind our 24×7 operations.',
    alt: 'Konnect Solutions staff celebrating Holi together on a rooftop terrace overlooking the valley hills',
  },
  {
    id: 'festive-office-frame',
    src: yearEnd,
    preview: yearEndPreview,
    title: 'Year-End Festive Gathering',
    category: 'Workplace Spirit',
    description:
      'Members of our head office support and coordination team sharing a lighthearted moment during our seasonal celebration.',
    alt: 'Konnect Solutions team members smiling behind a decorated festive photo frame',
  },
];
