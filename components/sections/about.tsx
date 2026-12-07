import { Bot, GraduationCap, ShieldCheck } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { interests } from '@/lib/portfolio-data'

const highlights = [
  { icon: GraduationCap, title: 'B.E. CSE (Cyber Security)', text: 'Final-year student' },
  { icon: Bot, title: 'Agentic AI', text: 'Generative AI and intelligent automation' },
  { icon: ShieldCheck, title: 'Security & Web', text: 'Secure, practical web solutions' },
]

export function About() {
  return (
    <section id="about" className="scroll-mt-20 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-2">
        <SectionHeading eyebrow="about me" title="Building with AI, securing what matters." />
        <div className="flex flex-col gap-8">
          <Reveal delay={100} className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
            <p className="text-pretty">
              I am <span className="font-medium text-foreground">Selvapriya</span>, a final-year BE Computer Science
              Engineering (Cyber Security) student with a strong interest in Agentic AI, Cyber Security, and Web
              Development. I enjoy building practical solutions using AI and modern web technologies to solve
              real-world problems.
            </p>
            <p className="text-pretty">
              My interests include Generative AI, intelligent automation, blockchain applications, and cybersecurity.
              I am continuously learning new technologies and working on projects that combine innovation, security,
              and problem-solving.
            </p>
          </Reveal>
          <Reveal delay={150} className="flex flex-col gap-3">
            <h3 className="font-mono text-xs uppercase tracking-widest text-accent">{'// interests'}</h3>
            <ul className="flex flex-wrap gap-2">
              {interests.map((interest) => (
                <li
                  key={interest}
                  className="rounded-full border border-border bg-secondary px-3 py-1 text-sm text-secondary-foreground"
                >
                  {interest}
                </li>
              ))}
            </ul>
          </Reveal>
          <ul className="grid gap-3 sm:grid-cols-3">
            {highlights.map((item, i) => (
              <Reveal key={item.title} delay={200 + i * 100}>
                <li className="flex h-full flex-col gap-3 rounded-xl border border-border bg-card p-4">
                  <item.icon className="size-5 text-accent" aria-hidden="true" />
                  <p className="text-sm font-semibold">{item.title}</p>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
