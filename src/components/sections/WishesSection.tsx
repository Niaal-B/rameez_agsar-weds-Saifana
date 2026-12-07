import { useState } from 'react';
import { ChevronDownIcon, ChevronUpIcon, QuoteIcon, SparklesIcon } from 'lucide-react';
import { SectionHeading } from '../SectionHeading';
import { Reveal } from '../Reveal';
import { wishesConfig } from '../../data/invitation';
import type { WishItem } from '../../types/invitation';

type WishesSectionProps = {
  wishes: WishItem[];
  loading: boolean;
};

const INITIAL_VISIBLE = 4;

function formatWishDate(timestamp?: string): string | null {
  if (!timestamp) return null;
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function WishesSection({ wishes, loading }: WishesSectionProps) {
  const [expanded, setExpanded] = useState(false);

  const visibleWishes = expanded ? wishes : wishes.slice(0, INITIAL_VISIBLE);
  const hasMore = wishes.length > INITIAL_VISIBLE;

  return (
    <section className="bg-cream px-6 pb-16 pt-14" aria-label="Warm Wishes">
      <SectionHeading eyebrow={wishesConfig.eyebrow} title={wishesConfig.title} icon={SparklesIcon} />

      <Reveal delay={0.08}>
        <p className="mx-auto mt-6 max-w-[340px] text-center font-serif text-[1.08rem] italic leading-relaxed text-ink-soft">
          {wishesConfig.subtitle}
        </p>
      </Reveal>

      <div className="mt-8 space-y-4">
        {loading ? (
          [0, 1].map((idx) => (
            <div
              key={idx}
              className="relative animate-pulse bg-paper-card px-6 py-7 shadow-[0_8px_24px_rgba(90,52,18,0.08)]"
              aria-hidden="true">
              <div className="pointer-events-none absolute inset-2 border border-gold/20" />
              <div className="mx-auto h-3 w-3/4 rounded bg-gold/15" />
              <div className="mx-auto mt-2.5 h-3 w-1/2 rounded bg-gold/15" />
              <div className="mx-auto mt-5 h-2.5 w-28 rounded bg-gold/20" />
            </div>
          ))
        ) : wishes.length === 0 ? (
          <Reveal delay={0.12}>
            <div className="relative bg-paper-card px-6 py-8 text-center shadow-[0_8px_24px_rgba(90,52,18,0.08)]">
              <div className="pointer-events-none absolute inset-2 border border-gold/25" aria-hidden="true" />
              <QuoteIcon className="mx-auto h-5 w-5 text-gold/70" strokeWidth={1.4} aria-hidden="true" />
              <p className="mt-3 font-serif text-base italic leading-relaxed text-ink-soft">
                {wishesConfig.emptyMessage}
              </p>
            </div>
          </Reveal>
        ) : (
          visibleWishes.map((wish, index) => {
            const formattedDate = formatWishDate(wish.timestamp);
            return (
              <Reveal key={`${wish.name}-${wish.timestamp ?? index}`} delay={Math.min(index * 0.04, 0.2)}>
                <article className="relative bg-paper-card px-6 py-7 text-center shadow-[0_8px_24px_rgba(90,52,18,0.08)]">
                  <div className="pointer-events-none absolute inset-2 border border-gold/25" aria-hidden="true" />
                  <QuoteIcon className="mx-auto h-4 w-4 text-gold/75" strokeWidth={1.5} aria-hidden="true" />
                  <p className="relative mt-3 font-serif text-[1.08rem] italic leading-relaxed text-ink-deep">
                    “{wish.message}”
                  </p>
                  <div className="relative mt-4 flex flex-col items-center">
                    <span className="h-px w-10 bg-gold/40" aria-hidden="true" />
                    <p className="mt-3 font-display text-xs uppercase tracking-[0.22em] text-forest">
                      {wish.name}
                    </p>
                    {formattedDate && (
                      <p className="mt-1 font-sans text-[10px] uppercase tracking-[0.18em] text-ink-soft/70">
                        {formattedDate}
                      </p>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })
        )}
      </div>

      {!loading && hasMore && (
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full border border-gold/55 bg-paper-card px-5 py-2 font-sans text-xs uppercase tracking-[0.2em] text-forest transition-[background-color,transform] duration-150 ease-out hover:bg-gold/10 active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold">
            {expanded ? (
              <>
                Show Less
                <ChevronUpIcon className="h-3.5 w-3.5" aria-hidden="true" />
              </>
            ) : (
              <>
                View All Wishes ({wishes.length})
                <ChevronDownIcon className="h-3.5 w-3.5" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      )}
    </section>
  );
}

