import { Container } from '@/components/ui/container'
import { SectionHeader } from '@/components/ui/section-header'
import { Accordion } from '@/components/ui/accordion'
import { faqItems } from '@/data/faq'

export function FAQ() {
  return (
    <section className="section-padding">
      <Container>
        <div className="max-w-3xl mx-auto">
          <SectionHeader
            badge="FAQ"
            title="Frequently Asked Questions"
            subtitle="Everything you need to know about Best AI Studio and our services."
          />
          <Accordion items={faqItems} />
        </div>
      </Container>
    </section>
  )
}
