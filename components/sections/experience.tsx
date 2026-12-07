import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { experiences } from '@/lib/portfolio-data'

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1fr_1.6fr]">
        <SectionHeading
          eyebrow="experience & internships"
          title="Where I've applied my skills"
          description="Hands-on roles in security operations, AI automation, and the student security community."
        />
        <ol className="relative flex flex-col gap-8 border-l border-border pl-8">
          {experiences.map((exp, i) => (
            <Reveal key={exp.role} delay={i * 120}>
              <li className="relative flex flex-col gap-3">
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-[2.4rem] size-3 rounded-full bg-gradient-brand ring-4 ring-background"
                />
                <p className="font-mono text-xs text-accent">{exp.period}</p>
                <div>
                  <h3 className="text-xl font-semibold">{exp.role}</h3>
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
    </section>
  )
}
