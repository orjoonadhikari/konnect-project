import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown } from 'lucide-react';
import { COMPANY_INFO } from '../../data/company';
import { useFormSubmission } from '../../hooks/useFormSubmission';
import { mailtoUrl } from '../../lib/mailto';
import { isEmail } from '../../lib/validation';
import { Field } from './Field';
import { ResetButton } from './ResetButton';
import { SendError } from './SendError';
import { TrapField } from './TrapField';

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const SCOPES = [
  'Underground Fiber Deployment',
  'Aerial ADSS Fiber Rollout',
  'FTTH & ODN Managed Services',
  '24×7 NOC & Backbone Maintenance',
  'Route Survey, GIS & Network Design',
  'Telecom Tower & Power Systems',
  'Others',
];

const inputClass =
  'w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-500 transition-colors focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/25';

/** Project and tender inquiries. */
export function InquiryForm() {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(SCOPES[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const submission = useFormSubmission('inquiry');

  const buildMailtoUrl = () => {
    const subject = `Project & RFP Inquiry: ${service} — ${name.trim()}`;
    const lines = [
      'Hello Santosh Mishra / Konnect Solutions Team,',
      '',
      'I would like to submit a project inquiry with the following details:',
      '',
      `Full Name: ${name.trim()}`,
      organization.trim() ? `Organization: ${organization.trim()}` : null,
      `Work Email: ${email.trim()}`,
      phone.trim() ? `Phone Number: ${phone.trim()}` : null,
      `Primary Scope: ${service}`,
      '',
      'Project Scope & Location:',
      message.trim(),
      '',
      'Best regards,',
      name.trim(),
    ].filter((line): line is string => line !== null);

    return mailtoUrl(COMPANY_INFO.inquiryEmail, subject, lines);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};
    if (!name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!isEmail(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (phone.trim() && phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please share a brief overview of your project (at least 10 characters).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    await submission.submit({ name, organization, email, phone, service, message });
  };

  const resetForm = () => {
    setName('');
    setOrganization('');
    setEmail('');
    setPhone('');
    setMessage('');
    setErrors({});
    submission.reset();
  };

  return (
    <div className="rounded-2xl border border-tint-line dark:border-slate-800 bg-white dark:bg-night-card p-6 sm:p-8 transition-colors">
      {submission.sent ? (
        <div className="py-12 text-center">
          <CheckCircle2 className="w-12 h-12 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-50 mb-2">
            Your inquiry has been sent
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto mb-6 leading-relaxed">
            Thank you, {name}. Our team has received your{' '}
            <strong className="text-slate-900 dark:text-slate-200">{service}</strong> inquiry and will reply to{' '}
            <strong className="text-slate-900 dark:text-slate-200">{email}</strong>. For urgent inquiries, call{' '}
            <span className="font-mono text-slate-900 dark:text-slate-200">{COMPANY_INFO.phones[0]}</span>.
          </p>
          <ResetButton onClick={resetForm}>Send Another Inquiry</ResetButton>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-5 [&_label]:uppercase [&_label]:tracking-wider [&_label]:font-semibold [&_label]:text-slate-500 dark:[&_label]:text-slate-400"
        >
          <div>
            <h3 className="text-lg leading-7 font-bold text-slate-900 dark:text-slate-50">
              Project &amp; RFP Inquiry
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Tell us about your corridor, rollout timeline, or managed service requirements.
            </p>
            {/* Dotted line that fades out at both ends */}
            <div
              className="my-6 border-t-2 border-dotted border-slate-400 dark:border-slate-600 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]"
              aria-hidden="true"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field id="contact-name" label="Full Name *" error={errors.name}>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rajesh Shrestha"
                className={inputClass}
              />
            </Field>
            <Field id="contact-org" label="Organization">
              <input
                id="contact-org"
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="ISP, Telecom Operator, or Enterprise"
                className={inputClass}
              />
            </Field>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field id="contact-email" label="Work Email *" error={errors.email}>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com.np"
                className={inputClass}
              />
            </Field>
            <Field id="contact-phone" label="Phone Number" error={errors.phone}>
              <input
                id="contact-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+977 98XXXXXXXX"
                className={`${inputClass} tabular-nums`}
              />
            </Field>
          </div>

          <Field id="contact-service" label="Primary Scope">
            <div className="relative">
              <select
                id="contact-service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className={`${inputClass} appearance-none pr-11 cursor-pointer`}
              >
                {SCOPES.map((scope) => (
                  <option key={scope}>{scope}</option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            </div>
          </Field>

          <Field id="contact-message" label="Project Scope & Location *" error={errors.message}>
            <textarea
              id="contact-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Describe estimated route km, province/city coverage, aerial or underground preference, and target schedule..."
              className={`${inputClass} resize-y`}
            />
          </Field>

          <TrapField value={submission.trap} onChange={submission.setTrap} />

          {submission.error && (
            <SendError
              message={submission.error}
              mailtoHref={buildMailtoUrl()}
            />
          )}

          <button
            type="submit"
            disabled={submission.sending}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 disabled:opacity-60 disabled:cursor-wait text-sm font-semibold text-white dark:text-slate-900 bg-slate-900 hover:bg-slate-700 dark:bg-white dark:hover:bg-slate-200 rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
          >
            {submission.sending ? 'Sending…' : 'Submit Project Inquiry'}
            {!submission.sending && <ArrowRight className="w-4 h-4" />}
          </button>
        </form>
      )}
    </div>
  );
}
