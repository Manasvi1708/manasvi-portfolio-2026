import { usePageMeta } from '../hooks/usePageMeta'
import { Button, Section } from '../components/common/ui'

export default function NotFound() {
  usePageMeta('Page not found', 'This page does not exist.')
  return (
    <Section className="pt-40 text-center">
      <p className="font-display text-8xl font-bold text-gold">404</p>
      <h1 className="mt-4 font-serif text-5xl">This page wandered off.</h1>
      <div className="mt-10 flex justify-center gap-4"><Button to="/">Back home</Button><Button to="/projects" variant="ghost">See projects</Button></div>
    </Section>
  )
}
