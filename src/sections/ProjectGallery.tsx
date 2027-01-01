import { ChevronDown } from 'lucide-react';
import { FallbackImage } from '../components/FallbackImage';
import { Section, SectionLabel } from '../components/Section';
import { PROJECTS, type ProjectItem } from '../data/projects';

export function ProjectGallery() {
  return (
    <Section id="projects" tone="tint" className="py-20 lg:py-28 dark:bg-night-soft">
      <div className="max-w-3xl mb-12 lg:mb-16">
        <SectionLabel>Project Gallery</SectionLabel>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          Proven execution across Nepal&apos;s backbone, utility, and last-mile networks
        </h2>
      </div>

      <ol className="space-y-14 lg:space-y-24">
        {PROJECTS.map((project, index) => {
          const photoOnRight = index % 2 === 1;
          return (
            <li key={project.id}>
              <ProjectStory project={project} photoOnRight={photoOnRight} />
            </li>
          );
        })}
      </ol>

      <div className="mt-16 lg:mt-20 pt-8 border-t border-slate-300 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <p className="text-xl font-display font-semibold text-slate-900 dark:text-slate-50 text-balance">
          Planning a network project of your own?
        </p>
        <a
          href="#contact"
          className="self-start sm:self-auto shrink-0 px-6 py-3 text-sm font-semibold text-white bg-red-600 hover:bg-red-500 active:bg-red-700 rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
        >
          Tell us about it
        </a>
      </div>
    </Section>
  );
}

function ProjectStory({ project, photoOnRight }: { project: ProjectItem; photoOnRight: boolean }) {
  return (
    <article className="grid lg:grid-cols-2 gap-x-14 gap-y-6 items-center">
      {/* Stretches with an opened list, so the photo stays as tall as the text */}
      <FallbackImage
        src={project.image}
        alt=""
        className={`w-full aspect-[3/2] lg:self-stretch object-cover rounded-xl bg-slate-900 ${photoOnRight ? 'lg:order-2' : ''}`}
      />

      <div>
        <h3 className="text-2xl lg:text-[1.75rem] font-bold tracking-tight leading-tight text-slate-900 dark:text-slate-50">
          {project.title}
        </h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          {project.location}, {project.year}
        </p>
        <p className="mt-4 text-base text-slate-700 dark:text-slate-300 leading-relaxed">{project.summary}</p>

        <dl className="mt-6 grid grid-cols-2 gap-x-8 gap-y-4">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="flex flex-col-reverse justify-end">
              <dt className="text-sm text-slate-600 dark:text-slate-400">{metric.label}</dt>
              <dd className="text-lg font-semibold leading-snug text-slate-900 dark:text-white">{metric.value}</dd>
            </div>
          ))}
        </dl>

        <details className="group mt-5 border-t border-slate-300 dark:border-slate-800">
          <summary className="flex items-center justify-between gap-4 min-h-12 text-sm font-semibold text-slate-900 dark:text-slate-100 hover:text-blue-700 dark:hover:text-blue-400 cursor-pointer list-none [&::-webkit-details-marker]:hidden rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500">
            What the work covers
            <ChevronDown className="w-5 h-5 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none" />
          </summary>
          <ul className="pb-2 space-y-1.5 list-disc pl-5 marker:text-red-600 dark:marker:text-red-500 text-sm text-slate-700 dark:text-slate-300">
            {project.scope.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </details>
      </div>
    </article>
  );
}
