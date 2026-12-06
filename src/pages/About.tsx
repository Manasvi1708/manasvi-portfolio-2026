import { education, interests, site } from '../data/profile'
import { usePageMeta } from '../hooks/usePageMeta'
import { Reveal, Section, SectionHead } from '../components/common/ui'
import { ContactCTA } from '../components/sections/Sections'

const blocks = [
  ['Technical interests', 'Full-stack development with the MERN stack, Java and backend development, and applied AI: retrieval-augmented generation, machine learning and IoT.'],
  ['Development journey', 'My projects range from a Java/Spring Boot banking application and a browser quiz, to a MERN chat app with Socket.IO, a clinic management system, an energy-analysis web app, a multilingual RAG assistant and an IoT heart digital twin that is still in progress.'],
  ['Problem-solving approach', 'I start with requirements and research, document decisions, then build and test in small steps. In team projects I often take on coordination, documentation and testing alongside development.'],
  ['Leadership and teamwork', 'I led the four-person energy-analyzer team to first prize and lead the four-person CureLink team during my internship. I serve as General Secretary and Vice President of the ACCES Committee (2026–27) and was Event Head (2025–26).'],
  ['Career interests', 'Software engineering internships and roles in full-stack development, AI and emerging technologies.'],
]

export default function About() {
  usePageMeta('About', 'About Manasvi Mahesh Gome: education, technical interests, development journey and leadership.')
  return (
    <div className="pt-24">
      <Section>
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4"><div className="relative"><div aria-hidden className="absolute -right-3 -top-3 h-full w-full border border-gold/60" /><img src={site.photo} alt="Portrait of Manasvi Mahesh Gome" className="relative aspect-[4/5] w-full object-cover object-top" /></div></Reveal>
          <Reveal className="lg:col-span-8">
            <h1 className="font-serif text-5xl leading-tight md:text-7xl">A creative problem solver who likes to ship.</h1>
            <p className="mt-8 max-w-2xl text-lg text-muted">I am a third-year Computer Engineering student at the University of Mumbai with hands-on experience building academic and team projects in Java, JavaScript, React, Node.js and MongoDB, and a growing interest in AI and IoT. I like building practical, useful software and learning by shipping it.</p>
          </Reveal>
        </div>
      </Section>
      <Section>
        <SectionHead title="Education" />
        <ol className="relative max-w-3xl border-l border-gold/60">
          {[...education].reverse().map((e) => (
            <Reveal key={e.title}><li className="relative pb-10 pl-8"><span aria-hidden className="absolute -left-[5px] top-2 h-2.5 w-2.5 bg-gold" /><h3 className="font-serif text-2xl">{e.title}</h3><p className="text-muted">{e.meta}</p></li></Reveal>
          ))}
        </ol>
        <p className="mt-2 text-muted">Rank 1 in the Computer Engineering department and overall in the year cohort.</p>
      </Section>
      <Section>
        <div className="divide-y divide-fg/15 border-y border-fg/15">
          {blocks.map(([t, d]) => <Reveal key={t} className="grid gap-3 py-8 md:grid-cols-[18rem_1fr]"><h2 className="font-serif text-3xl">{t}</h2><p className="max-w-2xl text-muted">{d}</p></Reveal>)}
        </div>
      </Section>
      <Section>
        <div className="grid gap-12">
          <div><h2 className="font-serif text-4xl">Beyond code</h2>
            {interests.length ? <ul className="mt-6 flex flex-wrap gap-2">{interests.map((i) => <li key={i} className="border border-fg/20 px-3 py-1">{i}</li>)}</ul>
              : <p className="mt-6 border border-dashed border-fg/30 p-4 text-muted">Personal interests will appear here. Add them to <code>interests</code> in <code>src/data/profile.ts</code>.</p>}
          </div>
        </div>
      </Section>
      <ContactCTA />
    </div>
  )
}
