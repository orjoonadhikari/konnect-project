import { ArrowUp } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import { NAV_LINKS } from '../data/navigation';
import { BrandLogo } from './BrandLogo';

const FOOTER_LINKS = [...NAV_LINKS, { label: 'Contact', href: '#contact' }];

const linkClass =
  'hover:text-white hover:underline underline-offset-4 rounded-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400';

export function Footer() {
  return (
    <footer className="bg-navy text-sm text-slate-300">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-x-8 gap-y-4">
          <BrandLogo onDark />
          <nav
            aria-label="Footer"
            className="flex flex-wrap gap-x-6 gap-y-2 font-medium text-white"
          >
            {FOOTER_LINKS.map((link) => (
              <a key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="border-t border-white/15 py-3.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.name}
          </p>
          <a href="#top" className={`${linkClass} inline-flex items-center gap-1.5`}>
            Back to top
            <ArrowUp className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
