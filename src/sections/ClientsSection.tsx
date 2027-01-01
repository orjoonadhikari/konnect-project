import { CLIENTS } from '../data/company';

export function ClientsSection() {
  return (
    <section className="py-20 lg:py-24 bg-white dark:bg-[#0B1120] border-t border-slate-200 dark:border-slate-800/70 transition-colors">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-medium text-red-600 dark:text-red-400 mb-2">
              Clients &amp; Partners
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Trusted by Nepal&apos;s leading telecom operators, ISPs, and utilities
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Serving telecom, broadband, enterprise, and government infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-t border-l border-slate-200 dark:border-slate-800/90">
          {CLIENTS.map((client) => (
            <div
              key={client.name}
              className="p-6 border-r border-b border-slate-200 dark:border-slate-800/90 bg-slate-50/70 hover:bg-slate-100/80 dark:bg-[#0F172A]/60 dark:hover:bg-[#0F172A] transition-colors flex flex-col justify-between min-h-[112px]"
            >
              <span className="text-base font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                {client.name}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 mt-3">
                {client.sector}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
