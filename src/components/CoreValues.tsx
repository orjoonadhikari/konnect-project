import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { CORE_VALUES } from '../data/company';

const CARD_COLORS = [
  { background: '#1d4ed8', color: '#ffffff' },
  { background: '#dbe8f6', color: '#0f172a' },
  { background: '#0b1120', color: '#ffffff' },
  { background: '#c81e1e', color: '#ffffff' },
  { background: '#fbbf24', color: '#0f172a' },
  { background: '#1e3a5f', color: '#ffffff' },
];

const LAST = CORE_VALUES.length - 1;

/**
 * The section holds still while the page scrolls and the cards pile up, leaving every title showing.
 * The text beside them belongs to the card that landed last. Layout lives in index.css (.values-*).
 */
export function CoreValues() {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  /** How far the page scrolls while the stage holds still. Zero on screens too short for the effect. */
  const scrollRoom = () => {
    const track = trackRef.current;
    const stage = stageRef.current;
    return track && stage ? track.offsetHeight - stage.offsetHeight : 0;
  };

  /** 0 means only the first card has landed, LAST means they all have. */
  const showProgress = (progress: number) => {
    stageRef.current?.style.setProperty('--progress', String(progress));
    setActive(Math.round(progress));
  };

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const room = scrollRoom();
      const track = trackRef.current;
      const stage = stageRef.current;
      if (!track || !stage || room < 1) return;
      const stickyTop = parseFloat(getComputedStyle(stage).top) || 0;
      const scrolled = (stickyTop - track.getBoundingClientRect().top) / room;
      showProgress(Math.min(1, Math.max(0, scrolled)) * LAST);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  const goTo = (index: number) => {
    const room = scrollRoom();
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage || room < 1) {
      showProgress(index);
      return;
    }
    const stickyTop = parseFloat(getComputedStyle(stage).top) || 0;
    const start = track.getBoundingClientRect().top + window.scrollY - stickyTop;
    window.scrollTo({ top: start + (index / LAST) * room });
  };

  return (
    <div ref={trackRef} className="values-track mt-16 lg:mt-20">
      <div ref={stageRef} className="values-stage grid lg:grid-cols-[1fr_26rem] gap-x-16 gap-y-5 lg:items-center">
        <div>
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-balance text-slate-900 dark:text-slate-50">
            Six principles guiding every field deployment
          </h3>
          {/* Screen readers get each description with its card instead */}
          <div className="grid mt-3 lg:mt-8" aria-hidden="true">
            {CORE_VALUES.map((value, index) => (
              <p
                key={value.title}
                className={`col-start-1 row-start-1 max-w-lg text-lg lg:text-[1.75rem] leading-snug text-pretty text-slate-700 dark:text-slate-300 transition-opacity duration-200 motion-reduce:transition-none ${
                  index === active ? 'opacity-100 delay-100' : 'opacity-0'
                }`}
              >
                {value.description}
              </p>
            ))}
          </div>
        </div>

        <ol className="values-cards">
          {CORE_VALUES.map((value, index) => (
            <li key={value.title} style={{ '--index': index } as CSSProperties}>
              <button
                type="button"
                onClick={() => goTo(index)}
                aria-current={index === active}
                style={CARD_COLORS[index]}
                className="relative block w-full h-full overflow-hidden rounded-lg text-left ring-1 ring-inset ring-white/10 shadow-[0_-4px_16px_rgb(2_6_23/0.14)] cursor-pointer focus-visible:outline-3 focus-visible:-outline-offset-5 focus-visible:outline-current"
              >
                <span className="absolute left-5 top-0 leading-[var(--strip)] font-display text-lg font-semibold">
                  {value.title}
                </span>
                <span className="sr-only">. {value.description}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
