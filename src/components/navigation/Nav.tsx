import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, Moon, Sun, X } from 'lucide-react'
import { nav, site } from '../../data/profile'
import { useTheme } from '../../hooks/useTheme'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const { dark, toggle } = useTheme()
  const link = ({ isActive }: { isActive: boolean }) => `relative py-2 text-sm transition-colors hover:text-gold ${isActive ? 'text-gold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-gold' : ''}`
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-fg/10 bg-bg/75 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="font-display text-xl font-bold tracking-tight" aria-label="Manasvi, home">{site.logo}</Link>
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {nav.map((n) => <NavLink key={n.to} to={n.to} end={n.to === '/'} className={link}>{n.label}</NavLink>)}
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={toggle} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} className="grid h-11 w-11 place-items-center hover:text-gold">{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
          <a href={site.resume} download className="hidden min-h-[44px] items-center gap-2 border border-fg/25 px-4 text-sm hover:border-gold hover:text-gold sm:inline-flex"><Download size={16} aria-hidden />Resume</a>
          <button className="grid h-11 w-11 place-items-center md:hidden" aria-expanded={open} aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav aria-label="Mobile" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-fg/10 bg-bg md:hidden">
            <div className="flex flex-col px-6 py-4">
              {nav.map((n) => <NavLink key={n.to} to={n.to} end={n.to === '/'} onClick={() => setOpen(false)} className={({ isActive }) => `min-h-[48px] py-3 font-serif text-2xl ${isActive ? 'text-gold' : ''}`}>{n.label}</NavLink>)}
              <a href={site.resume} download className="min-h-[48px] py-3 text-muted">Download resume</a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
