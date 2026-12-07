import { GraduationCap } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { education, experiences } from '@/lib/portfolio-data'

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-20 px-5">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading
            eyebrow="experience & internships"
            title="Where I've applied my skills"
            description="Hands-on internships in network security, cryptography, and secure monitoring systems."
          />
          <ol className="relative flex flex-col gap-10 border-l border-border pl-8">
            {experiences.map((exp, i) => (
              <Reveal key={exp.role} delay={i * 120}>
                <li className="relative flex flex-col gap-3">
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 -left-[2.4rem] size-3 rounded-full bg-gradient-brand ring-4 ring-background"
                  />
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <p className="font-mono text-xs text-accent">{exp.period}</p>
                    <span className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground">
                      {exp.type}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-balance text-xl font-semibold">{exp.role}</h3>
                    <p className="text-muted-foreground">{exp.company}</p>
                  </div>
                  <ul className="flex flex-col gap-2 text-sm leading-relaxed text-muted-foreground">
                    {exp.points.map((point) => (
                      <li key={point} className="flex gap-2">
                        <span className="text-primary" aria-hidden="true">
                          {'›'}
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        <div id="education" className="flex scroll-mt-20 flex-col gap-8">
          <SectionHeading eyebrow="education" title="Academic background" />
          <div className="grid gap-6 md:grid-cols-2">
            {education.map((edu, i) => (
              <Reveal key={edu.school} delay={i * 120}>
                <article className="flex h-full gap-4 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/50">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <GraduationCap className="size-5" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col gap-2">
                    <p className="font-mono text-xs text-accent">{edu.period}</p>
                    <h3 className="text-balance text-lg font-semibold">{edu.degree}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{edu.school}</p>
                    <p className="text-sm font-medium text-foreground">{edu.score}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
