import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FallbackImage } from '../components/FallbackImage';
import { Lightbox, LightboxArrow } from '../components/Lightbox';
import { PROJECTS } from '../data/projects';
import { useLightbox } from '../hooks/useLightbox';

const CATEGORIES = ['All', 'Underground', 'Aerial', 'Managed Ops', 'NOC'] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

export function ProjectGallery() {
  const [filter, setFilter] = useState<CategoryFilter>('All');

  const visibleProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((project) => project.category === filter);

  const { index, open, close, prev, next } = useLightbox(visibleProjects.length);
  const activeProject = index === null ? undefined : visibleProjects[index];

  return (
    <section
      id="projects"
      className="py-20 lg:py-28 bg-slate-100 dark:bg-[#0B1120] border-t border-slate-200 dark:border-slate-800/70 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-red-600 dark:text-red-400 mb-3">Project Gallery</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Proven execution across Nepal&apos;s backbone, utility, and last-mile networks
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label="Filter projects by deployment type"
          >
            {CATEGORIES.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(category);
                    close();
                  }}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    active
                      ? 'bg-red-600 text-white'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {visibleProjects.map((project, idx) => {
            const isHeroSpan = filter === 'All' && idx < 2;
            return (
              <article
                key={project.id}
                className={`group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] overflow-hidden flex flex-col transition-colors hover:border-slate-400 dark:hover:border-slate-600 ${
                  isHeroSpan ? 'lg:col-span-3' : 'lg:col-span-2'
                }`}
              >
                <button
                  type="button"
                  onClick={() => open(idx)}
                  className="text-left flex flex-col h-full w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
                >
                  <div className="relative overflow-hidden aspect-[4/3] w-full bg-slate-900">
                    <FallbackImage
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-70"
                      aria-hidden="true"
                    />
                    <span className="absolute bottom-4 right-4 inline-flex items-center justify-center w-9 h-9 rounded-full bg-slate-950/85 border border-slate-700 text-slate-100 group-hover:bg-red-600 group-hover:border-red-500 group-hover:text-white transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400 mb-3">
                      <span className="text-blue-600 dark:text-blue-400 font-medium">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{project.year}</span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-50 leading-snug mb-2.5 group-hover:text-slate-950 dark:group-hover:text-white transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed flex-1">
                      {project.summary}
                    </p>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeProject && (
        <Lightbox titleId="lightbox-title" closeLabel="Close project detail" onClose={close}>
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 relative bg-slate-950 min-h-[280px]">
              <FallbackImage
                src={activeProject.image}
                alt={activeProject.title}
                className="w-full h-full object-cover aspect-[4/3] lg:aspect-auto lg:min-h-[480px]"
              />
              {visibleProjects.length > 1 && (
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                  <LightboxArrow direction="prev" label="Previous project" onClick={prev} className="pointer-events-auto" />
                  <LightboxArrow direction="next" label="Next project" onClick={next} className="pointer-events-auto" />
                </div>
              )}
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400 mb-3">
                  <span className="text-red-600 dark:text-red-400 font-semibold">{activeProject.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProject.year}</span>
                </div>

                <h3
                  id="lightbox-title"
                  className="text-2xl font-bold text-slate-900 dark:text-slate-50 leading-tight mb-2"
                >
                  {activeProject.title}
                </h3>

                <p className="text-sm text-blue-600 dark:text-blue-400 mb-5">
                  {activeProject.location}
                </p>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  {activeProject.summary}
                </p>

                <div className="mb-6">
                  <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">Scope of Work</h4>
                  <ul className="space-y-2">
                    {activeProject.scope.map((item) => (
                      <li key={item} className="text-sm text-slate-700 dark:text-slate-200 flex items-start gap-2.5">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-red-600 dark:bg-red-500 shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-5 border-t border-slate-200 dark:border-slate-800">
                {activeProject.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="text-lg font-semibold text-slate-900 dark:text-white font-mono tabular-nums">
                      {m.value}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Lightbox>
      )}
    </section>
  );
}
