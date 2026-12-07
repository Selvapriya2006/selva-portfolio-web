import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/sections/hero'
import { About } from '@/components/sections/about'
import { Skills } from '@/components/sections/skills'
import { Projects } from '@/components/sections/projects'
import { AgentWorkflow } from '@/components/sections/agent-workflow'
import { Certifications } from '@/components/sections/certifications'
import { Experience } from '@/components/sections/experience'
import { Profiles } from '@/components/sections/profiles'
import { Contact } from '@/components/sections/contact'
import { profile } from '@/lib/portfolio-data'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <AgentWorkflow />
        <Certifications />
        <Experience />
        <Profiles />
        <Contact />
      </main>
      <footer className="border-t border-border py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 text-sm text-muted-foreground sm:flex-row">
          <p>{`© ${new Date().getFullYear()} ${profile.name}. All rights reserved.`}</p>
          <p className="font-mono text-xs">{'built with next.js · secured by design'}</p>
        </div>
      </footer>
    </>
  )
}
