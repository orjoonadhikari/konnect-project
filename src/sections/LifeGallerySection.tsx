import { Maximize2 } from 'lucide-react';
import { FallbackImage } from '../components/FallbackImage';
import { Lightbox, LightboxArrow } from '../components/Lightbox';
import { GALLERY_MOMENTS } from '../data/gallery';
import { useLightbox } from '../hooks/useLightbox';

export function LifeGallerySection() {
  const { index, open, close, prev, next } = useLightbox(GALLERY_MOMENTS.length);
  const activeItem = index === null ? undefined : GALLERY_MOMENTS[index];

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
                onClick={() => open(idx)}
                className="text-left flex flex-col h-full w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
              >
                <div className="relative overflow-hidden aspect-[4/3] w-full bg-slate-900">
                  <FallbackImage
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
        <Lightbox titleId="gallery-lightbox-title" closeLabel="Close gallery image" onClose={close}>
          <div className="relative bg-slate-950">
            <FallbackImage
              src={activeItem.src}
              alt={activeItem.alt}
              className="w-full max-h-[68vh] object-contain mx-auto block"
            />
            <LightboxArrow
              direction="prev"
              label="Previous photo"
              onClick={prev}
              className="absolute left-4 top-1/2 -translate-y-1/2"
            />
            <LightboxArrow
              direction="next"
              label="Next photo"
              onClick={next}
              className="absolute right-4 top-1/2 -translate-y-1/2"
            />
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
              {(index ?? 0) + 1} / {GALLERY_MOMENTS.length}
            </span>
          </div>
        </Lightbox>
      )}
    </section>
  );
}
