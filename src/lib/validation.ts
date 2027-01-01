export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

const MAX_CV_BYTES = 3 * 1024 * 1024;

/** Returns what is wrong with a CV file, if anything. The server applies the same limits. */
export function cvError(file: File): string | undefined {
  if (!/\.(pdf|docx?)$/i.test(file.name)) return 'Please upload your CV as a PDF or Word file.';
  if (file.size > MAX_CV_BYTES) return 'Your CV must be 3 MB or smaller.';
}
