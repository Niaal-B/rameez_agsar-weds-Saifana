import { useState, type FormEvent } from 'react';
import { CheckCircle2Icon, Loader2Icon, MailCheckIcon, SendIcon, UsersIcon } from 'lucide-react';
import { SectionHeading } from '../SectionHeading';
import { Reveal } from '../Reveal';
import { rsvp } from '../../data/invitation';
import type { WishItem } from '../../types/invitation';

type Attendance = 'yes' | 'no';

type RsvpSectionProps = {
  onWishSubmitted?: (wish: WishItem) => void;
};

const GUEST_COUNTS = ['1', '2', '3', '4', '5', '6+'] as const;

export function RsvpSection({ onWishSubmitted }: RsvpSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [attending, setAttending] = useState<Attendance>('yes');
  const [guests, setGuests] = useState<string>('1');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName) {
      setError('Please enter your name.');
      return;
    }
    if (!trimmedPhone) {
      setError('Please enter your phone or WhatsApp number.');
      return;
    }
    if (!rsvp.endpoint) {
      setError('RSVP spreadsheet endpoint is not configured yet. Please set VITE_RSVP_ENDPOINT.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        name: trimmedName,
        phone: trimmedPhone,
        attending: attending === 'yes' ? 'Joyfully Accepts' : 'Regretfully Declines',
        guests: attending === 'yes' ? guests : '0',
        message: message.trim()
      };

      const res = await fetch(rsvp.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        throw new Error(`Request failed (${res.status})`);
      }

      if (payload.message && onWishSubmitted) {
        onWishSubmitted({
          name: payload.name,
          message: payload.message,
          timestamp: new Date().toISOString()
        });
      }

      setSubmitted(true);
    } catch {
      setError('Unable to send your RSVP right now. Please try again in a moment.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setName('');
    setPhone('');
    setAttending('yes');
    setGuests('1');
    setMessage('');
    setError(null);
    setSubmitted(false);
  };

  return (
    <section className="bg-paper px-6 pb-16 pt-14" aria-label="RSVP">
      <SectionHeading eyebrow={rsvp.eyebrow} title={rsvp.title} icon={MailCheckIcon} />

      <Reveal delay={0.08}>
        <p className="mx-auto mt-6 max-w-[340px] text-center font-serif text-[1.08rem] italic leading-relaxed text-ink-soft">
          {rsvp.subtitle}
        </p>
      </Reveal>

      <Reveal className="mt-8" delay={0.14}>
        <div className="relative bg-paper-card px-6 py-8 shadow-[0_12px_32px_rgba(90,52,18,0.1)]">
          <div className="pointer-events-none absolute inset-2 border border-gold/25" aria-hidden="true" />

          {submitted ? (
            <div className="relative py-4 text-center">
              <CheckCircle2Icon className="mx-auto h-10 w-10 text-forest" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl tracking-[0.08em] text-ink-deep">{rsvp.successTitle}</h3>
              <p className="mt-2 font-serif text-base italic leading-relaxed text-ink-soft">
                {rsvp.successMessage}
              </p>
              <button
                type="button"
                onClick={resetForm}
                className="mt-6 inline-flex items-center justify-center rounded-full border border-gold/50 px-5 py-2 font-sans text-xs uppercase tracking-[0.2em] text-forest transition-[background-color,transform] duration-150 ease-out hover:bg-gold/10 active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold">
                Submit Another Response
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="relative space-y-5 text-left" noValidate>
              <div>
                <label htmlFor="rsvp-name" className="block font-sans text-[10px] uppercase tracking-[0.25em] text-ink-soft">
                  Full Name *
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="mt-1.5 w-full border border-gold/35 bg-paper px-3.5 py-2.5 font-sans text-sm text-ink-deep placeholder:text-ink-soft/45 focus:border-gold focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="rsvp-phone" className="block font-sans text-[10px] uppercase tracking-[0.25em] text-ink-soft">
                  Phone / WhatsApp *
                </label>
                <input
                  id="rsvp-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 9876543210"
                  className="mt-1.5 w-full border border-gold/35 bg-paper px-3.5 py-2.5 font-sans text-sm text-ink-deep placeholder:text-ink-soft/45 focus:border-gold focus:outline-none"
                />
              </div>

              <div>
                <span className="block font-sans text-[10px] uppercase tracking-[0.25em] text-ink-soft">
                  Will You Attend?
                </span>
                <div className="mt-1.5 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setAttending('yes')}
                    aria-pressed={attending === 'yes'}
                    className={`border px-3 py-2.5 font-sans text-xs uppercase tracking-[0.12em] transition-colors ${
                      attending === 'yes'
                        ? 'border-forest bg-forest text-ivory'
                        : 'border-gold/35 bg-paper text-ink-soft hover:border-gold'
                    }`}>
                    Joyfully Accepts
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttending('no')}
                    aria-pressed={attending === 'no'}
                    className={`border px-3 py-2.5 font-sans text-xs uppercase tracking-[0.12em] transition-colors ${
                      attending === 'no'
                        ? 'border-forest bg-forest text-ivory'
                        : 'border-gold/35 bg-paper text-ink-soft hover:border-gold'
                    }`}>
                    Unable to Attend
                  </button>
                </div>
              </div>

              {attending === 'yes' && (
                <div>
                  <span className="flex items-center gap-1.5 font-sans text-[10px] uppercase tracking-[0.25em] text-ink-soft">
                    <UsersIcon className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    Number of Guests
                  </span>
                  <div className="mt-1.5 grid grid-cols-6 gap-1.5">
                    {GUEST_COUNTS.map((count) => (
                      <button
                        key={count}
                        type="button"
                        onClick={() => setGuests(count)}
                        aria-pressed={guests === count}
                        className={`border py-2 font-sans text-xs transition-colors ${
                          guests === count
                            ? 'border-forest bg-forest text-ivory'
                            : 'border-gold/35 bg-paper text-ink-soft hover:border-gold'
                        }`}>
                        {count}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="rsvp-message" className="block font-sans text-[10px] uppercase tracking-[0.25em] text-ink-soft">
                  Message / Duas (Optional)
                </label>
                <textarea
                  id="rsvp-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your blessings for the couple..."
                  className="mt-1.5 w-full resize-none border border-gold/35 bg-paper px-3.5 py-2.5 font-sans text-sm text-ink-deep placeholder:text-ink-soft/45 focus:border-gold focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="border border-red-300 bg-red-50 px-3 py-2 font-sans text-xs text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-gold/60 bg-forest px-6 py-3 font-sans text-xs uppercase tracking-[0.25em] text-ivory transition-[background-color,transform,opacity] duration-150 ease-out hover:bg-night active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-65 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold">
                {submitting ? (
                  <>
                    <Loader2Icon className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Sending...
                  </>
                ) : (
                  <>
                    <SendIcon className="h-4 w-4 text-gold-light" aria-hidden="true" />
                    Send RSVP
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </Reveal>
    </section>
  );
}

