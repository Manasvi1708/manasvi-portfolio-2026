import { Link } from 'react-router-dom'
import { Github, Linkedin, Mail } from 'lucide-react'
import { achievements, experience, featuredCert, leadership, otherCerts, site, skills, stats } from '../../data/profile'
import { projects } from '../../data/projects'
import ProjectCard from '../projects/ProjectCard'
import { Button, Chip, CountUp, Reveal, Section, SectionHead } from '../common/ui'

export function Intro() {
  return (
    <Section id="intro">
      <div className="grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <p className="font-serif text-3xl leading-snug md:text-5xl">I am a Computer Engineering student passionate about building practical software solutions, exploring artificial intelligence and creating meaningful digital experiences.</p>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-5">
          <dl className="divide-y divide-fg/15 border-y border-fg/15">
            {[['Studying', 'B.E. Computer Engineering, University of Mumbai (CGPA 8.63)'], ['Building', 'CureLink, a MERN healthcare portal, during an internship at Sapphire Infocom'], ['Leading', 'General Secretary and Vice President, ACCES Committee (2026–27)']].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[6rem_1fr] gap-4 py-4"><dt className="font-serif text-xl italic text-gold">{k}</dt><dd className="text-muted">{v}</dd></div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}

export function Skills() {
  return (
    <Section id="skills">
      <SectionHead title="Technical expertise">Grouped by area. A solid outline marks technologies I have used across projects; a dashed outline marks ones I am still learning or have used in a single project.</SectionHead>
      <div className="divide-y divide-fg/15 border-y border-fg/15">
        {skills.map((g) => (
          <Reveal key={g.group} className="grid gap-4 py-6 md:grid-cols-[14rem_1fr]">
            <h3 className="font-serif text-2xl">{g.group}</h3>
            <ul className="flex flex-wrap gap-2">{g.items.map((i) => <Chip key={i.name} learning={i.learning}>{i.name}</Chip>)}</ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export function FeaturedProjects() {
  const list = projects.filter((p) => p.featured)
  return (
    <Section id="projects">
      <SectionHead title="Featured projects">The four projects with the strongest evidence: prizes, live demos and real screenshots.</SectionHead>
      <div className="grid gap-6 md:grid-cols-2">
        {list.map((p, i) => <Reveal key={p.slug} className={i === 0 ? 'md:col-span-2' : ''}><ProjectCard p={p} wide={i === 0} /></Reveal>)}
      </div>
      <div className="mt-10"><Button to="/projects" variant="ghost">See all projects</Button></div>
    </Section>
  )
}

export function Achievements({ withStats }: { withStats?: boolean }) {
  return (
    <Section id="achievements">
      <SectionHead title="Achievements" />
      {withStats && (
        <dl className="mb-14 grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((s) => (
            <Reveal key={s.label}><dt className="order-2 mt-1 text-sm text-muted">{s.label}</dt><dd className="font-display text-5xl font-bold text-gold md:text-6xl"><CountUp to={s.value} decimals={s.decimals} /></dd></Reveal>
          ))}
        </dl>
      )}
      <div className="divide-y divide-fg/15 border-y border-fg/15">
        {achievements.map((a) => (
          <Reveal key={a.title} className="grid gap-2 py-6 md:grid-cols-[18rem_1fr] md:items-baseline"><h3 className="font-serif text-3xl">{a.title}</h3><p className="text-muted">{a.detail}</p></Reveal>
        ))}
      </div>
    </Section>
  )
}

export function ExperienceBlock() {
  return (
    <Section id="experience">
      <SectionHead title="Experience" />
      {experience.map((e) => (
        <Reveal key={e.org} className="relative border-l border-gold/60 pl-8">
          <span aria-hidden className="absolute -left-[5px] top-2 h-2.5 w-2.5 bg-gold" />
          <p className="text-sm text-muted">{e.period}</p>
          <h3 className="mt-1 font-serif text-3xl">{e.role}, {e.org}</h3>
          <p className="mt-1 italic text-muted">{e.note}</p>
          <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-5 text-muted">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
        </Reveal>
      ))}
    </Section>
  )
}

export function Leadership() {
  return (
    <Section>
      <SectionHead title="Leadership" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {leadership.map((l, i) => (
          <Reveal key={l.role} delay={i * 0.08} className="border-t border-gold/60 pt-5">
            <h3 className="font-serif text-3xl">{l.role}</h3><p className="mt-2 text-muted">{l.org}{l.period && `, ${l.period}`}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export function ContactCTA() {
  return (
    <Section className="text-center">
      <Reveal>
        <h2 className="mx-auto max-w-4xl font-serif text-5xl leading-tight md:text-7xl">Have a project, an internship or an idea in mind?</h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted">I'd like to hear about it. Recruiters, collaborators and hackathon teams are all welcome to get in touch.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button to="/contact"><Mail size={16} aria-hidden />Get in touch</Button>
          <Button href={site.linkedin} variant="ghost"><Linkedin size={16} aria-hidden />LinkedIn</Button>
          <Button href={site.github} variant="ghost"><Github size={16} aria-hidden />GitHub</Button>
        </div>
      </Reveal>
    </Section>
  )
}

export function MoreProjects() {
  const list = projects.filter((p) => !p.featured)
  return (
    <Section>
      <SectionHead title="More projects">Smaller and earlier work that shows range across web, full-stack and backend development.</SectionHead>
      <div className="divide-y divide-fg/15 border-y border-fg/15">
        {list.map((p) => (
          <Reveal key={p.slug} className="grid gap-4 py-6 md:grid-cols-[1fr_2fr_auto] md:items-center">
            <h3 className="font-serif text-3xl"><Link to={`/projects/${p.slug}`} className="hover:text-gold">{p.title}</Link></h3>
            <div><p className="text-muted">{p.short}</p><ul className="mt-3 flex flex-wrap gap-2">{p.tech.slice(0, 5).map((t) => <Chip key={t}>{t}</Chip>)}</ul></div>
            <Button to={`/projects/${p.slug}`} variant="ghost" sm>View Details</Button>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export function Certifications() {
  const c = featuredCert
  return (
    <Section id="certifications">
      <SectionHead title="Certifications" />
      <Reveal className="grid items-center gap-8 border border-fg/15 bg-surface/40 p-6 md:grid-cols-[14rem_1fr] md:p-10">
        <div className="mx-auto grid aspect-square w-48 place-items-center border border-gold/60 bg-bg/60 p-4 text-center">
          {c.image ? <img src={c.image} alt={`${c.title} badge`} loading="lazy" className="h-full w-full object-contain" /> : <span className="font-serif text-xl italic text-gold">AWS Educate<br />Training Badge</span>}
        </div>
        <div>
          <p className="text-sm text-muted">{c.type} · {c.issuer}</p>
          <h3 className="mt-2 font-serif text-3xl md:text-4xl">{c.title}</h3>
          <div className="mt-6"><Button href={c.url} variant="ghost">Verify on Credly</Button></div>
        </div>
      </Reveal>
      <ul className="mt-8 grid gap-x-8 gap-y-2 text-muted sm:grid-cols-2">{otherCerts.map((o) => <li key={o} className="border-b border-fg/10 py-2">{o}</li>)}</ul>
    </Section>
  )
}
