import { Reveal } from '@/components/reveal'

export function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <Reveal className="flex max-w-2xl flex-col gap-3">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">{`// ${eyebrow}`}</p>
      <h2 className="text-balance text-3xl font-bold tracking-tight md:text-5xl">{title}</h2>
      {description && <p className="text-pretty leading-relaxed text-muted-foreground">{description}</p>}
    </Reveal>
  )
}
