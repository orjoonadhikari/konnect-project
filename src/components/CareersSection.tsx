import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { sendForm } from '../lib/sendForm';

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

const MAX_CV_BYTES = 3 * 1024 * 1024;

interface FormErrors {
  name?: string;
  email?: string;
  interest?: string;
  cv?: string;
}

export function CareersSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [cv, setCv] = useState<File | null>(null);
  const [website, setWebsite] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  const buildMailtoUrl = () => {
    const subject = `Career Interest: ${interest} — ${name.trim()}`;
    const body = [
      'Hello Konnect Solutions Team,',
      '',
      'I would like to register my interest in joining Konnect Solutions Pvt. Ltd.',
      '',
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Area of Interest: ${interest}`,
      '',
      'Please find my CV attached to this email.',
      '',
      'Best regards,',
      name.trim(),
    ].join('\n');

    return `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: FormEvent) => {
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

    if (cv && !/\.(pdf|docx?)$/i.test(cv.name)) {
      nextErrors.cv = 'Please upload your CV as a PDF or Word file.';
    } else if (cv && cv.size > MAX_CV_BYTES) {
      nextErrors.cv = 'Your CV must be 3 MB or smaller.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSending(true);
    setSendError(null);
    try {
      await sendForm({ form: 'careers', name, email, interest, cv, website });
      setSent(true);
    } catch (error) {
      setSendError((error as Error).message);
    } finally {
      setSending(false);
    }
  };

  const resetForm = () => {
    setSent(false);
    setCv(null);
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
              {sent ? (
                <div className="py-6 space-y-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                        Interest registered
                      </h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                        Thank you, {name}. Our team has received your details{cv ? ' and CV' : ''} and will reply to{' '}
                        <strong className="text-slate-900 dark:text-slate-200">{email}</strong>.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-3 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer"
                    >
                      Register another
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

                  <div>
                    <label
                      htmlFor="career-cv"
                      className="block text-[11px] font-semibold tracking-[0.08em] uppercase text-slate-600 dark:text-slate-400 mb-2"
                    >
                      CV (optional)
                    </label>
                    <input
                      id="career-cv"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => setCv(e.target.files?.[0] ?? null)}
                      className="w-full text-sm text-slate-600 dark:text-slate-400 file:mr-3 file:px-4 file:py-2 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-slate-100 dark:file:bg-slate-800 file:text-slate-900 dark:file:text-slate-100 file:cursor-pointer"
                    />
                    <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">PDF or Word, up to 3 MB.</p>
                    {errors.cv && (
                      <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{errors.cv}</p>
                    )}
                  </div>

                  {/* Hidden from people; bots that fill it in are ignored by the server. */}
                  <input
                    type="text"
                    name="website"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />

                  {sendError && (
                    <div
                      role="alert"
                      className="rounded-md border border-red-300 dark:border-red-900 bg-red-50 dark:bg-red-950/40 px-4 py-3 text-sm text-red-700 dark:text-red-300"
                    >
                      {sendError} Your details are still here, so you can try again or{' '}
                      <a href={buildMailtoUrl()} className="font-semibold underline">
                        send them from your email app
                      </a>
                      {cv ? ' (attach your CV there)' : ''}.
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex items-center gap-2 px-5 py-3 disabled:opacity-60 disabled:cursor-wait text-sm font-semibold text-white bg-red-600 hover:bg-red-500 active:bg-red-700 rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#0F172A]"
                  >
                    {sending ? 'Sending…' : 'Register interest'}
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed pt-1">
                    Your details are sent to{' '}
                    <span className="text-slate-700 dark:text-slate-300">{COMPANY_INFO.email}</span>.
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
