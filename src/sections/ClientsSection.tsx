import { Section } from '../components/Section';
import { CLIENTS } from '../data/company';

export function ClientsSection() {
  return (
    <Section tone="navy" className="py-20 lg:py-24 dark:bg-night-soft">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-sm font-medium text-red-400 mb-2">
            Clients &amp; Partners
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-50">
            Trusted by Nepal&apos;s leading telecom operators, ISPs, and utilities
          </h2>
        </div>
        <p className="text-sm text-slate-300 dark:text-slate-400">
          Serving telecom, broadband, enterprise, and government infrastructure.
        </p>
      </div>

      <ul className="lg:columns-2 gap-x-16">
        {CLIENTS.map((client) => (
          <li
            key={client.name}
            className="break-inside-avoid flex items-baseline justify-between gap-4 py-5 border-b border-slate-700"
          >
            <span className="font-display text-lg sm:text-2xl font-bold tracking-tight leading-tight text-slate-50">
              {client.name}
            </span>
            <span className="shrink-0 text-sm sm:text-base text-slate-300 dark:text-slate-400">
              {client.sector}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
