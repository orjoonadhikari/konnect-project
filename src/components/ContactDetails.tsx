import { useState, type ReactNode } from 'react';
import { Check, Copy, ExternalLink, Mail, MapPin, Phone, type LucideIcon } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';

// Every line is the same height, with or without a copy button beside it.
const valueClass = 'text-sm leading-6 text-slate-600 dark:text-slate-400';
const linkClass = `${valueClass} hover:text-slate-950 dark:hover:text-white transition-colors`;

/** Address, email and phone numbers, with copy buttons. */
export function ContactDetails() {
  const email = COMPANY_INFO.inquiryEmail;
  const [mailbox, domain] = email.split('@');

  return (
    <div>
      <h3 className="text-lg font-bold leading-7 text-slate-900 dark:text-slate-50">Get In Touch</h3>
      <div className="mt-6 space-y-6">
        <Channel icon={MapPin} title="Location">
          <p className={valueClass}>{COMPANY_INFO.address}</p>
          <a
            href={COMPANY_INFO.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm leading-6 font-medium text-blue-700 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
          >
            Open directions in Google Maps
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </Channel>

        <Channel icon={Mail} title="Email">
          <div className="flex items-center gap-1">
            <a href={`mailto:${email}`} className={`${linkClass} min-w-0 break-words`}>
              {/* On narrow screens the address breaks after the @ */}
              {mailbox}@<wbr />
              {domain}
            </a>
            <CopyButton value={email} label="Copy email address" />
          </div>
        </Channel>

        <Channel icon={Phone} title="Call">
          {COMPANY_INFO.phones.map((number) => (
            <div key={number} className="flex items-center gap-1">
              <a href={`tel:${number.replace(/\s+/g, '')}`} className={`${linkClass} tabular-nums`}>
                {number}
              </a>
              <CopyButton value={number} label={`Copy ${number}`} />
            </div>
          ))}
        </Channel>
      </div>
    </div>
  );
}

function Channel({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: ReactNode }) {
  return (
    <div className="flex items-start gap-4">
      <span className="w-10 h-10 shrink-0 inline-flex items-center justify-center rounded-lg bg-slate-200/60 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
        <Icon className="w-4 h-4" />
      </span>
      <div className="min-w-0">
        <h4 className="text-sm leading-6 font-semibold text-slate-900 dark:text-slate-100">{title}</h4>
        {children}
      </div>
    </div>
  );
}

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={label}
      className="shrink-0 p-1.5 -my-1.5 rounded-md text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-500"
    >
      {copied ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
    </button>
  );
}
