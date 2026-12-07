import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { SparklesIcon, XIcon } from 'lucide-react';
import { SectionHeading } from '../SectionHeading';
import { GoldDust } from '../GoldDust';
import { Reveal } from '../Reveal';
import { wishesConfig } from '../../data/invitation';
import type { WishItem } from '../../types/invitation';

type WishesSectionProps = {
  wishes: WishItem[];
  loading: boolean;
};

function EditorialWish({
  wish,
  onSelect
}: {
  wish: WishItem;
  onSelect: (wish: WishItem) => void;
}) {
  return (
    <div className="flex shrink-0 items-center">
      <button
        type="button"
        onClick={() => onSelect(wish)}
        className="group flex w-[270px] shrink-0 flex-col items-center px-6 py-3 text-center transition-opacity duration-200 hover:opacity-85 focus:outline-none focus-visible:ring-1 focus-visible:ring-gold-light">
        <p className="line-clamp-3 font-serif text-[1.18rem] italic leading-[1.6] text-ivory/95">
          “{wish.message}”
        </p>
        <p className="mt-3.5 font-display text-[10px] uppercase tracking-[0.3em] text-gold-light">
          — {wish.name}
        </p>
      </button>

      {/* Hairline gold divider between wishes */}
      <span
        className="h-16 w-px shrink-0 bg-gradient-to-b from-transparent via-gold/40 to-transparent"
        aria-hidden="true"
      />
    </div>
  );
}

function EditorialStream({
  items,
  reverse = false,
  duration = 28,
  paused,
  onSelect
}: {
  items: WishItem[];
  reverse?: boolean;
  duration?: number;
  paused: boolean;
  onSelect: (wish: WishItem) => void;
}) {
  const reduceMotion = useReducedMotion();
  const base = items.length < 3 ? [...items, ...items, ...items] : items;
  const track = [...base, ...base];

  if (reduceMotion) {
    return (
      <div className="flex overflow-x-auto px-4 py-2 [scrollbar-width:none]">
        {items.map((wish, idx) => (
          <EditorialWish key={`${wish.name}-${idx}`} wish={wish} onSelect={onSelect} />
        ))}
      </div>
    );
  }

  return (
    <div className="overflow-hidden py-1">
      <motion.div
        className="flex w-max items-center"
        animate={paused ? undefined : { x: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }}
        transition={{
          x: {
            duration,
            repeat: Infinity,
            ease: 'linear'
          }
        }}>
        {track.map((wish, idx) => (
          <EditorialWish key={`${wish.name}-${idx}`} wish={wish} onSelect={onSelect} />
        ))}
      </motion.div>
    </div>
  );
}

export function WishesSection({ wishes, loading }: WishesSectionProps) {
  const [paused, setPaused] = useState(false);
  const [selectedWish, setSelectedWish] = useState<WishItem | null>(null);

  const topRow = wishes.length >= 4 ? wishes.filter((_, i) => i % 2 === 0) : wishes;
  const bottomRow = wishes.length >= 4 ? wishes.filter((_, i) => i % 2 === 1) : [];

  return (
    <section className="relative overflow-hidden bg-forest pb-16 pt-14" aria-label="Warm Wishes">
      <GoldDust count={14} />

      <div className="relative px-6">
        <SectionHeading eyebrow={wishesConfig.eyebrow} title={wishesConfig.title} icon={SparklesIcon} tone="dark" />

        <Reveal delay={0.08}>
          <p className="mx-auto mt-4 max-w-[320px] text-center font-serif text-[1.05rem] italic leading-relaxed text-ivory/70">
            {wishesConfig.subtitle}
          </p>
        </Reveal>
      </div>

      <div
        className="relative mt-9"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}>
        {loading ? (
          <div className="flex justify-center gap-10 overflow-hidden px-6 py-4" aria-hidden="true">
            {[0, 1].map((idx) => (
              <div key={idx} className="flex w-[220px] shrink-0 animate-pulse flex-col items-center">
                <div className="h-3 w-4/5 rounded bg-gold/20" />
                <div className="mt-2.5 h-3 w-3/5 rounded bg-gold/20" />
                <div className="mt-4 h-2.5 w-24 rounded bg-gold/25" />
              </div>
            ))}
          </div>
        ) : wishes.length === 0 ? (
          <div className="px-6 py-6 text-center">
            <Reveal delay={0.12}>
              <p className="mx-auto max-w-[300px] font-serif text-base italic leading-relaxed text-ivory/75">
                {wishesConfig.emptyMessage}
              </p>
            </Reveal>
          </div>
        ) : wishes.length === 1 ? (
          <div className="flex justify-center px-6">
            <EditorialWish wish={wishes[0]} onSelect={setSelectedWish} />
          </div>
        ) : (
          <div className="relative space-y-5">
            {/* Soft edge fade */}
            <div
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-forest to-transparent"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-forest to-transparent"
              aria-hidden="true"
            />

            <EditorialStream
              items={topRow}
              duration={Math.max(20, topRow.length * 6.5)}
              paused={paused || Boolean(selectedWish)}
              onSelect={setSelectedWish}
            />
            {bottomRow.length > 0 && (
              <>
                <div className="mx-auto h-px w-24 bg-gold/25" aria-hidden="true" />
                <EditorialStream
                  items={bottomRow}
                  reverse
                  duration={Math.max(24, bottomRow.length * 7.5)}
                  paused={paused || Boolean(selectedWish)}
                  onSelect={setSelectedWish}
                />
              </>
            )}
          </div>
        )}
      </div>

      {/* Minimal full-wish overlay when tapped */}
      <AnimatePresence>
        {selectedWish && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedWish(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-night/85 px-8 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={`Wish from ${selectedWish.name}`}>
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 6, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[340px] py-8 text-center">
              <button
                type="button"
                onClick={() => setSelectedWish(null)}
                aria-label="Close wish"
                className="mx-auto mb-6 flex h-8 w-8 items-center justify-center rounded-full border border-gold/40 text-gold-light transition-colors hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-light">
                <XIcon className="h-4 w-4" aria-hidden="true" />
              </button>

              <p className="font-serif text-[1.35rem] italic leading-[1.65] text-ivory">
                “{selectedWish.message}”
              </p>

              <p className="mt-6 font-display text-xs uppercase tracking-[0.3em] text-gold-light">
                — {selectedWish.name}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
