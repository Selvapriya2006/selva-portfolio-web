import { GraduationCap, ShieldCheck, Sparkles } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const highlights = [
  { icon: GraduationCap, title: 'B.E. CSE (Cyber Security)', text: 'Final year · Class of 2026' },
  { icon: ShieldCheck, title: 'Security first', text: 'Pentesting, network defense, secure coding' },
  { icon: Sparkles, title: 'AI builder', text: 'LLM agents for automated threat triage' },
]

export function About() {
  return (
    <section id="about" className="scroll-mt-20 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-2">
        <SectionHeading eyebrow="about me" title="Securing the future, one system at a time." />
        <div className="flex flex-col gap-8">
          <Reveal delay={100} className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
            <p className="text-pretty">
              {"I'm a final year Computer Science & Engineering student specialising in Cyber Security. I'm fascinated by how systems fail, and even more by how to make them resilient."}
            </p>
            <p className="text-pretty">
              My work sits at the intersection of security and artificial intelligence: building machine learning
              models that detect intrusions and phishing, and designing autonomous AI agents that help security teams
              respond faster.
            </p>
          </Reveal>
          <ul className="grid gap-3 sm:grid-cols-3">
            {highlights.map((item, i) => (
              <Reveal key={item.title} delay={150 + i * 100}>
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
