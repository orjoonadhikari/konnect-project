import { ADVANTAGE_POINTS, ROADMAP_STEPS } from '../data/company';

export function RoadmapSection() {
  return (
    <section className="py-20 lg:py-24 bg-white dark:bg-[#0B1120] border-t border-slate-200 dark:border-slate-800/70 transition-colors">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-red-600 dark:text-red-400 mb-2">
              Strategic Roadmap
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 mb-4">
              Seven initiatives expanding capability and national reach
            </h2>
            <ol className="space-y-3.5 mt-6">
              {ROADMAP_STEPS.map((item) => (
                <li
                  key={item.step}
                  className="flex items-baseline gap-4 pb-3.5 border-b border-slate-200 dark:border-slate-800/70 last:border-b-0"
                >
                  <span className="text-xs font-mono font-semibold text-blue-700 dark:text-blue-400 tabular-nums shrink-0">
                    {item.step}
                  </span>
                  <span className="text-sm text-slate-800 dark:text-slate-200">{item.title}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-blue-700 dark:text-blue-400 mb-2">
              The Konnect Advantage
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 mb-6">
              Why operators consolidate operations with us
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {ADVANTAGE_POINTS.map((adv) => (
                <div
                  key={adv.title}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0F172A] p-5 transition-colors"
                >
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-1">
                    {adv.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {adv.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
