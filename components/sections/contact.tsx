'use client'

import { useState, type FormEvent } from 'react'
import { Mail, MapPin, Phone, Send } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/brand-icons'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { profile } from '@/lib/portfolio-data'

const inputClass =
  'w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40'

export function Contact() {
  const [status, setStatus] = useState<string | null>(null)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`)
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setStatus('Opening your email app…')
  }

  return (
    <section id="contact" className="scroll-mt-20 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-2">
        <div className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="contact"
            title="Let's build something secure."
            description="Whether it's an internship, a full-time role, or a collaboration on security and AI, my inbox is open."
          />
          <Reveal delay={150} className="flex flex-col gap-3">
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-3 text-foreground hover:text-primary">
              <Mail className="size-5 text-accent" aria-hidden="true" />
              {profile.email}
            </a>
            <a href={profile.phoneHref} className="inline-flex items-center gap-3 text-foreground hover:text-primary">
              <Phone className="size-5 text-accent" aria-hidden="true" />
              {profile.phone}
            </a>
            <address className="inline-flex items-start gap-3 not-italic text-muted-foreground">
              <MapPin className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
              {profile.address}
            </address>
            <div className="flex gap-3 pt-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-medium transition-colors hover:border-primary/60"
              >
                <GithubIcon className="size-4" />
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-medium transition-colors hover:border-primary/60"
              >
                <LinkedinIcon className="size-4" />
                LinkedIn
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <form onSubmit={handleSubmit} className="glow-border flex flex-col gap-4 rounded-2xl bg-card p-6 md:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-medium">Name</label>
                <input id="name" name="name" required maxLength={80} autoComplete="name" placeholder="Your name" className={inputClass} />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-medium">Email</label>
                <input id="email" name="email" type="email" required maxLength={120} autoComplete="email" placeholder="you@company.com" className={inputClass} />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-sm font-medium">Message</label>
              <textarea id="message" name="message" required maxLength={2000} rows={5} placeholder="Tell me about the opportunity…" className={`${inputClass} resize-none`} />
            </div>
            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-brand px-6 font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Send className="size-4" aria-hidden="true" />
              Send message
            </button>
            <p role="status" aria-live="polite" className="min-h-5 text-sm text-muted-foreground">
              {status}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
