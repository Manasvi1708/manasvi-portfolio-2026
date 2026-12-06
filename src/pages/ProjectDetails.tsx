import { ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Award, Github } from 'lucide-react'
import { projects } from '../data/projects'
import { Button, Chip, ProjectVisual, Reveal, Section } from '../components/common/ui'
import { usePageMeta } from '../hooks/usePageMeta'
import NotFound from './NotFound'

const Block = ({ title, children }: { title: string; children: ReactNode }) => (
  <Reveal className="grid gap-4 border-t border-fg/15 py-8 md:grid-cols-[16rem_1fr]"><h2 className="font-serif text-3xl">{title}</h2><div className="max-w-2xl text-muted">{children}</div></Reveal>
)
const List = ({ items }: { items: string[] }) => <ul className="list-disc space-y-2 pl-5">{items.map((i) => <li key={i}>{i}</li>)}</ul>

export default function ProjectDetails() {
  const { slug } = useParams()
  const p = projects.find((x) => x.slug === slug)
  usePageMeta(p?.title ?? 'Project not found', p?.short ?? 'Project not found')
  if (!p) return <NotFound />
  const sorted = [...projects].sort((a, b) => a.order - b.order)
  const idx = sorted.findIndex((x) => x.slug === p.slug)
  const prev = sorted[idx - 1], next = sorted[idx + 1]
  const shots = p.gallery ?? (p.image ? [p.image] : [])
  return (
    <Section className="pt-32">
      <Link to="/projects" className="inline-flex min-h-[44px] items-center gap-2 text-sm text-muted hover:text-gold"><ArrowLeft size={16} aria-hidden />All projects</Link>
      <h1 className="mt-4 max-w-4xl font-serif text-5xl leading-tight md:text-7xl">{p.title}</h1>
      <p className="mt-4 text-muted">{p.status} · {p.categories.join(', ')}</p>
      {p.achievement && <p className="mt-4 inline-flex items-center gap-2 border border-gold/60 px-3 py-2 text-gold"><Award size={16} aria-hidden />{p.achievement}</p>}
      <div className="mt-8 flex flex-wrap gap-3">
        {p.github && <Button href={p.github}><Github size={16} aria-hidden />GitHub</Button>}
        {p.live && <Button href={p.live} variant="ghost">Live Demo</Button>}
        {p.extra?.map((x) => <Button key={x.href} href={x.href} variant="ghost">{x.label}</Button>)}
      </div>
      <div className="mt-12 aspect-[16/8] overflow-hidden"><ProjectVisual p={p} /></div>
      {p.imageNote && <p className="mt-2 text-sm text-muted">{p.imageNote}</p>}
      {p.disclaimer && <p className="mt-6 border-l-2 border-gold pl-4 text-muted">{p.disclaimer}</p>}
      <div className="mt-12">
        <Block title="Overview"><p>{p.overview}</p></Block>
        <Block title="Problem statement"><p>{p.problem}</p></Block>
        <Block title="Proposed solution"><p>{p.solution}</p></Block>
        {p.features.length > 0 && <Block title="Key features"><List items={p.features} /></Block>}
        <Block title="Technology stack"><ul className="flex flex-wrap gap-2">{p.tech.map((t) => <Chip key={t}>{t}</Chip>)}</ul></Block>
        {p.architecture.length > 0 && <Block title="Architecture / workflow"><ol className="flex flex-wrap items-center gap-2">{p.architecture.map((a, i) => <li key={a} className="flex items-center gap-2"><span className="border border-fg/20 px-3 py-1">{a}</span>{i < p.architecture.length - 1 && <span aria-hidden className="text-gold">→</span>}</li>)}</ol></Block>}
        <Block title="My role and contribution"><List items={p.contribution} /></Block>
        {p.challenges.length > 0 && <Block title="Challenges and learnings"><List items={p.challenges} /></Block>}
        {shots.length > 0 && <Block title="Screenshots"><div className="grid gap-4">{shots.map((s) => <img key={s} src={s} alt={`${p.title} screenshot`} loading="lazy" className="w-full border border-fg/15" />)}</div></Block>}
      </div>
      <nav aria-label="Project navigation" className="mt-8 grid gap-4 border-t border-fg/15 pt-8 sm:grid-cols-2">
        {prev && <Link to={`/projects/${prev.slug}`} className="flex min-h-[56px] items-center gap-3 hover:text-gold"><ArrowLeft size={18} aria-hidden /><span><span className="block text-sm text-muted">Previous</span>{prev.title}</span></Link>}
        {next && <Link to={`/projects/${next.slug}`} className="flex min-h-[56px] items-center justify-end gap-3 text-right hover:text-gold sm:col-start-2"><span><span className="block text-sm text-muted">Next</span>{next.title}</span><ArrowRight size={18} aria-hidden /></Link>}
      </nav>
    </Section>
  )
}
