import { motion, useScroll, useSpring, useTransform, useVelocity } from 'motion/react'
import { TECH } from '../data'
import { useLang } from '../lib'

const entries = Object.entries(TECH)
// What I use most, drawn in red like the tech stack plate in the profile README.
const CORE = ['TypeScript', 'React', 'Next.js', 'Node.js', 'Express', 'MySQL', 'Docker', 'Git']

export default function Marquee() {
  const { t } = useLang()
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 300 })
  const skewX = useTransform(velocity, [-2500, 2500], [-12, 12], { clamp: true })
  return (
    <div className="overflow-hidden border-y border-line bg-panel py-6" role="img" aria-label={`${t.techStack}: ${Object.keys(TECH).join(', ')}`}>
      <motion.div style={{ skewX }}>
        <motion.div className="flex w-max text-[clamp(38px,4.6vw,64px)]" aria-hidden animate={{ x: ['0%', '-50%'] }} transition={{ duration: 34, ease: 'linear', repeat: Infinity }}>
          {[...entries, ...entries].map(([name, Icon], i) => (
            <span className="mx-[clamp(10px,1.2vw,18px)] flex flex-col items-center gap-2" key={i} title={name}>
              <span className={`flex size-[1.7em] items-center justify-center border-[1.5px] text-[.62em] transition-[translate,border-color,color] duration-300 hover:-translate-y-1.5 hover:border-gold hover:text-gold ${CORE.includes(name) ? 'border-accent text-accent-text' : 'border-royal/60'}`}><Icon /></span>
              <span className={`font-mono text-[11px] ${CORE.includes(name) ? 'text-ink' : 'text-muted'}`}>{name}</span>
            </span>
          ))}
        </motion.div>
      </motion.div>
    </div>
  )
}
