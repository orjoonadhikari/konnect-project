import { ContactDetails } from '../components/ContactDetails';
import { InquiryForm } from '../components/forms/InquiryForm';
import { Section } from '../components/Section';

export function ContactSection() {
  return (
    <Section id="contact" tone="tint" className="pt-20 lg:pt-28 pb-10 lg:pb-12 dark:bg-night">
      <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_1fr] gap-10 lg:gap-x-12 items-start">
        <div className="max-w-2xl lg:col-span-5 lg:col-start-8 lg:row-start-1">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance text-slate-900 dark:text-slate-50">
            Let&apos;s build Nepal&apos;s digital infrastructure together
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-400 leading-relaxed text-pretty">
            Connect with our engineering and managed operations team at our Dhobighat, Lalitpur head office for tenders, fiber rollouts, or SLA maintenance contracts.
          </p>
        </div>

        {/* Left column on desktop, its top level with the heading */}
        <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:row-span-2">
          <InquiryForm />
        </div>

        <div className="lg:col-span-5 lg:col-start-8 lg:row-start-2">
          <ContactDetails />
        </div>
      </div>
    </Section>
  );
}
