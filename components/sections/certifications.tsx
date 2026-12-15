import { Award } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { certifications } from '@/lib/portfolio-data'

export function Certifications() {
  return (
    <section id="certifications" className="scroll-mt-20 py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5">
        <SectionHeading eyebrow="certifications" title="Verified credentials" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <Reveal key={cert.title} delay={i * 80}>
              <li className="flex h-full items-start gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-accent/50">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-accent">
                  <Award className="size-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-pretty font-semibold leading-snug">{cert.title}</h3>
                  <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                  <p className="font-mono text-xs text-primary">{cert.year}</p>
                  <p className="font-mono text-xs text-primary">{cert.link}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
