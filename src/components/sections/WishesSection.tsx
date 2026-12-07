import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from 'framer-motion';
import { ChevronLeftIcon, ChevronRightIcon, QuoteIcon, SparklesIcon } from 'lucide-react';
import { SectionHeading } from '../SectionHeading';
import { Reveal } from '../Reveal';
import { wishesConfig } from '../../data/invitation';
import type { WishItem } from '../../types/invitation';

type WishesSectionProps = {
  wishes: WishItem[];
  loading: boolean;
};

const AUTO_ADVANCE_MS = 4500;
const ease = [0.23, 1, 0.32, 1] as const;

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 56 : -56,
    opacity: 0,
    scale: 0.97
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 0.45, ease }
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -56 : 56,
    opacity: 0,
    scale: 0.97,
    transition: { duration: 0.32, ease }
  })
};

function formatWishDate(timestamp?: string): string | null {
  if (!timestamp) return null;
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function WishesSection({ wishes, loading }: WishesSectionProps) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const prevLengthRef = useRef(wishes.length);

  // Jump to the newly added wish when a guest submits one
  useEffect(() => {
    if (wishes.length > prevLengthRef.current) {
      setDirection(-1);
      setIndex(0);
    } else if (index >= wishes.length && wishes.length > 0) {
      setIndex(0);
    }
    prevLengthRef.current = wishes.length;
  }, [wishes.length, index]);

  const paginate = useCallback(
    (step: number) => {
      if (wishes.length <= 1) return;
      setDirection(step);
      setIndex((prev) => (prev + step + wishes.length) % wishes.length);
    },
    [wishes.length]
  );

  const goTo = (target: number) => {
    if (target === index || wishes.length <= 1) return;
    setDirection(target > index ? 1 : -1);
    setIndex(target);
  };

  useEffect(() => {
    if (wishes.length <= 1 || paused || reduceMotion) return;
    const timer = window.setInterval(() => paginate(1), AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [wishes.length, paused, reduceMotion, paginate]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -40) paginate(1);
    else if (info.offset.x > 40) paginate(-1);
  };

  const activeWish = wishes[index];
  const formattedDate = activeWish ? formatWishDate(activeWish.timestamp) : null;

  return (
    <section className="bg-cream px-6 pb-16 pt-14" aria-label="Warm Wishes">
      <SectionHeading eyebrow={wishesConfig.eyebrow} title={wishesConfig.title} icon={SparklesIcon} />

      <Reveal delay={0.08}>
        <p className="mx-auto mt-6 max-w-[340px] text-center font-serif text-[1.08rem] italic leading-relaxed text-ink-soft">
          {wishesConfig.subtitle}
        </p>
      </Reveal>

      <div
        className="mt-8"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}>
        {loading ? (
          <div
            className="relative flex min-h-[190px] animate-pulse flex-col justify-center bg-paper-card px-6 py-7 shadow-[0_8px_24px_rgba(90,52,18,0.08)]"
            aria-hidden="true">
            <div className="pointer-events-none absolute inset-2 border border-gold/20" />
            <div className="mx-auto h-3 w-3/4 rounded bg-gold/15" />
            <div className="mx-auto mt-2.5 h-3 w-1/2 rounded bg-gold/15" />
            <div className="mx-auto mt-5 h-2.5 w-28 rounded bg-gold/20" />
          </div>
        ) : wishes.length === 0 ? (
          <Reveal delay={0.12}>
            <div className="relative flex min-h-[170px] flex-col justify-center bg-paper-card px-6 py-8 text-center shadow-[0_8px_24px_rgba(90,52,18,0.08)]">
              <div className="pointer-events-none absolute inset-2 border border-gold/25" aria-hidden="true" />
              <QuoteIcon className="mx-auto h-5 w-5 text-gold/70" strokeWidth={1.4} aria-hidden="true" />
              <p className="mt-3 font-serif text-base italic leading-relaxed text-ink-soft">
                {wishesConfig.emptyMessage}
              </p>
            </div>
          </Reveal>
        ) : (
          <>
            <div className="relative overflow-hidden shadow-[0_8px_24px_rgba(90,52,18,0.08)]">
              <AnimatePresence mode="wait" custom={direction} initial={false}>
                <motion.article
                  key={`${activeWish.name}-${activeWish.timestamp ?? index}`}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  drag={wishes.length > 1 ? 'x' : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={handleDragEnd}
                  className="relative flex min-h-[190px] cursor-grab flex-col justify-center bg-paper-card px-7 py-8 text-center active:cursor-grabbing">
                  <div className="pointer-events-none absolute inset-2 border border-gold/25" aria-hidden="true" />
                  <QuoteIcon className="mx-auto h-4 w-4 text-gold/75" strokeWidth={1.5} aria-hidden="true" />
                  <p className="relative mt-3 font-serif text-[1.1rem] italic leading-relaxed text-ink-deep">
                    “{activeWish.message}”
                  </p>
                  <div className="relative mt-4 flex flex-col items-center">
                    <span className="h-px w-10 bg-gold/40" aria-hidden="true" />
                    <p className="mt-3 font-display text-xs uppercase tracking-[0.22em] text-forest">
                      {activeWish.name}
                    </p>
                    {formattedDate && (
                      <p className="mt-1 font-sans text-[10px] uppercase tracking-[0.18em] text-ink-soft/70">
                        {formattedDate}
                      </p>
                    )}
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>

            {wishes.length > 1 && (
              <div className="mt-5 flex items-center justify-between px-1">
                <button
                  type="button"
                  onClick={() => paginate(-1)}
                  aria-label="Previous wish"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 bg-paper-card text-forest transition-[background-color,transform] duration-150 ease-out hover:bg-gold/10 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold">
                  <ChevronLeftIcon className="h-4 w-4" aria-hidden="true" />
                </button>

                <div className="flex items-center gap-1.5" role="tablist" aria-label="Wish slides">
                  {wishes.slice(0, 8).map((w, i) => {
                    const isActive = i === index;
                    return (
                      <button
                        key={`${w.name}-${i}`}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Show wish ${i + 1}`}
                        onClick={() => goTo(i)}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          isActive ? 'w-5 bg-forest' : 'w-1.5 bg-gold/45 hover:bg-gold'
                        }`}
                      />
                    );
                  })}
                  {wishes.length > 8 && (
                    <span className="ml-1 font-sans text-[10px] tracking-[0.12em] text-ink-soft">
                      {index + 1}/{wishes.length}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => paginate(1)}
                  aria-label="Next wish"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 bg-paper-card text-forest transition-[background-color,transform] duration-150 ease-out hover:bg-gold/10 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold">
                  <ChevronRightIcon className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
