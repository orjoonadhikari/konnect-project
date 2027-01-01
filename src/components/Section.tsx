import type { ReactNode } from 'react';

const TONES = {
  tint: 'bg-tint border-tint-line',
  soft: 'bg-tint-soft border-tint-line',
  navy: 'bg-navy border-navy',
};

interface SectionProps {
  /** Target for the navigation links. */
  id?: string;
  /** Light theme background. Neighbouring sections alternate between tint and soft. */
  tone: keyof typeof TONES;
  /** Vertical padding and the dark theme background. */
  className: string;
  children: ReactNode;
}

/** A full-width page section with its content held to the page width. */
export function Section({ id, tone, className, children }: SectionProps) {
  return (
    <section id={id} className={`border-t dark:border-slate-800/70 transition-colors ${TONES[tone]} ${className}`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8">{children}</div>
    </section>
  );
}

/** The small red label above a section heading. */
export function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="text-sm font-medium text-red-700 dark:text-red-400 mb-3">{children}</p>;
}
