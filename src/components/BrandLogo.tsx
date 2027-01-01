import logoDark from '../assets/optimized/logo-dark.webp';
import logoLight from '../assets/optimized/logo-light.webp';

export function BrandLogo({
  showSubtitle = false,
  size = 'md',
}: {
  showSubtitle?: boolean;
  size?: 'sm' | 'md' | 'lg';
}) {
  const heightClass =
    size === 'sm' ? 'h-8' : size === 'lg' ? 'h-12' : 'h-9';

  return (
    <div className="inline-flex items-center gap-3 select-none shrink-0">
      {/* Light mode: original uploaded logo with dark navy Konnect text */}
      <img
        src={logoLight}
        alt="Konnect Solutions Pvt. Ltd."
        className={`${heightClass} w-auto object-contain block dark:hidden`}
      />
      {/* Dark mode: uploaded logo adapted with crisp white Konnect text */}
      <img
        src={logoDark}
        alt="Konnect Solutions Pvt. Ltd."
        className={`${heightClass} w-auto object-contain hidden dark:block`}
      />
      {showSubtitle && (
        <span className="hidden sm:inline-block pl-3 border-l border-slate-300 dark:border-slate-800 text-[11px] font-medium text-slate-600 dark:text-slate-400 tracking-[0.02em] whitespace-nowrap">
          Est. 2022
        </span>
      )}
    </div>
  );
}
