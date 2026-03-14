'use client'

import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'
import { FadeIn } from '@/components/animations/fade-in'
import { ArrowRight } from '@/components/icons/arrow-icons'

export function AboutPreview() {
  return (
    <section className="section-padding bg-muted/30">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <FadeIn direction="left">
            <span className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-4 block">
              About Us
            </span>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl mb-6">
              Building the Future of AI Creativity
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-4">
              Best AI Studio was founded with a simple mission: make the most
              powerful AI tools accessible to everyone. We believe artificial
              intelligence should amplify human creativity, not replace it.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Our platform brings together state-of-the-art AI models for image,
              video, audio, text, code, and data — unified under one intuitive
              interface. Whether you&apos;re a solo creator or an enterprise team,
              we have the tools to transform your workflow.
            </p>
            <Button href="/about" variant="outline" size="md">
              Learn More About Us
              <ArrowRight size={16} />
            </Button>
          </FadeIn>

          <FadeIn direction="right">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white border border-border p-6">
                <div className="text-3xl font-bold font-mono">2024</div>
                <p className="text-sm text-muted-foreground mt-1">Founded</p>
              </div>
              <div className="rounded-2xl bg-white border border-border p-6">
                <div className="text-3xl font-bold font-mono">9+</div>
                <p className="text-sm text-muted-foreground mt-1">AI Tools</p>
              </div>
              <div className="rounded-2xl bg-white border border-border p-6">
                <div className="text-3xl font-bold font-mono">50+</div>
                <p className="text-sm text-muted-foreground mt-1">AI Models</p>
              </div>
              <div className="rounded-2xl bg-foreground text-white p-6">
                <div className="text-3xl font-bold font-mono">24/7</div>
                <p className="text-sm text-white/60 mt-1">Support</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  )
}
