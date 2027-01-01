import { COMPANY_INFO } from '../data/company';
import { BrandLogo } from './BrandLogo';

const FOOTER_LINKS = [
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Projects', href: '#projects' },
  { label: 'Coverage Map', href: '#coverage-map' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Careers', href: '#careers' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="bg-slate-100 dark:bg-[#050811] border-t border-slate-200 dark:border-slate-800/80 py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="space-y-2">
          <BrandLogo showSubtitle size="sm" />
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {COMPANY_INFO.address} · {COMPANY_INFO.email}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600 dark:text-slate-400">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} {COMPANY_INFO.name}
        </p>
      </div>
    </footer>
  );
}
