import { Download, Github, Linkedin, Mail } from 'lucide-react'
import { site } from '../data/profile'
import { usePageMeta } from '../hooks/usePageMeta'
import { Section } from '../components/common/ui'
import ContactForm from '../components/forms/ContactForm'

export default function Contact() {
  usePageMeta('Contact', 'Get in touch with Manasvi Mahesh Gome for internships, collaborations and projects.')
  const links = [
    { icon: Mail, label: site.email, href: `mailto:${site.email}` },
    { icon: Linkedin, label: 'LinkedIn', href: site.linkedin },
    { icon: Github, label: 'GitHub', href: site.github },
    { icon: Download, label: 'Download resume', href: site.resume },
  ]
  return (
    <Section className="pt-32">
      <div className="grid gap-16 lg:grid-cols-2">
        <div>
          <h1 className="font-serif text-5xl leading-tight md:text-7xl">Let's talk.</h1>
<p className="mt-6 max-w-md text-lg text-muted">
  Open to internships, full-time opportunities and collaborations. Always excited to connect, build and create meaningful solutions.
  <br />
  Based in {site.location}.
</p>          <ul className="mt-10 divide-y divide-fg/15 border-y border-fg/15">
            {links.map(({ icon: I, label, href }) => (
              <li key={label}><a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...(href === site.resume ? { download: true } : {})} className="flex min-h-[56px] items-center gap-4 hover:text-gold"><I size={20} aria-hidden />{label}</a></li>
            ))}
          </ul>
        </div>
        <ContactForm />
      </div>
    </Section>
  )
}
