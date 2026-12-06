import Hero from '../components/hero/Hero'
import { Achievements, Certifications, ContactCTA, ExperienceBlock, FeaturedProjects, Intro, Leadership, MoreProjects, Skills } from '../components/sections/Sections'
import { usePageMeta } from '../hooks/usePageMeta'

export default function Home() {
  usePageMeta('Computer Engineering Student & Full-Stack Developer', 'Manasvi Mahesh Gome: Computer Engineering student building full-stack, AI and IoT projects. Explore projects, experience and achievements.')
  return <><Hero /><Intro /><FeaturedProjects /><MoreProjects /><Skills /><ExperienceBlock /><Leadership /><Achievements /><Certifications /><ContactCTA /></>
}
