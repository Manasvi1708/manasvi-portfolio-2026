import { ReactNode, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion'
import type { Project } from '../../data/projects'

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, delay, ease: 'easeOut' }}>{children}</motion.div>
  )
}

export function Magnetic({ children }: { children: ReactNode }) {
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 15 }), sy = useSpring(y, { stiffness: 200, damping: 15 })
  return (
    <motion.div style={{ x: sx, y: sy, display: 'inline-block' }}
      onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * 0.2); y.set((e.clientY - r.top - r.height / 2) * 0.2) }}
      onMouseLeave={() => { x.set(0); y.set(0) }}>{children}</motion.div>
  )
}

type BP = { to?: string; href?: string; variant?: 'solid' | 'ghost'; sm?: boolean; download?: boolean; children: ReactNode }
export function Button({ to, href, variant = 'solid', sm, download, children }: BP) {
  const c = `inline-flex min-h-[44px] items-center gap-2 text-sm font-medium transition-colors duration-300 ${sm ? 'px-4 py-2' : 'px-6 py-3'} ` +
    (variant === 'solid' ? 'border border-chrome/30 bg-wine text-[#F3ECE8] hover:bg-[#6d2745]' : 'border border-fg/25 text-fg hover:border-gold hover:text-gold')
  if (to) return <Link to={to} className={c}>{children}</Link>
  const ext = !!href?.startsWith('http')
  return <a href={href} className={c} {...(download ? { download: true } : {})} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}</a>
}

export function SectionHead({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <Reveal className="mb-12 max-w-3xl">
      <h2 className="font-serif text-4xl leading-tight md:text-6xl">{title}</h2>
      {children && <p className="mt-4 text-lg text-muted">{children}</p>}
    </Reveal>
  )
}

export const Section = ({ id, children, className = '' }: { id?: string; children: ReactNode; className?: string }) => (
  <section id={id} className={`mx-auto max-w-7xl px-6 py-20 md:py-28 ${className}`}>{children}</section>
)

export function CountUp({ to, decimals = 0 }: { to: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(to); return }
    const t0 = performance.now(); let id = 0
    const f = (t: number) => { const p = Math.min((t - t0) / 1200, 1); setV(to * (1 - Math.pow(1 - p, 3))); if (p < 1) id = requestAnimationFrame(f) }
    id = requestAnimationFrame(f)
    return () => cancelAnimationFrame(id)
  }, [inView, to])
  return <span ref={ref}>{v.toFixed(decimals)}</span>
}

export function ProjectVisual({ p }: { p: Pick<Project, 'title' | 'image'> }) {
  if (p.image) return <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" className="h-full w-full object-cover object-top" />
  return (
    <div role="img" aria-label={`${p.title} (screenshot to be added)`} className="relative flex h-full w-full items-end overflow-hidden p-5"
      style={{ background: 'linear-gradient(135deg, rgb(var(--wine)), #250D18 70%)' }}>
      <svg aria-hidden className="absolute inset-0 h-full w-full opacity-30" viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice">
        {Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={20 + i * 20} cy={30 + ((i * 37) % 60)} r="2" fill="#D8B88C" />)}
        <path d="M20 30 L60 87 L100 46 L140 90 L180 55" stroke="#B8A6A9" strokeWidth=".6" fill="none" />
      </svg>
      <span className="relative font-serif text-lg italic text-[#E5DADD]">Screenshot coming soon</span>
    </div>
  )
}

export const Chip = ({ children, learning }: { children: ReactNode; learning?: boolean }) => (
  <li className={`border px-3 py-1 text-sm ${learning ? 'border-dashed border-fg/30 text-muted' : 'border-fg/20'}`}>{children}{learning && <span className="sr-only"> (learning)</span>}</li>
)
