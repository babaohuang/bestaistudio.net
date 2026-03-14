import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { SectionHeader } from '@/components/ui/section-header'
import { ArrowRight, Check } from '@/components/icons/arrow-icons'
import { serviceIconMap } from '@/components/icons/service-icons'
import { services } from '@/data/services'
import { siteConfig } from '@/lib/constants'

interface PageProps {
  params: { slug: string }
}

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }))
}

export function generateMetadata({ params }: PageProps): Metadata {
  const service = services.find((s) => s.slug === params.slug)
  if (!service) return {}

  return {
    title: service.title,
    description: service.description,
    openGraph: {
      title: `${service.title} | ${siteConfig.name}`,
      description: service.description,
    },
  }
}

export default function ServicePage({ params }: PageProps) {
  const service = services.find((s) => s.slug === params.slug)
  if (!service) notFound()

  const IconComponent = serviceIconMap[service.iconName]
  const relatedServices = services
    .filter((s) => s.slug !== service.slug)
    .slice(0, 3)

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <div className="mb-6 flex justify-center">
              {IconComponent && <IconComponent size={64} className="text-foreground" />}
            </div>
            <Badge className="mb-4">{service.title}</Badge>
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl mb-6">
              {service.tagline}
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl leading-relaxed">
              {service.description}
            </p>
            <div className="mt-8">
              <Button href="/contact" variant="primary" size="lg">
                Get Started
                <ArrowRight size={18} />
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Features */}
      <section className="section-padding bg-muted/30">
        <Container>
          <SectionHeader
            badge="Features"
            title="What You Can Do"
            subtitle={`Explore the key capabilities of our ${service.title} service.`}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {service.features.map((feature) => (
              <Card key={feature.title} className="p-8">
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* How It Works */}
      <section className="section-padding">
        <Container>
          <SectionHeader
            badge="How It Works"
            title="Simple Three-Step Process"
            subtitle="Get started in minutes with our intuitive workflow."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {service.howItWorks.map((step) => (
              <div key={step.step} className="text-center">
                <div className="w-12 h-12 rounded-full bg-foreground text-white flex items-center justify-center text-lg font-bold mx-auto mb-4 font-mono">
                  {step.step}
                </div>
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Use Cases */}
      <section className="section-padding bg-dark-bg text-white">
        <Container>
          <SectionHeader
            badge="Use Cases"
            title="Built for Your Workflow"
            subtitle={`See how teams use ${service.title} in their daily work.`}
            light
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {service.useCases.map((useCase) => (
              <div
                key={useCase}
                className="flex items-center gap-3 bg-white/5 rounded-xl px-5 py-4"
              >
                <Check size={16} className="text-white/60 flex-shrink-0" />
                <span className="text-sm text-white/80">{useCase}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl mb-4">
              Ready to Try {service.title}?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Get in touch with our team to learn more about how {service.title} can
              transform your workflow.
            </p>
            <Button href="/contact" variant="primary" size="lg">
              Contact Us
              <ArrowRight size={18} />
            </Button>
          </div>
        </Container>
      </section>

      {/* Related Services */}
      <section className="section-padding bg-muted/30">
        <Container>
          <SectionHeader
            badge="Explore More"
            title="Related Services"
            subtitle="Discover more AI tools to supercharge your workflow."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {relatedServices.map((related) => {
              const RelatedIcon = serviceIconMap[related.iconName]
              return (
                <Link key={related.slug} href={`/services/${related.slug}`}>
                  <Card hover className="h-full">
                    <div className="mb-3">
                      {RelatedIcon && <RelatedIcon size={32} />}
                    </div>
                    <h3 className="font-semibold mb-1">{related.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {related.tagline}
                    </p>
                  </Card>
                </Link>
              )
            })}
          </div>
        </Container>
      </section>
    </>
  )
}
