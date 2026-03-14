'use client'

import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'
import { FadeIn } from '@/components/animations/fade-in'
import { ArrowRight } from '@/components/icons/arrow-icons'

interface CTAProps {
  title?: string
  subtitle?: string
  buttonText?: string
  buttonHref?: string
}

export function CTA({
  title = 'Ready to Get Started?',
  subtitle = 'Transform your workflow with AI-powered tools. Contact our team to learn how Best AI Studio can help your business.',
  buttonText = 'Contact Us',
  buttonHref = '/contact',
}: CTAProps) {
  return (
    <section className="section-padding">
      <Container>
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl bg-foreground text-white p-10 md:p-16 lg:p-20 text-center">
            {/* Decorative elements */}
            <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 800 400" fill="none" preserveAspectRatio="none">
              <circle cx="100" cy="100" r="200" fill="white" opacity="0.02" />
              <circle cx="700" cy="300" r="250" fill="white" opacity="0.02" />
              <line x1="0" y1="200" x2="800" y2="200" stroke="white" strokeWidth="0.5" opacity="0.05" />
              <line x1="400" y1="0" x2="400" y2="400" stroke="white" strokeWidth="0.5" opacity="0.05" />
            </svg>

            <div className="relative z-10">
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl mb-4">
                {title}
              </h2>
              <p className="text-white/60 text-lg max-w-xl mx-auto mb-8">
                {subtitle}
              </p>
              <Button
                href={buttonHref}
                variant="secondary"
                size="lg"
                className="bg-white text-foreground hover:bg-white/90 border-none"
              >
                {buttonText}
                <ArrowRight size={18} />
              </Button>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  )
}
