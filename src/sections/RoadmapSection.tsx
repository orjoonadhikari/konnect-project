import { Section } from '../components/Section';
import { ADVANTAGE_POINTS, ROADMAP_STEPS } from '../data/company';

export function RoadmapSection() {
  return (
    <Section tone="soft" className="py-20 lg:py-28 dark:bg-night">
      <div className="grid lg:grid-cols-12 overflow-hidden rounded-2xl">
        <div className="lg:col-span-5 px-6 py-10 sm:p-12 bg-night-soft dark:bg-[#111C33]">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-balance text-slate-50">
            Seven initiatives expanding capability and national reach
          </h2>
          <ol className="mt-9">
            {ROADMAP_STEPS.map((title, index) => (
              <li key={title} className="group relative flex gap-5 pb-6 last:pb-0">
                {/* Line from this number down to the next */}
                <span
                  className="absolute left-[calc(0.75rem-1px)] top-8 bottom-1 w-0.5 bg-blue-500/60 group-last:hidden"
                  aria-hidden="true"
                />
                <span
                  className="w-6 shrink-0 text-center font-display text-xl font-bold leading-7 text-blue-400 tabular-nums"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <span className="text-base sm:text-[1.0625rem] leading-7 text-slate-100">{title}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:col-span-7 px-6 py-10 sm:p-12 bg-tint dark:bg-night-card">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-balance text-slate-900 dark:text-slate-50">
            Why operators consolidate operations with us
          </h2>
          <ul className="mt-9 grid sm:grid-cols-2 gap-x-9 gap-y-7">
            {ADVANTAGE_POINTS.map((point) => (
              <li key={point.title}>
                <h3 className="text-lg font-semibold leading-snug text-slate-900 dark:text-slate-100">{point.title}</h3>
                <p className="mt-1 text-[0.9375rem] leading-relaxed text-slate-600 dark:text-slate-400">{point.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
