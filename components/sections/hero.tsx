import { ArrowDown, Download, MapPin } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/brand-icons'
import { Reveal } from '@/components/reveal'
import { profile } from '@/lib/portfolio-data'

const terminalLines = [
  { prompt: '$', text: 'whoami', tone: 'text-foreground' },
  { prompt: '>', text: 'selvapriya — cse (cyber security), final year', tone: 'text-muted-foreground' },
  { prompt: '$', text: 'nmap -sV threat-surface.local', tone: 'text-foreground' },
  { prompt: '>', text: '3 open ports · 0 critical vulns · secured', tone: 'text-accent' },
  { prompt: '$', text: 'agent run --task "triage-alerts"', tone: 'text-foreground' },
  { prompt: '>', text: '128 alerts analysed · 4 escalated · report.md', tone: 'text-primary' },
]

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div aria-hidden="true" className="grid-backdrop pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-brand opacity-60"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.1fr_1fr]">
        <div className="flex flex-col gap-7">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5 font-mono text-xs text-muted-foreground">
              <span className="size-2 rounded-full bg-accent animate-pulse" aria-hidden="true" />
              Open to internships & full-time roles
            </p>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="text-balance text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
              {"Hi, I'm "}
              <span className="text-gradient">{profile.name}</span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              {profile.tagline}. I defend systems, break them ethically, and build{' '}
              <span className="text-foreground">AI agents that automate security operations</span>.
            </p>
          </Reveal>

          <Reveal delay={300} className="flex flex-wrap items-center gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-gradient-brand px-5 font-medium text-primary-foreground shadow-lg shadow-primary/25 transition-transform hover:-translate-y-0.5"
            >
              <GithubIcon className="size-4" />
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-border bg-card/60 px-5 font-medium transition-colors hover:border-primary/60"
            >
              <LinkedinIcon className="size-4" />
              LinkedIn
            </a>
            <a
              href={profile.resume}
              download
              className="inline-flex h-11 items-center gap-2 rounded-xl px-4 font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <Download className="size-4" aria-hidden="true" />
              Resume
            </a>
          </Reveal>

          <Reveal delay={400}>
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="size-4" aria-hidden="true" />
              {profile.location}
            </p>
          </Reveal>
        </div>

        <Reveal delay={250}>
          <div className="glow-border relative overflow-hidden rounded-2xl bg-card/80 shadow-2xl shadow-primary/10 backdrop-blur">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
              <span className="size-3 rounded-full bg-destructive/80" aria-hidden="true" />
              <span className="size-3 rounded-full bg-primary/80" aria-hidden="true" />
              <span className="size-3 rounded-full bg-accent/80" aria-hidden="true" />
              <span className="ml-3 font-mono text-xs text-muted-foreground">~/soc-agent</span>
            </div>
            <div className="relative flex flex-col gap-2 p-5 font-mono text-sm leading-relaxed">
              <div
                aria-hidden="true"
                className="animate-scan pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-primary/10 to-transparent"
              />
              {terminalLines.map((line, i) => (
                <p key={i} className={line.tone}>
                  <span className={line.prompt === '$' ? 'text-primary' : 'text-muted-foreground'}>{line.prompt}</span>{' '}
                  {line.text}
                </p>
              ))}
              <p>
                <span className="text-primary">$</span>{' '}
                <span className="animate-blink inline-block h-4 w-2 translate-y-0.5 bg-accent" aria-hidden="true" />
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="relative mt-16 flex justify-center">
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowDown className="size-4 animate-bounce" />
        </a>
      </div>
    </section>
  )
}
