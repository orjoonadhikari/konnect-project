import { CareersForm } from '../components/forms/CareersForm';
import { Section, SectionLabel } from '../components/Section';

export function CareersSection() {
  return (
    <Section id="careers" tone="soft" className="py-14 lg:py-16 dark:bg-night-soft">
      <div className="grid lg:grid-cols-[5fr_6fr] gap-x-16 gap-y-8 items-start">
        <div>
          <SectionLabel>Careers</SectionLabel>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 mb-3">
            Build the next network with us.
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            We haven&apos;t published specific openings yet. Choose your area of interest and share your CV, so our
            team has your details when roles open.
          </p>
        </div>

        <CareersForm />
      </div>
    </Section>
  );
}
