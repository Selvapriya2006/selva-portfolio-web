import { Brain, Database, Search, Shield } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { agentSteps } from '@/lib/portfolio-data'

const icons = { database: Database, brain: Brain, search: Search, shield: Shield }

export function AgentWorkflow() {
  return (
    <section id="agent" className="scroll-mt-20 py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5">
        <SectionHeading
          eyebrow="ai agent workflow"
          title="SentinelAI: an autonomous SOC analyst"
          description="A multi-step LLM agent pipeline I designed to triage security alerts end-to-end, from raw logs to an actionable incident report."
        />

        <Reveal>
          <div className="glow-border relative overflow-hidden rounded-3xl bg-card p-6 md:p-10">
            <div aria-hidden="true" className="grid-backdrop pointer-events-none absolute inset-0 opacity-60" />
            <ol className="relative grid gap-6 md:grid-cols-4 md:gap-4">
              {agentSteps.map((step, i) => {
                const Icon = icons[step.icon as keyof typeof icons]
                const isLast = i === agentSteps.length - 1
                return (
                  <li key={step.title} className="relative flex gap-4 md:flex-col md:items-center md:text-center">
                    {!isLast && (
                      <svg
                        aria-hidden="true"
                        className="absolute top-7 left-[calc(50%+2rem)] hidden h-2 w-[calc(100%-4rem)] md:block"
                        preserveAspectRatio="none"
                        viewBox="0 0 100 2"
                      >
                        <line x1="0" y1="1" x2="100" y2="1" stroke="var(--accent)" strokeWidth="2" strokeDasharray="6 6" className="animate-flow" vectorEffect="non-scaling-stroke" />
                      </svg>
                    )}
                    {!isLast && (
                      <span aria-hidden="true" className="absolute top-14 left-7 h-[calc(100%-2rem)] w-px border-l border-dashed border-accent/60 md:hidden" />
                    )}
                    <div
                      className="animate-pulse-node relative flex size-14 shrink-0 items-center justify-center rounded-2xl border border-primary/40 bg-background"
                      style={{ animationDelay: `${i * 0.75}s` }}
                    >
                      <Icon className="size-6 text-primary" aria-hidden="true" />
                    </div>
                    <div className="flex flex-col gap-1.5 pb-2">
                      <p className="font-mono text-xs text-accent">{`step_${i + 1}`}</p>
                      <h3 className="text-lg font-semibold">{step.title}</h3>
                      <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{step.detail}</p>
                    </div>
                  </li>
                )
              })}
            </ol>

            <div className="relative mt-10 flex flex-col gap-4 rounded-xl border border-border bg-background/80 p-4 font-mono text-xs leading-relaxed md:flex-row md:items-center md:justify-between">
              <p className="text-muted-foreground">
                <span className="text-primary">stack:</span> Python · LangChain · OpenAI API · Elastic SIEM · VirusTotal API
              </p>
              <p className="text-accent">{'avg. triage time: 45 min → 3 min'}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
