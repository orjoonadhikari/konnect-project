import type { ReactNode } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface LightboxProps {
  titleId: string;
  closeLabel: string;
  onClose: () => void;
  children: ReactNode;
}

/** Full-screen dialog. Clicking outside the panel closes it. */
export function Lightbox({ titleId, closeLabel, onClose, children }: LightboxProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B1120] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-slate-950/85 border border-slate-700 text-slate-100 hover:bg-red-600 hover:border-red-500 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
        {children}
      </div>
    </div>
  );
}

interface LightboxArrowProps {
  direction: 'prev' | 'next';
  label: string;
  onClick: () => void;
  className: string;
}

export function LightboxArrow({ direction, label, onClick, className }: LightboxArrowProps) {
  const Icon = direction === 'prev' ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`${className} inline-flex items-center justify-center w-10 h-10 rounded-full bg-slate-950/85 border border-slate-700 text-white hover:bg-slate-800 transition-colors cursor-pointer`}
    >
      <Icon className="w-5 h-5" />
    </button>
  );
}
