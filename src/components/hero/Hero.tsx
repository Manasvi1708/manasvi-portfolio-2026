import { Component, ReactNode, Suspense, lazy, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Button, Magnetic } from '../common/ui'
import { site } from '../../data/profile'

const Scene = lazy(() => import('../three/Scene'))

function can3D() {
  const nav = navigator as Navigator & { connection?: { saveData?: boolean } }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || innerWidth < 1024) return false
  if (nav.connection?.saveData || (nav.hardwareConcurrency || 4) < 4) return false
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')) } catch { return false }
}

class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? null : this.props.children }
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const [three] = useState(can3D)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const sceneOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 80])
  return (
    <section ref={ref} aria-labelledby="hero-title" className="relative min-h-screen overflow-hidden pb-20 pt-28">
      <div aria-hidden className="absolute inset-0" style={{ background: 'radial-gradient(60% 55% at 78% 42%, rgb(var(--wine) / .4), transparent 70%)' }} />
      {three && (
        <motion.div aria-hidden style={{ opacity: sceneOpacity }} className="pointer-events-none absolute inset-0">
          <Boundary><Suspense fallback={null}><Scene /></Suspense></Boundary>
        </motion.div>
      )}
      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-11rem)] max-w-7xl items-center gap-12 px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="font-serif text-2xl italic text-gold">Hello, I'm</motion.p>
          <h1 id="hero-title" className="mt-2 font-display font-bold leading-[.95] tracking-tight text-[clamp(2.4rem,6vw,5.5rem)]">
            {['MANASVI', 'MAHESH GOME'].map((l, i) => (
              <span key={l} className="block overflow-hidden">
                <motion.span className={`block ${i ? 'outline-text' : ''}`} initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.3 + i * 0.12, ease: 'easeOut' }}>{l}</motion.span>
              </span>
            ))}
          </h1>
          <p className="mt-4 text-muted">Creative problem solver and technology enthusiast.</p>
          <p className="mt-8 max-w-2xl font-serif text-3xl leading-tight md:text-5xl">Engineering Ideas. Building Intelligent Experiences.</p>
          <p className="mt-6 max-w-xl text-lg text-muted">Computer Engineering student exploring full-stack development, artificial intelligence and emerging technologies to build practical solutions.</p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Magnetic><Button to="/projects">Explore My Work</Button></Magnetic>
            <Magnetic><Button href={site.resume} variant="ghost" download>Download Resume</Button></Magnetic>
            <Link2 />
          </div>
          {site.availability.show && (
            <p className="mt-8 inline-flex items-center gap-2 text-sm text-muted"><span aria-hidden className="h-2 w-2 rounded-full bg-gold" />{site.availability.label}</p>
          )}
        </div>
        <motion.div style={{ y: photoY }} className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
          <div aria-hidden className="absolute -left-4 -top-4 h-full w-full border border-gold/60" />
          <motion.div initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} transition={{ duration: 1.1, delay: 0.4, ease: 'easeOut' }} className="relative aspect-[4/5] overflow-hidden bg-surface">
            <img src={site.photo} alt="Portrait of Manasvi Mahesh Gome" className="h-full w-full object-cover object-top" />
          </motion.div>
          <p className="absolute -bottom-5 -left-3 hidden border border-fg/15 bg-bg/85 px-4 py-3 font-serif text-lg italic backdrop-blur md:block">Computer Engineering · University of Mumbai</p>
        </motion.div>
      </div>
      <a href="#intro" aria-label="Scroll to introduction" className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-sm text-muted">
        Scroll<span aria-hidden className="scrollcue h-10 w-px bg-gold" />
      </a>
    </section>
  )
}
const Link2 = () => <Magnetic><Link to="/contact" className="inline-flex min-h-[44px] items-center px-2 text-sm font-medium underline decoration-gold underline-offset-8 hover:text-gold">Let's Connect</Link></Magnetic>
