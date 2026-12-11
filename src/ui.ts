// Tailwind class groups shared by several sections.
export const section = 'px-gut py-[clamp(90px,14vh,170px)]'
export const eyebrow = "mb-[30px] font-mono before:mr-2.5 before:text-royal before:content-['♜'] dark:before:text-gold after:ml-1 after:content-['_'] motion-safe:after:animate-blink text-[12px] font-medium tracking-[.22em] text-accent-text uppercase"
export const cta = 'flex flex-wrap items-center gap-2.5'

const button = 'inline-block rounded-full border font-semibold whitespace-nowrap transition-colors duration-200'
const small = 'px-[22px] py-[13px] text-[15px]'
const big = 'px-[30px] py-[17px] text-[18px]'

export const primaryButton = `${button} ${small} border-accent bg-accent text-white hover:border-ink hover:bg-ink hover:text-surface`
export const ghostButton = `${button} ${small} border-ink bg-surface/70 text-ink backdrop-blur-[8px] hover:bg-ink hover:text-surface`
export const contactButton = `${button} ${big} border-gold bg-gold text-night hover:border-white hover:bg-white`
export const contactGhostButton = `${button} ${big} border-white/70 bg-transparent text-white hover:bg-white hover:text-night`
