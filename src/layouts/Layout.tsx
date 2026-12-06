import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import Nav from '../components/navigation/Nav'
import Footer from '../components/navigation/Footer'

function Cursor() {
  const x = useMotionValue(-100), y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40 }), sy = useSpring(y, { stiffness: 500, damping: 40 })
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return
    setOn(true)
    const m = (e: MouseEvent) => { x.set(e.clientX - 14); y.set(e.clientY - 14) }
    addEventListener('mousemove', m); return () => removeEventListener('mousemove', m)
  }, [x, y])
  return on ? <motion.div aria-hidden style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-[100] h-7 w-7 rounded-full border border-gold/70" /> : null
}

export default function Layout() {
  const { pathname } = useLocation()
  const [loading, setLoading] = useState(() => { try { return !sessionStorage.getItem('seen') } catch { return false } })
  const [showTop, setShowTop] = useState(false)
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  useEffect(() => {
    if (!loading) return
    const t = setTimeout(() => { setLoading(false); try { sessionStorage.setItem('seen', '1') } catch { /* ignore */ } }, 1100)
    return () => clearTimeout(t)
  }, [loading])
  useEffect(() => { const f = () => setShowTop(scrollY > 600); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-gold focus:p-3 focus:text-bg">Skip to content</a>
      <AnimatePresence>
        {loading && (
          <motion.div exit={{ opacity: 0 }} transition={{ duration: 0.6 }} className="fixed inset-0 z-[150] grid place-items-center bg-[#250D18]" role="status" aria-label="Loading">
            <motion.p initial={{ opacity: 0, letterSpacing: '0.4em' }} animate={{ opacity: 1, letterSpacing: '0.05em' }} transition={{ duration: 0.9 }} className="font-display text-4xl font-bold text-[#F3ECE8]">MANASVI<span className="text-[#D8B88C]">.</span></motion.p>
          </motion.div>
        )}
      </AnimatePresence>
      <Cursor />
      <Nav />
      <motion.main id="main" key={pathname} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}><Outlet /></motion.main>
      <Footer />
      {showTop && <button onClick={() => scrollTo({ top: 0 })} aria-label="Back to top" className="fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center border border-fg/25 bg-bg/80 backdrop-blur hover:border-gold hover:text-gold"><ArrowUp size={18} /></button>}
    </MotionConfig>
  )
}
