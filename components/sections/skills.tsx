import { Brain, Code2, Shield, Terminal } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { skillGroups } from '@/lib/portfolio-data'

const icons = { shield: Shield, terminal: Terminal, code: Code2, brain: Brain }

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5">
        <SectionHeading
          eyebrow="technical skills"
          title="Skills & tools I work with"
          description="Languages, AI tools, and security tooling I use to build and protect real-world solutions."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, i) => {
            const Icon = icons[group.icon as keyof typeof icons]
            return (
              <Reveal key={group.title} delay={i * 100}>
                <div className="glow-border group flex h-full flex-col gap-5 rounded-2xl bg-card p-6 transition-transform duration-300 hover:-translate-y-1">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-gradient-brand text-primary-foreground">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold">{group.title}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-md border border-border bg-secondary px-2.5 py-1 font-mono text-xs text-secondary-foreground"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
