import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Mail, Copy, Check } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

const INTEREST_OPTIONS = [
  'Field Technician & Fiber Splicing',
  'Underground & Aerial Fiber Deployment',
  'NOC & Network Monitoring',
  'Route Survey, GIS & Network Planning',
  'Customer Support & Helpdesk',
  'Operations & Project Management',
  'Enterprise & Technical Support',
  'General Interest',
];

interface FormErrors {
  name?: string;
  email?: string;
  interest?: string;
}

export function CareersSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedMailto, setSubmittedMailto] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const buildMailtoUrl = (applicantName: string, applicantEmail: string, area: string) => {
    const subject = `Career Interest: ${area} — ${applicantName}`;
    const body = [
      'Hello Konnect Solutions Team,',
      '',
      'I would like to register my interest in joining Konnect Solutions Pvt. Ltd.',
      '',
      `Name: ${applicantName}`,
      `Email: ${applicantEmail}`,
      `Area of Interest: ${area}`,
      '',
      'Please find my CV attached to this email.',
      '',
      'Best regards,',
      applicantName,
    ].join('\n');

    return `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!interest) {
      nextErrors.interest = 'Please select an area of interest.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const mailtoUrl = buildMailtoUrl(name.trim(), email.trim(), interest);
    setSubmittedMailto(mailtoUrl);

    const anchor = document.createElement('a');
    anchor.href = mailtoUrl;
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const resetForm = () => {
    setSubmittedMailto(null);
    setName('');
    setEmail('');
    setInterest('');
    setErrors({});
  };

  return (
    <section
      id="careers"
      className="py-20 lg:py-28 bg-white dark:bg-[#0B1120] border-t border-slate-200 dark:border-slate-800/70 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: standard section title + Working at Konnect */}
          <div className="lg:col-span-6 lg:pt-2">
            <p className="text-sm font-medium text-red-600 dark:text-red-400 mb-3">Careers</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 mb-6">
              Build the next network with us.
            </h2>
            <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 mb-3">
              Working at Konnect
            </h3>
            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-lg">
              A future-facing team needs strong field, technical and operational talent. Current opportunities will be published once recruitment details are approved.
            </p>
          </div>

          {/* Right column: Register interest form card */}
          <div className="lg:col-span-6">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-6 sm:p-8 shadow-sm dark:shadow-none transition-colors">
              {submittedMailto ? (
                <div className="py-6 space-y-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                        Email draft ready
                      </h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                        Your email app has been opened with your details addressed to{' '}
                        <strong className="text-slate-900 dark:text-slate-200">{COMPANY_INFO.email}</strong>.
                        Please attach your CV there and click send.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={submittedMailto}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-red-600 hover:bg-red-500 active:bg-red-700 rounded-md transition-colors whitespace-nowrap"
                    >
                      <Mail className="w-4 h-4" />
                      Open Email App
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-md transition-colors cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          Copy Email
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-3 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer"
                    >
                      Edit details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <label
                      htmlFor="career-name"
                      className="block text-[11px] font-semibold tracking-[0.08em] uppercase text-slate-600 dark:text-slate-400 mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="career-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 text-sm rounded-md bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="career-email"
                      className="block text-[11px] font-semibold tracking-[0.08em] uppercase text-slate-600 dark:text-slate-400 mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="career-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 text-sm rounded-md bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="career-interest"
                      className="block text-[11px] font-semibold tracking-[0.08em] uppercase text-slate-600 dark:text-slate-400 mb-2"
                    >
                      Area of Interest
                    </label>
                    <select
                      id="career-interest"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-md bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    >
                      <option value="">Select an option</option>
                      {INTEREST_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.interest && (
                      <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{errors.interest}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-red-600 hover:bg-red-500 active:bg-red-700 rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#0F172A]"
                  >
                    Register interest
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed pt-1">
                    Selecting Register interest opens your email app with your details addressed to{' '}
                    <span className="text-slate-700 dark:text-slate-300">{COMPANY_INFO.email}</span>.
                    Attach your CV and send it there.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
