import logoDark from '../assets/optimized/logo-dark.webp';
import logoLight from '../assets/optimized/logo-light.webp';

const logoClass = 'h-9 w-auto object-contain';

/** The logo for the current theme. Set `onDark` on backgrounds that are dark in both themes. */
export function BrandLogo({ onDark = false }: { onDark?: boolean }) {
  return (
    <div className="inline-flex items-center select-none shrink-0">
      <img
        src={logoLight}
        alt="Konnect Solutions Pvt. Ltd."
        className={`${logoClass} ${onDark ? 'hidden' : 'block dark:hidden'}`}
      />
      <img
        src={logoDark}
        alt="Konnect Solutions Pvt. Ltd."
        className={`${logoClass} ${onDark ? 'block' : 'hidden dark:block'}`}
      />
    </div>
  );
}
