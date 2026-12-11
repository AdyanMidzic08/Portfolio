import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useScroll, useTransform, type MotionValue } from 'motion/react'
import { ease, useLang, type Repo } from '../lib'
import { eyebrow, section } from '../ui'
import Plate from './Plate'

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  return <motion.span style={{ opacity }}>{word} </motion.span>
}

function Count({ to }: { to: number }) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.2, ease, onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, to])
  return <b className="block text-[clamp(54px,7vw,110px)] leading-none font-extrabold tracking-[-.05em] text-ink tabular-nums" ref={ref}>{n}</b>
}

function Fact({ to, label, i }: { to: number; label: string; i: number }) {
  return <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease, delay: i * 0.12 }} className="border-line p-6 not-first:border-t md:not-first:border-t-0 md:not-first:border-l"><Count to={to} /><span className="mt-2 block font-mono text-[12px] tracking-[.06em] text-muted">{label}</span></motion.div>
}

export default function About({ repos }: { repos: Repo[] }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 55%'] })
  const { t } = useLang()
  const words = t.aboutText.split(' ')
  return (
    <section id="about" className={`${section} relative`}>
      <Plate label={t.about} />
      <h2 className={eyebrow}>{t.about}</h2>
      <div className="grid grid-cols-1 items-center gap-[clamp(28px,5vw,80px)] md:grid-cols-[1fr_minmax(240px,min(27vw,400px))]">
        <p className="text-[clamp(30px,4.3vw,72px)] leading-[1.04] font-semibold tracking-[-.035em]" ref={ref} aria-label={t.aboutText}>
          <span aria-hidden>{words.map((w, i) => <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />)}</span>
        </p>
        <motion.div
          className="corners max-w-80 overflow-hidden border border-line bg-panel p-2 md:max-w-none"
          initial={{ clipPath: 'inset(100% 0 0 0)' }}
          whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 1.1, ease }}
        >
          <motion.img
            className="h-auto w-full"
            src={`${import.meta.env.BASE_URL}assets/Adyan.jpeg`}
            alt={t.photoAlt}
            width={400}
            height={400}
            loading="lazy"
            initial={{ scale: 1.25 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 1.4, ease }}
          />
        </motion.div>
      </div>
      <div className="mt-[50px] grid grid-cols-1 border-[1.5px] border-ink md:mt-20 md:grid-cols-3">
        <Fact i={0} to={repos.length || 12} label={t.factRepos} />
        <Fact i={1} to={1} label={t.factInternship} />
        <Fact i={2} to={2024} label={t.factStart} />
      </div>
    </section>
  )
}
