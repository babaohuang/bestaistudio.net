import type { Metadata } from 'next'
import { Container } from '@/components/ui/container'
import { siteConfig } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of Service for Best AI Studio. Read our terms and conditions for using our platform.',
}

export default function TermsOfServicePage() {
  return (
    <section className="pt-32 pb-20 md:pt-40 md:pb-28">
      <Container>
        <div className="max-w-3xl mx-auto">
          <span className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-4 block">
            Legal
          </span>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl mb-4">
            Terms of Service
          </h1>
          <p className="text-muted-foreground mb-12">
            Last updated: March 2026
          </p>

          <div className="prose prose-neutral max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
              <p className="text-muted-foreground leading-relaxed">
                By accessing or using Best AI Studio&apos;s website and services at {siteConfig.url}, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">2. Description of Services</h2>
              <p className="text-muted-foreground leading-relaxed">
                Best AI Studio provides AI-powered tools and services including but not limited to image generation, video creation, music production, code assistance, data analytics, and more. We reserve the right to modify, suspend, or discontinue any part of our services at any time.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">3. User Accounts</h2>
              <p className="text-muted-foreground leading-relaxed">
                You may need to create an account to access certain services. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">4. Acceptable Use</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                You agree not to use our services to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Generate content that is illegal, harmful, or infringes on others&apos; rights</li>
                <li>Attempt to reverse-engineer or extract our AI models</li>
                <li>Overload, disrupt, or interfere with our infrastructure</li>
                <li>Use automated systems to access our services without permission</li>
                <li>Impersonate any person or entity</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">5. Intellectual Property</h2>
              <p className="text-muted-foreground leading-relaxed">
                Content generated through our services is owned by you, subject to our underlying intellectual property rights. You grant us a limited license to process your inputs for the purpose of providing our services. Our platform, brand, and proprietary technology remain our exclusive property.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">6. Limitation of Liability</h2>
              <p className="text-muted-foreground leading-relaxed">
                To the maximum extent permitted by law, Best AI Studio shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of our services. Our total liability shall not exceed the amount you paid us in the twelve months preceding the claim.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">7. Disclaimer of Warranties</h2>
              <p className="text-muted-foreground leading-relaxed">
                Our services are provided &quot;as is&quot; and &quot;as available&quot; without warranties of any kind, either express or implied. We do not guarantee that our services will be uninterrupted, error-free, or that AI-generated outputs will be accurate or suitable for any particular purpose.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">8. Termination</h2>
              <p className="text-muted-foreground leading-relaxed">
                We may terminate or suspend your access to our services at any time, with or without cause. Upon termination, your right to use our services will immediately cease.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">9. Governing Law</h2>
              <p className="text-muted-foreground leading-relaxed">
                These Terms shall be governed by and construed in accordance with applicable laws, without regard to conflict of law principles.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">10. Changes to Terms</h2>
              <p className="text-muted-foreground leading-relaxed">
                We reserve the right to update these Terms at any time. We will notify users of material changes by posting the updated terms on our website. Continued use of our services constitutes acceptance of the revised terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">11. Contact</h2>
              <p className="text-muted-foreground leading-relaxed">
                For questions about these Terms of Service, please contact us at{' '}
                <a href={`mailto:${siteConfig.email}`} className="text-foreground underline">
                  {siteConfig.email}
                </a>.
              </p>
            </section>
          </div>
        </div>
      </Container>
    </section>
  )
}
