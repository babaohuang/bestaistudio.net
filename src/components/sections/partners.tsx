import { Container } from '@/components/ui/container'

const partners = [
  'TechForward',
  'NeuralWorks',
  'DataPrime',
  'CloudScale',
  'InnovateLab',
  'QuantumEdge',
  'SynthAI',
  'DeepLogic',
]

export function Partners() {
  return (
    <section className="py-12 md:py-16 border-y border-border bg-muted/30">
      <Container>
        <p className="text-center text-xs font-medium tracking-widest uppercase text-muted-foreground mb-8">
          Trusted by innovative teams worldwide
        </p>
      </Container>
      <div className="relative overflow-hidden">
        {/* Gradient masks */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10" />

        {/* Scrolling marquee */}
        <div className="flex animate-marquee">
          {[...partners, ...partners].map((name, i) => (
            <div
              key={i}
              className="flex-shrink-0 px-8 md:px-12 flex items-center"
            >
              <span className="text-lg md:text-xl font-bold text-foreground/10 whitespace-nowrap tracking-tight">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
