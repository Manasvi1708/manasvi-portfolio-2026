import { usePageMeta } from '../hooks/usePageMeta'
import { Achievements, Certifications, ContactCTA, ExperienceBlock, Leadership } from '../components/sections/Sections'

export default function Experience() {
  usePageMeta('Experience & Achievements', 'Internship experience, leadership roles, academic rankings and awards of Manasvi Mahesh Gome.')
  return (
    <div className="pt-28">
      <div className="mx-auto max-w-7xl px-6 pt-8"><h1 className="font-serif text-5xl leading-tight md:text-7xl">Experience & achievements</h1></div>
      <ExperienceBlock /><Leadership /><Achievements withStats /><Certifications /><ContactCTA />
    </div>
  )
}
