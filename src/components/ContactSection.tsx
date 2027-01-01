import { useState, type FormEvent } from 'react';
import { MapPin, Phone, Mail, Check, Copy, ExternalLink, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const INQUIRY_EMAIL = 'santosh.mishra@konnectsolution.com.np';

export function ContactSection() {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('Underground Fiber Deployment');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedMailto, setSubmittedMailto] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyValue = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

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

    return `mailto:${INQUIRY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};
    if (!name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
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

    const mailtoUrl = buildMailtoUrl();
    setSubmittedMailto(mailtoUrl);

    const anchor = document.createElement('a');
    anchor.href = mailtoUrl;
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const resetForm = () => {
    setName('');
    setOrganization('');
    setEmail('');
    setPhone('');
    setMessage('');
    setErrors({});
    setSubmittedMailto(null);
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-28 bg-slate-50 dark:bg-[#070B14] border-t border-slate-200 dark:border-slate-800/70 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Direct Corporate Contact (matches attached contact sheet) */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-red-600 dark:text-red-400 mb-3">Get In Touch</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 mb-4">
              Let&apos;s build Nepal&apos;s digital infrastructure together
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-10 max-w-md">
              Connect with our engineering and managed operations team at our Dhobighat, Lalitpur head office for tenders, fiber rollouts, or SLA maintenance contracts.
            </p>

            <div className="space-y-6 border-t border-slate-200 dark:border-slate-800 pt-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-red-600 dark:text-red-400 shrink-0 shadow-xs dark:shadow-none">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Location</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{COMPANY_INFO.address}</p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=27.674971363110743,85.30398949838124"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 mt-2"
                  >
                    Open directions in Google Maps
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 pt-6 border-t border-slate-200/80 dark:border-slate-800/70">
                <div className="w-10 h-10 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-blue-700 dark:text-blue-400 shrink-0 shadow-xs dark:shadow-none">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Email</h3>
                  <div className="flex items-center gap-2.5 mt-1">
                    <a
                      href={`mailto:${INQUIRY_EMAIL}`}
                      className="text-sm text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white truncate"
                    >
                      {INQUIRY_EMAIL}
                    </a>
                    <button
                      type="button"
                      onClick={() => copyValue('email', INQUIRY_EMAIL)}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 cursor-pointer shrink-0"
                    >
                      {copiedField === 'email' ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 pt-6 border-t border-slate-200/80 dark:border-slate-800/70">
                <div className="w-10 h-10 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-blue-700 dark:text-blue-400 shrink-0 shadow-xs dark:shadow-none">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Call</h3>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-1">
                    {COMPANY_INFO.phones.map((num) => (
                      <div key={num} className="inline-flex items-center gap-2">
                        <a
                          href={`tel:${num.replace(/\s+/g, '')}`}
                          className="text-sm font-mono tabular-nums text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                        >
                          {num}
                        </a>
                        <button
                          type="button"
                          onClick={() => copyValue(num, num)}
                          aria-label={`Copy ${num}`}
                          className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 cursor-pointer"
                        >
                          {copiedField === num ? (
                            <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Project Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-6 sm:p-10 shadow-sm dark:shadow-none transition-colors">
              {submittedMailto ? (
                <div className="py-12 text-center">
                  <CheckCircle2 className="w-12 h-12 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-50 mb-2">
                    Your email draft is ready
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto mb-6 leading-relaxed">
                    Thank you, {name}. Your email app should now be open with your{' '}
                    <strong className="text-slate-900 dark:text-slate-200">{service}</strong> inquiry addressed to{' '}
                    <strong className="text-slate-900 dark:text-slate-200">{INQUIRY_EMAIL}</strong>. Review and hit send there, or call{' '}
                    <span className="font-mono text-slate-900 dark:text-slate-200">+977 9801064423</span> for urgent inquiries.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={submittedMailto}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-red-600 hover:bg-red-500 active:bg-red-700 rounded-md transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      Open Email App
                    </a>
                    <button
                      type="button"
                      onClick={() => copyValue('submitted-email', INQUIRY_EMAIL)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md transition-colors cursor-pointer"
                    >
                      {copiedField === 'submitted-email' ? (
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
                      className="px-5 py-2.5 text-sm font-semibold text-slate-900 dark:text-white bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 rounded-md transition-colors cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="mb-2">
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
                      Project &amp; RFP Inquiry
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                      Tell us about your corridor, rollout timeline, or managed service requirements.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Rajesh Shrestha"
                        className="w-full px-3.5 py-2.5 text-sm rounded-md bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{errors.name}</p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="contact-org"
                        className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2"
                      >
                        Organization
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="ISP, Telecom Operator, or Enterprise"
                        className="w-full px-3.5 py-2.5 text-sm rounded-md bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2"
                      >
                        Work Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com.np"
                        className="w-full px-3.5 py-2.5 text-sm rounded-md bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{errors.email}</p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2"
                      >
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+977 98XXXXXXXX"
                        className="w-full px-3.5 py-2.5 text-sm rounded-md bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 font-mono"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2"
                    >
                      Primary Scope
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-md bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    >
                      <option>Underground Fiber Deployment</option>
                      <option>Aerial ADSS Fiber Rollout</option>
                      <option>FTTH &amp; ODN Managed Services</option>
                      <option>24×7 NOC &amp; Backbone Maintenance</option>
                      <option>Route Survey, GIS &amp; Network Design</option>
                      <option>Telecom Tower &amp; Power Systems</option>
                      <option>Others</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2"
                    >
                      Project Scope &amp; Location *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe estimated route km, province/city coverage, aerial or underground preference, and target schedule..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-md bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-y"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-white bg-red-600 hover:bg-red-500 active:bg-red-700 rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#0F172A]"
                  >
                    Submit Project Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
