import { useEffect, useRef, useState } from 'react';

const DURATION_MS = 1600;

/** Counts up to a figure such as "25,000+" the first time it scrolls into view. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [, digits = '', suffix = ''] = value.match(/^([\d,]+)(.*)$/) ?? [];
  const target = Number(digits.replace(/,/g, ''));
  const [animate] = useState(
    () => target > 0 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!animate || !ref.current) return;
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(Math.max((now - start) / DURATION_MS, 0), 1);
          setCount(Math.round(target * (1 - (1 - progress) ** 4)));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [animate, target]);

  if (!animate) return <>{value}</>;

  return (
    <span ref={ref} className="relative inline-block">
      {/* The final figure holds the width, so nothing shifts while counting. Screen readers get only this. */}
      <span className="opacity-0">{value}</span>
      <span aria-hidden="true" className="absolute inset-0 whitespace-nowrap">
        {count.toLocaleString('en-US')}
        {suffix}
      </span>
    </span>
  );
}
