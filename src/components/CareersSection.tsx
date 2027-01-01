import { useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, FileText, Upload, X } from 'lucide-react';
import { COMPANY_INFO, IMAGES } from '../data/companyData';
import { sendForm } from '../lib/sendForm';

interface WorkArea {
  name: string;
  detail: string;
  image: string;
}

const WORK_AREAS: WorkArea[] = [
  {
    name: 'Field Technician & Fiber Splicing',
    detail: 'Splice, test and repair the fiber that keeps customers online.',
    image: IMAGES.fiberSplicing,
  },
  {
    name: 'Underground & Aerial Fiber Deployment',
    detail: 'Lay duct under city streets and string cable between poles.',
    image: IMAGES.undergroundFiber,
  },
  {
    name: 'NOC & Network Monitoring',
    detail: 'Watch the network around the clock and send crews when it needs them.',
    image: IMAGES.nocCenter,
  },
  {
    name: 'Route Survey, GIS & Network Planning',
    detail: 'Survey routes on the ground and map where the next fiber will run.',
    image: IMAGES.heroBackbone,
  },
  {
    name: 'Customer Support & Helpdesk',
    detail: 'Help customers get connected and see their problems through to a fix.',
    image: IMAGES.nocCenter,
  },
  {
    name: 'Operations & Project Management',
    detail: 'Coordinate crews, vehicles and schedules across the provinces.',
    image: IMAGES.undergroundFiber,
  },
  {
    name: 'Enterprise & Technical Support',
    detail: 'Keep business connections and equipment running.',
    image: IMAGES.fiberSplicing,
  },
  {
    name: 'General Interest',
    detail: 'Not sure where you fit? Send your details and tell us through your CV.',
    image: IMAGES.aerialAdss,
  },
];

const DEFAULT_IMAGE = IMAGES.aerialAdss;
const AREA_IMAGES = [...new Set(WORK_AREAS.map((area) => area.image))];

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
  // The other photos only load once someone starts choosing an area.
  const [loadPhotos, setLoadPhotos] = useState(false);
  const cvInputRef = useRef<HTMLInputElement>(null);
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

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const nextErrors: FormErrors = {};

    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!interest) {
      nextErrors.interest = 'Please choose an area of work.';
    }

    if (cv && !/\.(pdf|docx?)$/i.test(cv.name)) {
      nextErrors.cv = 'Please upload your CV as a PDF or Word file.';
    } else if (cv && cv.size > MAX_CV_BYTES) {
      nextErrors.cv = 'Your CV must be 3 MB or smaller.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      // Bring the first problem into view; on phones the areas sit well above the button.
      const firstInvalid = nextErrors.interest
        ? 'input[name="career-interest"]'
        : nextErrors.name
          ? '#career-name'
          : nextErrors.email
            ? '#career-email'
            : '#career-cv';
      form.querySelector<HTMLInputElement>(firstInvalid)?.focus();
      return;
    }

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

  const removeCv = () => {
    setCv(null);
    if (cvInputRef.current) {
      cvInputRef.current.value = '';
      cvInputRef.current.focus();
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

  const area = WORK_AREAS.find((item) => item.name === interest);
  const photo = area?.image ?? DEFAULT_IMAGE;

  return (
    <section
      id="careers"
      className="py-20 lg:py-28 bg-white dark:bg-[#0B1120] border-t border-slate-200 dark:border-slate-800/70 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-10 lg:mb-12">
          <p className="text-sm font-medium text-red-600 dark:text-red-400 mb-3">Careers</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 mb-4">
            Build the next network with us.
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            We haven&apos;t published specific openings yet. Choose the work you do and share your CV, so our
            team has your details when roles open.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] transition-colors"
        >
          {/* Photo and work area picker */}
          <div className="lg:col-span-7 flex flex-col bg-slate-50 dark:bg-slate-950/40 lg:border-r border-slate-200 dark:border-slate-800">
            <div className="relative grow min-h-64 sm:min-h-80 bg-slate-900 overflow-hidden">
              {AREA_IMAGES.filter((src) => loadPhotos || src === photo).map((src) => (
                <img
                  key={src}
                  src={src}
                  alt=""
                  loading="lazy"
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 motion-reduce:transition-none ${
                    src === photo ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ))}
              {/* Keeps the caption readable over the photo */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 via-slate-950/70 to-transparent px-6 sm:px-8 pt-20 pb-6">
                <p className="font-display text-xl sm:text-2xl font-semibold text-white text-balance">
                  {area?.name ?? 'What kind of work do you do?'}
                </p>
                <p className="mt-1.5 text-sm text-slate-200 leading-relaxed">
                  {area?.detail ?? 'Choose an area below to see what it involves.'}
                </p>
              </div>
            </div>

            {!sent && (
              <fieldset
                className="p-6 sm:p-8"
                onPointerEnter={() => setLoadPhotos(true)}
                onFocus={() => setLoadPhotos(true)}
                aria-describedby={errors.interest ? 'career-interest-error' : undefined}
              >
                <legend className="sr-only">Area of work</legend>
                <div className="flex flex-wrap gap-2">
                  {WORK_AREAS.map(({ name: option }) => (
                    <label
                      key={option}
                      className="px-3.5 py-2 text-sm rounded-md border cursor-pointer transition-colors border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-slate-500 dark:hover:border-slate-500 has-checked:border-blue-700 has-checked:bg-blue-700 has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-blue-500"
                    >
                      <input
                        type="radio"
                        name="career-interest"
                        value={option}
                        checked={interest === option}
                        onChange={() => {
                          setInterest(option);
                          setErrors((current) => ({ ...current, interest: undefined }));
                        }}
                        className="sr-only"
                      />
                      {option}
                    </label>
                  ))}
                </div>
                {errors.interest && (
                  <p id="career-interest-error" className="mt-3 text-xs text-red-600 dark:text-red-400">
                    {errors.interest}
                  </p>
                )}
              </fieldset>
            )}
          </div>

          {/* Applicant details */}
          <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-center">
            {sent ? (
              <div role="status">
                <CheckCircle2 className="w-10 h-10 text-blue-600 dark:text-blue-400 mb-4" />
                <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-50 mb-2">Interest registered</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                  Thank you, {name}. Our team has your details{cv ? ' and CV' : ''}, and can reach you at{' '}
                  <strong className="text-slate-900 dark:text-slate-200">{email}</strong>.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-5 py-2.5 text-sm font-semibold text-slate-900 dark:text-white bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 rounded-md transition-colors cursor-pointer"
                >
                  Register another person
                </button>
              </div>
            ) : (
              <div className="space-y-5">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-50">Your details</h3>

                <div>
                  <label
                    htmlFor="career-name"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2"
                  >
                    Full name
                  </label>
                  <input
                    id="career-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 text-sm rounded-md bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="career-email"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="career-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 text-sm rounded-md bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="career-cv"
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2"
                  >
                    CV (optional)
                  </label>
                  <div className="relative">
                    <input
                      ref={cvInputRef}
                      id="career-cv"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      aria-describedby="career-cv-hint"
                      onChange={(e) => setCv(e.target.files?.[0] ?? null)}
                      className="peer sr-only"
                    />
                    <label
                      htmlFor="career-cv"
                      className={`flex items-center gap-3 py-3 pl-3.5 rounded-md border border-dashed cursor-pointer transition-colors border-slate-400 dark:border-slate-600 bg-slate-50 dark:bg-slate-950 hover:border-blue-500 dark:hover:border-blue-500 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue-500 ${
                        cv ? 'pr-12' : 'pr-3.5'
                      }`}
                    >
                      {cv ? (
                        <FileText className="w-5 h-5 shrink-0 text-blue-700 dark:text-blue-400" />
                      ) : (
                        <Upload className="w-5 h-5 shrink-0 text-slate-500 dark:text-slate-400" />
                      )}
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                          {cv ? cv.name : 'Choose a file'}
                        </span>
                        <span id="career-cv-hint" className="block text-xs text-slate-600 dark:text-slate-400">
                          PDF or Word, up to 3 MB
                        </span>
                      </span>
                    </label>
                    {cv && (
                      <button
                        type="button"
                        onClick={removeCv}
                        aria-label="Remove CV"
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-md text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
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
                  className="w-full px-6 py-3 text-sm font-semibold text-white bg-red-600 hover:bg-red-500 active:bg-red-700 disabled:opacity-60 disabled:cursor-wait rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#0F172A]"
                >
                  {sending ? 'Sending…' : 'Register interest'}
                </button>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Your details are sent to{' '}
                  <span className="text-slate-800 dark:text-slate-200">{COMPANY_INFO.email}</span>.
                </p>
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
