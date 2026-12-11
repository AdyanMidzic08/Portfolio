import { motion } from 'motion/react'
import { ease } from '../lib'

const ticks = 'absolute inset-y-10 w-2.5 bg-[repeating-linear-gradient(to_bottom,var(--color-royal)_0_1px,transparent_1px_20px)] opacity-50'
const strip = 'chess absolute inset-x-[30px] h-2.5 opacity-70 motion-safe:animate-strip'
const view = { once: true, margin: '-15%' }

// The frame of the plates in the GitHub profile README: double border, ruler ticks, chess strips,
// gold corners and a label in the bottom strip. It draws itself in when scrolled into view.
// Needs a positioned parent; hidden on small screens.
export default function Plate({ label, bg = 'bg-surface', scan = false }: { label: string; bg?: string; scan?: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-2 hidden md:block" aria-hidden>
      <motion.i className="absolute inset-3 border border-royal/50" initial={{ clipPath: 'inset(0 50%)' }} whileInView={{ clipPath: 'inset(0 0%)' }} viewport={view} transition={{ duration: 1.2, ease }} />
      <motion.i className="absolute inset-[26px] border border-royal/30" initial={{ clipPath: 'inset(50% 0)' }} whileInView={{ clipPath: 'inset(0% 0)' }} viewport={view} transition={{ duration: 1.2, ease, delay: 0.15 }} />
      <i className={`${strip} top-[13px]`} />
      <i className={`${strip} bottom-[13px] [animation-direction:reverse]`} />
      <i className={`${ticks} left-3`} />
      <i className={`${ticks} right-3`} />
      <motion.i className="corners absolute inset-[26px] bg-transparent" initial={{ opacity: 0, scale: 1.04 }} whileInView={{ opacity: 1, scale: 1 }} viewport={view} transition={{ duration: 0.9, ease, delay: 0.4 }} />
      {scan && <i className="absolute inset-x-[27px] h-16 -translate-y-full bg-linear-to-b from-transparent to-accent/15 motion-safe:animate-scan motion-reduce:hidden" />}
      <motion.span
        className={`absolute bottom-1 left-1/2 -translate-x-1/2 px-8 font-mono text-[12px] text-royal uppercase dark:text-gold ${bg}`}
        initial={{ opacity: 0, letterSpacing: '.9em' }}
        whileInView={{ opacity: 1, letterSpacing: '.3em' }}
        viewport={view}
        transition={{ duration: 1, ease, delay: 0.5 }}
      >
        {label}
      </motion.span>
    </div>
  )
}
