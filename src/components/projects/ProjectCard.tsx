import { Link } from 'react-router-dom'
import { ArrowUpRight, Github } from 'lucide-react'
import type { Project } from '../../data/projects'
import { Button, Chip, ProjectVisual } from '../common/ui'

export default function ProjectCard({ p, wide }: { p: Project; wide?: boolean }) {
  return (
    <article className={`group flex flex-col border border-fg/15 bg-surface/40 ${wide ? 'md:col-span-2 md:flex-row' : ''}`}>
      <Link to={`/projects/${p.slug}`} aria-label={`${p.title}: view details`} className={`block overflow-hidden ${wide ? 'md:w-3/5' : ''}`}>
        <div className="aspect-[16/10] h-full w-full transition-transform duration-700 group-hover:scale-105"><ProjectVisual p={p} /></div>
      </Link>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex items-center justify-between text-sm text-muted">
          <span>{p.categories[0]}</span>
          <span className="inline-flex items-center gap-2"><span aria-hidden className={`h-2 w-2 rounded-full ${p.status === 'Ongoing' ? 'bg-gold' : 'bg-chrome'}`} />{p.status}</span>
        </div>
        <h3 className="font-serif text-3xl leading-tight">{p.title}</h3>
        <p className="text-muted">{p.short}</p>
        <ul className="flex flex-wrap gap-2">{p.tech.slice(0, 6).map((t) => <Chip key={t}>{t}</Chip>)}</ul>
        <div className="mt-auto flex flex-wrap gap-3 pt-3">
          <Button to={`/projects/${p.slug}`} sm>View Details</Button>
          {p.github && <Button href={p.github} variant="ghost" sm><Github size={16} aria-hidden />GitHub</Button>}
          {p.live && <Button href={p.live} variant="ghost" sm>Live Demo<ArrowUpRight size={16} aria-hidden /></Button>}
        </div>
      </div>
    </article>
  )
}
