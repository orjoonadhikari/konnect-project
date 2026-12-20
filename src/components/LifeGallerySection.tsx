import { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2, ImageOff } from 'lucide-react';

interface GalleryMoment {
  id: string;
  src: string;
  title: string;
  category: string;
  description: string;
  alt: string;
}

const GALLERY_MOMENTS: GalleryMoment[] = [
  {
    id: 'regional-meetup-hotel-seven-star',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_2.41.24_PM_0a4fba04.jpeg',
    title: 'Regional Operations Team Meetup',
    category: 'Field Coordination',
    description:
      'Operations managers and regional coordinators gathered outside Hotel Seven Star to align deployment schedules, quality targets, and field support priorities across provinces.',
    alt: 'Konnect Solutions operations team standing together outside Hotel Seven Star',
  },
  {
    id: 'annual-team-conference',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_2.36.53_PM_5ecb3df9.jpeg',
    title: 'Nationwide Operations Town Hall',
    category: 'Team Strength',
    description:
      'Field engineers, technical leads, and support teams coming together for operational review, cross-region alignment, and shared milestone recognition.',
    alt: 'Large group of Konnect Solutions team members seated together during an indoor conference session',
  },
  {
    id: 'holi-rooftop-celebration',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_2.42.26_PM_2c60179e.jpeg',
    title: 'Holi Celebration at the Terrace',
    category: 'Company Culture',
    description:
      'Our Lalitpur team celebrating the festival of colors together on the rooftop terrace, reflecting the camaraderie and teamwork behind our 24×7 operations.',
    alt: 'Konnect Solutions staff celebrating Holi together on a rooftop terrace overlooking the valley hills',
  },
  {
    id: 'festive-office-frame',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_2.41.45_PM_6e36ab19.jpeg',
    title: 'Year-End Festive Gathering',
    category: 'Workplace Spirit',
    description:
      'Members of our head office support and coordination team sharing a lighthearted moment during our seasonal celebration.',
    alt: 'Konnect Solutions team members smiling behind a decorated festive photo frame',
  },
];

function GalleryImage({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-slate-200 dark:bg-slate-900 text-slate-500 dark:text-slate-400 ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="w-8 h-8 mb-2" />
        <span className="text-xs px-4 text-center">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
}

export function LifeGallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeItem = activeIndex !== null ? GALLERY_MOMENTS[activeIndex] : null;

  const close = useCallback(() => setActiveIndex(null), []);
  const prev = useCallback(() => {
    setActiveIndex((idx) =>
      idx === null ? null : (idx - 1 + GALLERY_MOMENTS.length) % GALLERY_MOMENTS.length
    );
  }, []);
  const next = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : (idx + 1) % GALLERY_MOMENTS.length));
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, close, prev, next]);

  return (
    <section
      id="gallery"
      className="py-20 lg:py-28 bg-slate-50 dark:bg-[#070B14] border-t border-slate-200 dark:border-slate-800/70 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-red-600 dark:text-red-400 mb-3">Gallery</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 mb-3">
              People, gatherings, and moments behind Konnect Solutions
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              A glimpse into our nationwide operations meetups, team conferences, and workplace celebrations that keep our teams connected.
            </p>
          </div>
          <p className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap shrink-0">
            {GALLERY_MOMENTS.length} Moments · Click to enlarge
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {GALLERY_MOMENTS.map((item, idx) => (
            <figure
              key={item.id}
              className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] overflow-hidden flex flex-col transition-colors hover:border-slate-400 dark:hover:border-slate-600"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="text-left flex flex-col h-full w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
              >
                <div className="relative overflow-hidden aspect-[4/3] w-full bg-slate-900">
                  <GalleryImage
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-70"
                    aria-hidden="true"
                  />
                  <span className="absolute bottom-4 right-4 inline-flex items-center justify-center w-9 h-9 rounded-full bg-slate-950/85 border border-slate-700 text-slate-100 group-hover:bg-red-600 group-hover:border-red-500 group-hover:text-white transition-colors">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </div>

                <figcaption className="p-6 flex flex-col flex-1">
                  <span className="text-xs font-medium text-blue-600 dark:text-blue-400 mb-2">{item.category}</span>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50 leading-snug mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{item.description}</p>
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/82 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-title"
          onClick={close}
        >
          <div
            className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B1120] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close gallery image"
              className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-slate-950/85 border border-slate-700 text-slate-100 hover:bg-red-600 hover:border-red-500 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative bg-slate-950">
              <GalleryImage
                src={activeItem.src}
                alt={activeItem.alt}
                className="w-full max-h-[68vh] object-contain mx-auto block"
              />
              <button
                type="button"
                onClick={prev}
                aria-label="Previous photo"
                className="absolute left-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-slate-950/85 border border-slate-700 text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next photo"
                className="absolute right-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-slate-950/85 border border-slate-700 text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-7 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="max-w-3xl">
                <p className="text-xs font-medium text-blue-600 dark:text-blue-400 mb-1">{activeItem.category}</p>
                <h3
                  id="gallery-lightbox-title"
                  className="text-xl font-bold text-slate-900 dark:text-slate-50 mb-1.5"
                >
                  {activeItem.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{activeItem.description}</p>
              </div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                {(activeIndex ?? 0) + 1} / {GALLERY_MOMENTS.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
