import { ArrowUpRight, Code2, Download, FileText, Flag } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/brand-icons'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { codingProfiles, profile } from '@/lib/portfolio-data'

const icons = { github: GithubIcon, linkedin: LinkedinIcon, code: Code2, flag: Flag }

export function Profiles() {
  return (
    <section id="profiles" className="scroll-mt-20 py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5">
        <SectionHeading eyebrow="github & coding profiles" title="Find me around the web" />

        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <ul className="grid gap-4 sm:grid-cols-2">
            {codingProfiles.map((item, i) => {
              const Icon = icons[item.icon as keyof typeof icons]
              return (
                <Reveal key={item.name} delay={i * 80}>
                  <li className="h-full">
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-primary/50"
                    >
                      <div className="flex items-center justify-between">
                        <Icon className="size-6 text-foreground" aria-hidden="true" />
                        <ArrowUpRight
                          className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                          aria-hidden="true"
                        />
                      </div>
                      <div>
                        <p className="font-semibold">{item.name}</p>
                        <p className="font-mono text-xs text-accent">{item.handle}</p>
                      </div>
                      <p className="text-sm text-muted-foreground">{item.stat}</p>
                    </a>
                  </li>
                </Reveal>
              )
            })}
          </ul>

          <Reveal delay={200}>
            <div id="resume" className="glow-border relative flex h-full scroll-mt-24 flex-col justify-between gap-8 overflow-hidden rounded-2xl bg-card p-8">
              <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-brand" />
              <div className="flex flex-col gap-4">
                <div className="flex size-12 items-center justify-center rounded-xl bg-secondary text-primary">
                  <FileText className="size-6" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-bold">Download my resume</h3>
                <p className="text-pretty leading-relaxed text-muted-foreground">
                  A one-page summary of my education, security projects, certifications, and internship experience.
                </p>
              </div>
              <a
                href={profile.resume}
                download
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-brand px-6 font-medium text-primary-foreground shadow-lg shadow-primary/25 transition-transform hover:-translate-y-0.5"
              >
                <Download className="size-4" aria-hidden="true" />
                Download Resume (PDF)
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
