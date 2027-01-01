import { Check } from 'lucide-react';
import { FallbackImage } from '../components/FallbackImage';
import { COMPANY_INFO, CORE_VALUES } from '../data/company';
import { IMAGES } from '../data/images';

export function LeadershipSection() {
  return (
    <section
      id="leadership"
      className="py-20 lg:py-28 bg-slate-50 dark:bg-[#070B14] border-t border-slate-200 dark:border-slate-800/70 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* CEO Feature Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center mb-20">
          <div className="lg:col-span-4">
            <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-200 dark:bg-slate-950 aspect-[3/4] max-w-sm mx-auto lg:max-w-none shadow-sm dark:shadow-none">
              <FallbackImage
                src={IMAGES.ceoPortrait}
                alt={`${COMPANY_INFO.ceo.name}, ${COMPANY_INFO.ceo.role}`}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
          <div className="lg:col-span-8">
            <p className="text-sm font-medium text-red-600 dark:text-red-400 mb-3">
              Executive Leadership
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 mb-1">
              {COMPANY_INFO.ceo.name}
            </h2>
            <p className="text-base text-blue-700 dark:text-blue-400 font-medium mb-6">
              {COMPANY_INFO.ceo.role}
            </p>
            <p className="text-base sm:text-lg text-slate-800 dark:text-slate-200 leading-relaxed mb-5 max-w-2xl">
              &ldquo;{COMPANY_INFO.ceo.message}&rdquo;
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mb-10">
              {COMPANY_INFO.ceo.bio}
            </p>

            {/* Vision & Mission */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-slate-200 dark:border-slate-800">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-2">
                  Our Vision
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {COMPANY_INFO.vision}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-2">
                  Our Mission
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                  {COMPANY_INFO.missionIntro}
                </p>
                <ul className="space-y-1.5">
                  {COMPANY_INFO.missionPillars.map((pillar) => (
                    <li
                      key={pillar}
                      className="text-sm text-slate-700 dark:text-slate-300 flex items-center gap-2"
                    >
                      <Check className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400 shrink-0" />
                      <span>{pillar}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Core Team */}
        <div className="mt-16 pt-14 border-t border-slate-200 dark:border-slate-800/80">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-3xl">
              <p className="text-sm font-medium text-red-600 dark:text-red-400 mb-2">Core Team</p>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 mb-3">
                Hands-on leadership behind every corridor and splice
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                Led by seasoned telecom, fiber, and operations specialists uniting 1,044+ professionals and 870+ field technicians across all seven provinces. Together, our regional managers, NOC engineers, and rapid-response crews uphold ISO 9001 quality and 24×7 reliability nationwide.
              </p>
            </div>
            <p className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap shrink-0">
              1,044+ Staff · 870+ Field Technicians
            </p>
          </div>

          <figure className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-sm dark:shadow-none">
            <FallbackImage
              src={IMAGES.coreTeam}
              alt="Konnect Solutions Pvt. Ltd. core operations and field leadership team"
              className="w-full h-auto max-h-[620px] object-cover object-top"
            />
            <figcaption className="px-5 py-3.5 bg-white dark:bg-[#0F172A] border-t border-slate-200 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs text-slate-600 dark:text-slate-400">
              <span>Konnect Solutions Core Leadership &amp; Operations Team</span>
              <span className="font-mono tabular-nums text-slate-500">
                Bagmati · Koshi · Madhesh · Gandaki · Lumbini · Karnali · Sudurpashchim
              </span>
            </figcaption>
          </figure>
        </div>

        {/* Core Values */}
        <div className="mt-16 pt-14 border-t border-slate-200 dark:border-slate-800/80">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-medium text-blue-700 dark:text-blue-400 mb-2">
              Core Values
            </p>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Six principles guiding every field deployment
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {CORE_VALUES.map((val) => (
              <div
                key={val.number}
                className="border-t border-slate-200 dark:border-slate-800 pt-5"
              >
                <span className="text-xs font-mono text-red-600 dark:text-red-400 tabular-nums">
                  {val.number}.
                </span>
                <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-50 mt-2 mb-2">
                  {val.title}
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
