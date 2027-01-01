import { useRef } from 'react';
import { FileText, Upload, X } from 'lucide-react';

const MAX_CV_BYTES = 3 * 1024 * 1024;

/** Returns what is wrong with a CV file, if anything. The server applies the same limits. */
export function cvError(file: File): string | undefined {
  if (!/\.(pdf|docx?)$/i.test(file.name)) return 'Please upload your CV as a PDF or Word file.';
  if (file.size > MAX_CV_BYTES) return 'Your CV must be 3 MB or smaller.';
}

interface CvUploadProps {
  id: string;
  file: File | null;
  onChange: (file: File | null) => void;
}

export function CvUpload({ id, file, onChange }: CvUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const remove = () => {
    onChange(null);
    if (inputRef.current) {
      inputRef.current.value = '';
      inputRef.current.focus();
    }
  };

  return (
    <div className="relative">
      <input
        ref={inputRef}
        id={id}
        type="file"
        accept=".pdf,.doc,.docx"
        aria-describedby={`${id}-hint`}
        onChange={(e) => onChange(e.target.files?.[0] ?? null)}
        className="peer sr-only"
      />
      <label
        htmlFor={id}
        className={`flex items-center gap-3 py-3 pl-3.5 rounded-md border border-dashed cursor-pointer transition-colors border-slate-400 dark:border-slate-600 bg-slate-50 dark:bg-slate-950 hover:border-blue-500 dark:hover:border-blue-500 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue-500 ${
          file ? 'pr-12' : 'pr-3.5'
        }`}
      >
        {file ? (
          <FileText className="w-5 h-5 shrink-0 text-blue-700 dark:text-blue-400" />
        ) : (
          <Upload className="w-5 h-5 shrink-0 text-slate-500 dark:text-slate-400" />
        )}
        <span className="min-w-0">
          <span className="block truncate text-sm font-medium text-slate-900 dark:text-slate-100">
            {file ? file.name : 'Choose a file'}
          </span>
          <span id={`${id}-hint`} className="block text-xs text-slate-600 dark:text-slate-400">
            PDF or Word, up to 3 MB
          </span>
        </span>
      </label>
      {file && (
        <button
          type="button"
          onClick={remove}
          aria-label="Remove CV"
          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-md text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
