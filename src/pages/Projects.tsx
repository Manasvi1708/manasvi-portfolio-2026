import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { categories, projects } from '../data/projects'
import ProjectCard from '../components/projects/ProjectCard'
import { Section } from '../components/common/ui'
import { usePageMeta } from '../hooks/usePageMeta'

export default function Projects() {
  usePageMeta('Projects', 'Projects by Manasvi Mahesh Gome across full-stack development, AI, IoT and web development.')
  const [cat, setCat] = useState(categories[0])
  const all = [...projects].sort((a, b) => a.order - b.order)
  const list = cat === categories[0] ? all : all.filter((p) => p.categories.includes(cat))
  return (
    <Section className="pt-32">
      <h1 className="font-serif text-5xl leading-tight md:text-7xl">Projects</h1>
      <p className="mt-4 max-w-xl text-lg text-muted">All seven projects. The first four are my featured work.</p>
      <div role="group" aria-label="Filter projects by category" className="mt-10 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)} className={`min-h-[44px] border px-4 text-sm transition-colors ${cat === c ? 'border-gold text-gold' : 'border-fg/20 hover:border-fg/50'}`}>{c}</button>
        ))}
      </div>
      <p className="sr-only" role="status">{list.length} projects shown</p>
      <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.length ? list.map((p) => <motion.div layout key={p.slug} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}><ProjectCard p={p} /></motion.div>)
            : <p className="text-muted">No projects in this category yet.</p>}
        </AnimatePresence>
      </motion.div>
    </Section>
  )
}
