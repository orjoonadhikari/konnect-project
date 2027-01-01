import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface LightboxProps {
  titleId: string;
  closeLabel: string;
  /** Identifies what is showing. When it changes, the popup scrolls back to the top. */
  contentKey: string;
  onClose: () => void;
  children: ReactNode;
}

/**
 * Full-screen dialog. Clicking outside the panel closes it. The native dialog element keeps
 * keyboard focus inside and returns it to where the visitor was.
 */
export function Lightbox({ titleId, closeLabel, contentKey, onClose, children }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // A layout effect, so the dialog closes (and returns focus) before React removes it.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  useEffect(() => {
    panelRef.current?.scrollTo({ top: 0, behavior: 'instant' });
  }, [contentKey]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={onClose}
      className="fixed inset-0 w-full h-full max-w-none max-h-none open:flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm backdrop:bg-transparent"
    >
      <div
        className="relative w-full max-w-5xl max-h-full flex flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-night-soft shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-slate-950/85 border border-slate-700 text-slate-100 hover:bg-red-600 hover:border-red-500 hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
        >
          <X className="w-5 h-5" />
        </button>
        <div ref={panelRef} className="min-h-0 overflow-y-auto">
          {children}
        </div>
      </div>
    </dialog>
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
      className={`${className} inline-flex items-center justify-center w-10 h-10 rounded-full bg-slate-950/85 border border-slate-700 text-white hover:bg-slate-800 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500`}
    >
      <Icon className="w-5 h-5" />
    </button>
  );
}
