import { ArrowRight } from 'lucide-react';
import { CountUp } from '../components/CountUp';
import { FallbackImage } from '../components/FallbackImage';
import { HERO_METRICS } from '../data/company';
import { IMAGES } from '../data/images';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-slate-50 dark:bg-[#070B14] transition-colors">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-8 pb-12 lg:pt-10 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="self-start mb-4 rounded-md overflow-hidden ring-1 ring-slate-200/90 dark:ring-slate-700/80 shadow-xs bg-white">
              <img
                src="/assets/aistudio/image_74dd15a1.png"
                alt="ISO 9001:2015 Certified Company"
                width={160}
                height={43}
                className="block w-[160px] h-[43px] object-contain"
              />
            </div>
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-blue-700 dark:text-blue-400 mb-4">
              TELECOM INFRASTRUCTURE · NEPAL
            </p>
            <h1 className="text-[clamp(2.25rem,4.2vw,3.75rem)] font-bold tracking-tight leading-[1.08] text-slate-900 dark:text-slate-50 mb-6">
              Infrastructure that keeps people connected.
            </h1>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl mb-8">
              End-to-end telecom infrastructure, FTTH deployment, and 24×7 managed field operations for ISPs, telecom operators, enterprises, and government utilities.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#coverage-map"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-red-600 hover:bg-red-500 active:bg-red-700 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-[#070B14]"
              >
                Explore Service Map
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 hover:text-slate-950 bg-white hover:bg-slate-100 border border-slate-300 dark:text-slate-200 dark:hover:text-white dark:bg-slate-900 dark:hover:bg-slate-800 dark:border-slate-700 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                View Project Gallery
              </a>
            </div>
            <p className="mt-8 text-xs text-slate-500 dark:text-slate-400 tracking-[0.02em]">
              Survey · Planning · Design · Deployment · Operations · Supply
            </p>
          </div>

          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950 min-h-[280px] lg:min-h-[440px] shadow-md dark:shadow-none">
            <FallbackImage
              src={IMAGES.heroBackbone}
                    loading="eager"
                    fetchPriority="high"
              alt="Telecom fiber optic backbone tower overlooking the Kathmandu and Lalitpur valley at twilight"
              className="w-full h-full object-cover aspect-[16/9] lg:aspect-auto lg:h-full"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#070B14]/85 via-transparent to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-5 left-5 right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-2 text-slate-200">
              <div>
                <p className="text-xs font-medium text-slate-300">Nationwide Operations</p>
                <p className="text-sm font-semibold text-white">Established 2022 · All 7 Provinces</p>
              </div>
              <p className="text-xs font-mono text-slate-300 tabular-nums">
                Lalitpur Head Office · 24×7 Dispatch
              </p>
            </div>
          </div>
        </div>

        {/* Full-width 5-column KPI strip below hero split */}
        <div className="mt-14 pt-10 border-t border-slate-200 dark:border-slate-800/90 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label}>
              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-50 font-mono tabular-nums tracking-tight">
                  <CountUp value={metric.value} />
                </span>
                {metric.unit && (
                  <span className="text-sm font-medium text-blue-700 dark:text-blue-400">
                    {metric.unit}
                  </span>
                )}
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
