import type { Metadata } from 'next'
import { Container } from '@/components/ui/container'
import { SectionHeader } from '@/components/ui/section-header'
import { Card } from '@/components/ui/card'
import { CTA } from '@/components/sections/cta'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about Best AI Studio — our mission, values, and the team building the future of AI creativity.',
}

const values = [
  {
    title: 'Innovation First',
    description:
      'We integrate the latest AI research into production-ready tools, ensuring you always have access to cutting-edge capabilities.',
  },
  {
    title: 'Simplicity by Design',
    description:
      'Powerful technology should be easy to use. We obsess over user experience so you can focus on creating, not configuring.',
  },
  {
    title: 'Privacy & Security',
    description:
      'Your data is yours. We implement industry-leading security practices and never use your data without explicit consent.',
  },
  {
    title: 'Open & Accessible',
    description:
      'We believe AI should be accessible to everyone — from solo creators to global enterprises, regardless of technical expertise.',
  },
  {
    title: 'Continuous Improvement',
    description:
      'We ship new features and models weekly, driven by user feedback and the latest advances in AI research.',
  },
  {
    title: 'Human-Centered AI',
    description:
      'AI should amplify human creativity, not replace it. Every tool we build is designed to enhance your unique capabilities.',
  },
]

const milestones = [
  { year: '2024', event: 'Best AI Studio founded' },
  { year: '2024', event: 'Launched AI Image & Video tools' },
  { year: '2024', event: 'Expanded to 9+ AI services' },
  { year: '2025', event: 'Enterprise platform launch' },
  { year: '2025', event: 'API & developer tools release' },
  { year: 'Now', event: 'Growing global community' },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-4 block">
              About Us
            </span>
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl mb-6">
              Making AI Accessible to Everyone
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl leading-relaxed">
              Best AI Studio is on a mission to democratize artificial intelligence.
              We build intuitive, powerful tools that let anyone harness the
              transformative potential of AI — no PhD required.
            </p>
          </div>
        </Container>
      </section>

      {/* Mission */}
      <section className="section-padding bg-dark-bg text-white">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-xs font-medium tracking-widest uppercase text-white/40 mb-4 block">
              Our Mission
            </span>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl mb-6">
              Empowering creators, developers, and businesses with AI that just works.
            </h2>
            <p className="text-white/60 text-lg leading-relaxed">
              We believe the best technology disappears into the workflow. Our platform
              unifies 50+ AI models across 9 service categories into one seamless
              experience, so you can focus on what matters — your work.
            </p>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="section-padding">
        <Container>
          <SectionHeader
            badge="Our Values"
            title="What We Stand For"
            subtitle="The principles that guide everything we build."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value) => (
              <Card key={value.title} className="p-8">
                <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-muted/30">
        <Container>
          <SectionHeader
            badge="Our Journey"
            title="Milestones"
            subtitle="Key moments in our story so far."
          />
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <div className="absolute left-[19px] top-0 bottom-0 w-px bg-border" />
              <div className="space-y-8">
                {milestones.map((milestone, i) => (
                  <div key={i} className="flex items-start gap-6 relative">
                    <div className="w-10 h-10 rounded-full bg-foreground text-white flex items-center justify-center text-xs font-bold flex-shrink-0 relative z-10 font-mono">
                      {milestone.year === 'Now' ? (
                        <span className="w-3 h-3 rounded-full bg-white" />
                      ) : (
                        milestone.year.slice(2)
                      )}
                    </div>
                    <div className="pt-2">
                      <span className="text-xs font-mono text-muted-foreground">
                        {milestone.year}
                      </span>
                      <p className="font-medium">{milestone.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CTA
        title="Join Us on the Journey"
        subtitle="Whether you're a creator, developer, or enterprise — we'd love to have you on board."
        buttonText="Get in Touch"
        buttonHref="/contact"
      />
    </>
  )
}
