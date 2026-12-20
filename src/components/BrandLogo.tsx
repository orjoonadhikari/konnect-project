export function BrandLogo({ showSubtitle = false, size = 'md' }: { showSubtitle?: boolean; size?: 'sm' | 'md' | 'lg' }) {
  const iconDim = size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-11 h-11' : 'w-8 h-8';
  const textClass =
    size === 'sm'
      ? 'text-base'
      : size === 'lg'
        ? 'text-2xl'
        : 'text-[17px]';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      {/* Vector recreation of Konnect interlocking blue & crimson diamond mark */}
      <svg
        viewBox="0 0 48 36"
        className={`${iconDim} shrink-0`}
        aria-hidden="true"
        fill="none"
      >
        <path
          d="M17.5 4.2L4.2 17.5L17.5 30.8L22.2 26.1L13.6 17.5L22.2 8.9L26.5 13.2L31.2 8.5L22.2 4.2C20.9 2.9 18.8 2.9 17.5 4.2Z"
          fill="#2563EB"
        />
        <path
          d="M30.5 30.8L43.8 17.5L30.5 4.2L25.8 8.9L34.4 17.5L25.8 26.1L21.5 21.8L16.8 26.5L25.8 30.8C27.1 32.1 29.2 32.1 30.5 30.8Z"
          fill="#DC2626"
        />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`${textClass} font-bold tracking-tight text-slate-50 whitespace-nowrap shrink-0`}
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Konnect Solutions
        </span>
        {showSubtitle && (
          <span className="mt-1 text-[11px] font-medium text-slate-400 tracking-[0.02em] whitespace-nowrap">
            Pvt. Ltd. · Est. 2022
          </span>
        )}
      </div>
    </div>
  );
}
