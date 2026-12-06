import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDownIcon } from 'lucide-react';
import { GoldDust } from './GoldDust';
import { heroCard, invitation } from '../data/invitation';
import type { Stage } from '../types/invitation';

type InvitationCardProps = {
  stage: Stage;
};

const ease = [0.23, 1, 0.32, 1] as const;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.055, delayChildren: 0.18 } }
};

const item = {
  hidden: { opacity: 0, y: 8, filter: 'blur(3px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.5, ease } }
};

// Names "written" in with a left-to-right wipe
const ink = {
  hidden: { clipPath: 'inset(-25% 100% -25% -5%)', opacity: 0.4 },
  show: { clipPath: 'inset(-25% -5% -25% -5%)', opacity: 1, transition: { duration: 1.05, ease: [0.65, 0, 0.35, 1] } }
};

function BotanicalCorner({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true">
      <g stroke="#c99c5e" strokeWidth="1.05" strokeLinecap="round" strokeLinejoin="round" opacity="0.72">
        {/* Main sweeping stems */}
        <path d="M222 -6 C196 36, 178 86, 164 152" />
        <path d="M224 18 C176 42, 128 72, 92 104" />
        <path d="M206 78 C178 122, 160 166, 146 218" />

        {/* Leaves along upper-left branch */}
        <path d="M188 18 C166 12, 148 22, 144 38 C162 40, 178 32, 188 18 Z" />
        <path d="M188 18 L152 33" />
        <path d="M166 44 C144 38, 128 48, 124 64 C142 66, 158 58, 166 44 Z" />
        <path d="M166 44 L132 59" />
        <path d="M140 62 C116 58, 100 68, 96 86 C114 88, 130 78, 140 62 Z" />
        <path d="M140 62 L104 80" />
        <path d="M114 84 C94 84, 80 96, 80 112 C96 110, 108 100, 114 84 Z" />
        <path d="M114 84 L86 106" />

        {/* Leaves on upper-right side */}
        <path d="M202 28 C216 42, 214 62, 198 72 C192 56, 194 40, 202 28 Z" />
        <path d="M202 28 L200 64" />
        <path d="M186 58 C206 68, 210 88, 194 102 C182 88, 180 72, 186 58 Z" />
        <path d="M186 58 L192 94" />

        {/* Leaves along middle stem */}
        <path d="M174 88 C152 84, 134 96, 128 114 C148 116, 166 106, 174 88 Z" />
        <path d="M174 88 L136 108" />
        <path d="M182 104 C202 114, 208 134, 192 148 C180 134, 176 118, 182 104 Z" />
        <path d="M182 104 L190 140" />
        <path d="M166 126 C144 126, 128 138, 124 156 C142 156, 158 144, 166 126 Z" />
        <path d="M166 126 L132 149" />
        <path d="M174 146 C192 158, 194 176, 180 188 C170 174, 168 160, 174 146 Z" />
        <path d="M174 146 L179 180" />

        {/* Lower trailing leaves */}
        <path d="M158 168 C138 172, 126 186, 126 204 C142 200, 154 186, 158 168 Z" />
        <path d="M158 168 L132 197" />
        <path d="M156 196 C168 210, 166 228, 152 238 C144 224, 146 210, 156 196 Z" />
        <path d="M156 196 L152 230" />

        {/* Detached floating accent leaf */}
        <path d="M118 142 C110 150, 110 162, 118 170 C124 162, 124 150, 118 142 Z" />
      </g>
    </svg>
  );
}

export function InvitationCard({ stage }: InvitationCardProps) {
  const reduce = useReducedMotion();
  const visible = stage === 'opening' || stage === 'revealed';
  const revealed = stage === 'revealed';

  return (
    <motion.article
      className="absolute inset-0 z-10 overflow-hidden bg-[#6b333a]"
      style={{
        backgroundImage:
          'radial-gradient(circle at 50% 42%, rgba(122, 60, 68, 0.72) 0%, rgba(107, 51, 58, 0.96) 62%, rgba(84, 38, 44, 1) 100%)'
      }}
      initial={false}
      animate={{ opacity: visible ? 1 : 0, scale: revealed ? 1 : 0.88 }}
      transition={{ duration: revealed ? 0.9 : 0.4, ease }}
      aria-label={`Wedding invitation of ${invitation.groom} and ${invitation.bride}`}>

      {/* Botanical corner flourishes */}
      <BotanicalCorner className="pointer-events-none absolute -right-2 -top-2 h-[38%] w-auto select-none" />
      <BotanicalCorner className="pointer-events-none absolute -bottom-2 -left-2 h-[38%] w-auto rotate-180 select-none" />

      {/* Warm light spilling out as the doors part */}
      <motion.div
        className="pointer-events-none absolute inset-0 bg-ivory"
        initial={false}
        animate={{ opacity: stage === 'opening' ? [0, 0.45, 0] : 0 }}
        transition={{ duration: 1.6, ease: 'easeOut' }}
        aria-hidden="true" />

      <GoldDust count={14} active={revealed} />

      <motion.div
        className="relative flex h-full flex-col items-center justify-center px-6 pb-14 pt-6 text-center text-white"
        variants={container}
        initial="hidden"
        animate={visible ? 'show' : 'hidden'}>

        {/* Bismillah translation */}
        <motion.p
          variants={item}
          className="font-sans text-[clamp(0.58rem,2.4vw,0.7rem)] font-normal uppercase leading-snug tracking-[0.08em] text-white/95">
          {heroCard.bismillahLines[0]}
          <br />
          {heroCard.bismillahLines[1]}
        </motion.p>

        {/* Hosts */}
        <motion.p
          variants={item}
          className="mt-[clamp(0.45rem,1.4vh,0.85rem)] font-serif text-[clamp(1.05rem,4.7vw,1.38rem)] font-medium italic leading-tight text-white">
          {heroCard.hosts}
        </motion.p>

        {/* Address & Mobile */}
        <motion.p
          variants={item}
          className="mt-1 font-sans text-[clamp(0.68rem,3vw,0.82rem)] font-normal leading-snug tracking-[0.02em] text-white/95">
          {heroCard.address}
          <br />
          {heroCard.mobile}
        </motion.p>

        {/* Invitation line */}
        <motion.p
          variants={item}
          className="mt-[clamp(0.55rem,1.8vh,1rem)] font-serif text-[clamp(0.82rem,3.6vw,1.02rem)] italic leading-snug text-white/95">
          {heroCard.inviteLines[0]}
          <br />
          {heroCard.inviteLines[1]}
        </motion.p>

        {/* Groom & Bride */}
        <motion.h1
          className="mt-[clamp(0.5rem,1.6vh,0.95rem)] flex flex-col items-center"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.25 } } }}>
          <motion.span
            variants={ink}
            className="-my-1 whitespace-nowrap px-3 py-1 font-script text-[clamp(2.05rem,9.2vw,2.75rem)] leading-[1.28] text-[#d6b36c] drop-shadow-[0_1px_2px_rgba(0,0,0,0.22)]">
            {heroCard.groom}
          </motion.span>

          <motion.span
            variants={item}
            className="mt-0.5 font-serif text-[clamp(0.68rem,2.85vw,0.8rem)] italic leading-snug text-white/90">
            {heroCard.groomGrandparents[0]}
            <br />
            {heroCard.groomGrandparents[1]}
          </motion.span>

          <motion.span
            variants={item}
            className="my-[clamp(0.1rem,0.5vh,0.3rem)] font-serif text-[clamp(1.15rem,4.8vw,1.45rem)] italic leading-none text-white/95">
            &amp;
          </motion.span>

          <motion.span
            variants={ink}
            className="-my-1 whitespace-nowrap px-3 py-1 font-script text-[clamp(2.05rem,9.2vw,2.75rem)] leading-[1.28] text-[#d6b36c] drop-shadow-[0_1px_2px_rgba(0,0,0,0.22)]">
            {heroCard.bride}
          </motion.span>

          <motion.span
            variants={item}
            className="mt-0.5 font-serif text-[clamp(0.68rem,2.85vw,0.8rem)] italic leading-snug text-white/90">
            {heroCard.brideParents[0]}
            <br />
            {heroCard.brideParents[1]}
          </motion.span>
        </motion.h1>

        {/* Insha Allah / Nikah After Maghrib */}
        <motion.div variants={item} className="mt-[clamp(0.45rem,1.4vh,0.85rem)]">
          <p className="font-serif text-[clamp(0.95rem,4.2vw,1.2rem)] italic leading-tight text-white">
            {heroCard.inshaAllah}
          </p>
          <p className="mt-0.5 font-serif text-[clamp(0.95rem,4.2vw,1.2rem)] italic leading-tight text-white">
            {heroCard.ceremonyLine}
          </p>
        </motion.div>

        {/* Date Lockup: JAN / SATURDAY | 09 | AT 6:30 PM / 2027 */}
        <motion.div
          variants={item}
          className="mt-[clamp(0.4rem,1.2vh,0.75rem)] flex w-full max-w-[310px] flex-col items-center">
          <span className="font-sans text-[clamp(0.75rem,3.2vw,0.9rem)] uppercase tracking-[0.14em] text-white">
            {heroCard.date.month}
          </span>

          <div className="mt-0.5 grid w-full grid-cols-[1fr_auto_1fr] items-center gap-2.5">
            <span className="border-y border-[#2d1215]/70 py-1 font-sans text-[clamp(0.72rem,3.1vw,0.88rem)] uppercase tracking-[0.06em] text-white">
              {heroCard.date.dayOfWeek}
            </span>
            <time
              dateTime={invitation.dateIso}
              className="px-1 font-sans text-[clamp(1.65rem,7.2vw,2.15rem)] font-semibold leading-none tracking-[0.02em] text-white">
              {heroCard.date.day}
            </time>
            <span className="border-y border-[#2d1215]/70 py-1 font-sans text-[clamp(0.72rem,3.1vw,0.88rem)] uppercase tracking-[0.06em] text-white">
              {heroCard.date.time}
            </span>
          </div>

          <span className="mt-0.5 font-sans text-[clamp(0.75rem,3.2vw,0.9rem)] tracking-[0.1em] text-white">
            {heroCard.date.year}
          </span>
        </motion.div>

        {/* Reception & Best Wishes */}
        <motion.p
          variants={item}
          className="mt-[clamp(0.45rem,1.4vh,0.85rem)] font-serif text-[clamp(0.84rem,3.6vw,1.02rem)] italic leading-snug text-white">
          {heroCard.reception}
        </motion.p>

        <motion.p
          variants={item}
          className="mt-[clamp(0.3rem,1vh,0.6rem)] font-serif text-[clamp(0.72rem,3vw,0.86rem)] italic leading-snug text-white/90">
          {heroCard.bestWishes}
        </motion.p>
      </motion.div>

      {/* Scroll hint */}
      {revealed &&
      <motion.div
        className="pointer-events-none absolute inset-x-0 bottom-3 flex flex-col items-center text-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
        aria-hidden="true">

          <span className="font-sans text-[9px] uppercase tracking-[0.4em] text-white/75">Scroll</span>
          <motion.span animate={reduce ? undefined : { y: [0, 5, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}>
            <ChevronDownIcon className="h-4 w-4" />
          </motion.span>
        </motion.div>
      }
    </motion.article>);
}
