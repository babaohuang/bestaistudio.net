import { Hero } from '@/components/sections/hero'
import { Partners } from '@/components/sections/partners'
import { ServicesGrid } from '@/components/sections/services-grid'
import { ServiceShowcase } from '@/components/sections/service-showcase'
import { Stats } from '@/components/sections/stats'
import { Testimonials } from '@/components/sections/testimonials'
import { AboutPreview } from '@/components/sections/about-preview'
import { FAQ } from '@/components/sections/faq'
import { Newsletter } from '@/components/sections/newsletter'
import { CTA } from '@/components/sections/cta'
import { services } from '@/data/services'

export default function Home() {
  const showcaseServices = [
    services[0], // AI Image Generation
    services[1], // AI Video Creation
    services[3], // AI Browser Agent
  ]

  return (
    <>
      <Hero />
      <Partners />
      <ServicesGrid />

      {showcaseServices.map((service, index) => (
        <ServiceShowcase
          key={service.slug}
          service={service}
          reverse={index % 2 === 1}
        />
      ))}

      <Stats />
      <Testimonials />
      <AboutPreview />
      <FAQ />
      <Newsletter />
      <CTA />
    </>
  )
}
