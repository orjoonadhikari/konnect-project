import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { CvUpload, cvError } from '../components/forms/CvUpload';
import { Field, fieldClass } from '../components/forms/Field';
import { SendError } from '../components/forms/SendError';
import { TrapField } from '../components/forms/TrapField';
import { COMPANY_INFO } from '../data/company';
import { IMAGES } from '../data/images';
import { WORK_AREAS } from '../data/workAreas';
import { useFormSubmission } from '../hooks/useFormSubmission';
import { mailtoUrl } from '../lib/mailto';
import { isEmail } from '../lib/validation';

const DEFAULT_IMAGE = IMAGES.aerialAdss;
const AREA_IMAGES = [...new Set(WORK_AREAS.map((area) => area.image))];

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
  const [errors, setErrors] = useState<FormErrors>({});
  const submission = useFormSubmission('careers');
  const [cv, setCv] = useState<File | null>(null);

  const buildMailtoUrl = () => {
    const subject = `Career Interest: ${interest} — ${name.trim()}`;
    const lines = [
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
    ];

    return mailtoUrl(COMPANY_INFO.email, subject, lines);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const nextErrors: FormErrors = {};

    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!isEmail(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!interest) {
      nextErrors.interest = 'Please select an area of interest.';
    }

    const cvProblem = cv && cvError(cv);
    if (cvProblem) {
      nextErrors.cv = cvProblem;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      // Bring the first problem into view.
      const firstInvalid = nextErrors.name
        ? '#career-name'
        : nextErrors.email
          ? '#career-email'
          : nextErrors.interest
            ? '#career-interest'
            : '#career-cv';
      form.querySelector<HTMLElement>(firstInvalid)?.focus();
      return;
    }

    await submission.submit({ name, email, interest, cv });
  };

  const resetForm = () => {
    submission.reset();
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
            We haven&apos;t published specific openings yet. Choose your area of interest and share your CV, so our
            team has your details when roles open.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] transition-colors"
        >
          {/* Photo and description of the chosen area */}
          <div className="lg:col-span-7 flex flex-col">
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
                  {area?.detail ?? 'Choose an area of interest to see what it involves.'}
                </p>
              </div>
            </div>
          </div>

          {/* Applicant details */}
          <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-center">
            {submission.sent ? (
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

                <Field id="career-name" label="Full name" error={errors.name}>
                  <input
                    id="career-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className={fieldClass}
                  />
                </Field>

                <Field id="career-email" label="Email" error={errors.email}>
                  <input
                    id="career-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className={fieldClass}
                  />
                </Field>

                <Field id="career-interest" label="Area of interest" error={errors.interest}>
                  <select
                    id="career-interest"
                    value={interest}
                    onPointerEnter={() => setLoadPhotos(true)}
                    onFocus={() => setLoadPhotos(true)}
                    onChange={(e) => {
                      setInterest(e.target.value);
                      setErrors((current) => ({ ...current, interest: undefined }));
                    }}
                    className={fieldClass}
                  >
                    <option value="">Select an option</option>
                    {WORK_AREAS.map((option) => (
                      <option key={option.name} value={option.name}>
                        {option.name}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field id="career-cv" label="CV (optional)" error={errors.cv}>
                  <CvUpload id="career-cv" file={cv} onChange={setCv} />
                </Field>

                <TrapField value={submission.trap} onChange={submission.setTrap} />

                {submission.error && (
                  <SendError
                    message={submission.error}
                    mailtoHref={buildMailtoUrl()}
                    hint={cv ? ' (attach your CV there)' : ''}
                  />
                )}

                <button
                  type="submit"
                  disabled={submission.sending}
                  className="w-full px-6 py-3 text-sm font-semibold text-white bg-red-600 hover:bg-red-500 active:bg-red-700 disabled:opacity-60 disabled:cursor-wait rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#0F172A]"
                >
                  {submission.sending ? 'Sending…' : 'Register interest'}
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
