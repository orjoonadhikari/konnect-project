import { FIBER_SERVICES } from '../data/services';

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="py-20 lg:py-28 bg-white dark:bg-[#0B1120] border-t border-slate-200 dark:border-slate-800/70 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="mb-12">
          <p className="text-sm font-medium text-red-600 dark:text-red-400 mb-3">
            Core Capabilities
          </p>
          <h2 className="text-[clamp(1.5rem,2.45vw,2.05rem)] font-bold tracking-tight leading-tight text-slate-900 dark:text-slate-50 mb-4 text-wrap">
            One accountable partner from route survey to live network maintenance
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Konnect Solutions combines dedicated trenching and aerial rigging crews with certified ISO 9001 quality management and digital operations tracking.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FIBER_SERVICES.map((service) => (
              <article
                key={service.number}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0F172A] p-6 flex flex-col transition-colors"
              >
                <span className="text-xs font-mono font-semibold text-blue-700 dark:text-blue-400 tabular-nums mb-3">
                  {service.number}.
                </span>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50 mb-2 leading-snug">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
                  {service.description}
                </p>
                <ul className="space-y-2 mt-auto pt-4 border-t border-slate-200 dark:border-slate-800/80">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2"
                    >
                      <span
                        className="mt-1.5 w-1 h-1 rounded-full bg-red-600 dark:bg-red-500 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
        </div>
      </div>
    </section>
  );
}
