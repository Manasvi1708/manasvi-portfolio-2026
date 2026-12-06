import { Link } from 'react-router-dom'
import { Github, Linkedin, Mail } from 'lucide-react'
import { nav, site } from '../../data/profile'

export default function Footer() {
  return (
    <footer className="border-t border-fg/10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-2xl font-bold">{site.logo}</p>
          <p className="mt-2 max-w-xs text-sm text-muted">{site.name}. Computer Engineering student, full-stack developer and AI enthusiast.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">{nav.map((n) => <Link key={n.to} to={n.to} className="hover:text-gold">{n.label}</Link>)}</nav>
        <div className="flex gap-4">
          <a aria-label="GitHub" href={site.github} target="_blank" rel="noopener noreferrer" className="hover:text-gold"><Github /></a>
          <a aria-label="LinkedIn" href={site.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-gold"><Linkedin /></a>
          <a aria-label="Email" href={`mailto:${site.email}`} className="hover:text-gold"><Mail /></a>
        </div>
      </div>
      <p className="pb-8 text-center text-xs text-muted">© {new Date().getFullYear()} {site.name}</p>
    </footer>
  )
}
