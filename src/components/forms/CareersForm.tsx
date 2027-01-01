import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO } from '../../data/company';
import { WORK_AREAS } from '../../data/workAreas';
import { useFormSubmission } from '../../hooks/useFormSubmission';
import { mailtoUrl } from '../../lib/mailto';
import { isEmail } from '../../lib/validation';
import { CvUpload, cvError } from './CvUpload';
import { Field, fieldClass } from './Field';
import { ResetButton } from './ResetButton';
import { SendError } from './SendError';
import { TrapField } from './TrapField';

interface FormErrors {
  name?: string;
  email?: string;
  interest?: string;
  cv?: string;
}

/** Registers interest in working at Konnect, with an optional CV. */
export function CareersForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState('');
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
      const firstInvalid = (['name', 'email', 'interest', 'cv'] as const).find((field) => nextErrors[field]);
      form.querySelector<HTMLElement>(`#career-${firstInvalid}`)?.focus();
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

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="min-w-0 rounded-2xl border border-tint-line dark:border-slate-800 bg-white dark:bg-night-card p-6 sm:p-7 transition-colors"
    >
      {submission.sent ? (
        <div role="status">
          <CheckCircle2 className="w-10 h-10 text-blue-600 dark:text-blue-400 mb-4" />
          <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-50 mb-2">Interest registered</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
            Thank you, {name}. Our team has your details{cv ? ' and CV' : ''}, and can reach you at{' '}
            <strong className="text-slate-900 dark:text-slate-200">{email}</strong>.
          </p>
          <ResetButton onClick={resetForm}>Register another person</ResetButton>
        </div>
      ) : (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">Your details</h3>

          <div className="grid sm:grid-cols-2 gap-4 items-start">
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
                onChange={(e) => {
                  setInterest(e.target.value);
                  setErrors((current) => ({ ...current, interest: undefined }));
                }}
                className={fieldClass}
              >
                <option value="">Select an option</option>
                {WORK_AREAS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </Field>
            <Field id="career-cv" label="CV (optional)" error={errors.cv}>
              <CvUpload id="career-cv" file={cv} onChange={setCv} />
            </Field>
          </div>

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
            className="w-full px-6 py-3 text-sm font-semibold text-white bg-red-600 hover:bg-red-500 active:bg-red-700 disabled:opacity-60 disabled:cursor-wait rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-night-card"
          >
            {submission.sending ? 'Sending…' : 'Register interest'}
          </button>

          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Your details are sent to{' '}
            <span className="text-slate-800 dark:text-slate-200">{COMPANY_INFO.email}</span>.
          </p>
        </div>
      )}
    </form>
  );
}
