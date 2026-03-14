'use client'

import { useState } from 'react'
import { Container } from '@/components/ui/container'
import { Input, Textarea } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { EmailIcon } from '@/components/icons/social-icons'
import { siteConfig } from '@/lib/constants'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <section className="pt-32 pb-20 md:pt-40 md:pb-28">
        <Container>
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-4 block">
              Contact
            </span>
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl mb-6">
              Get in Touch
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl leading-relaxed">
              Have a question, want a demo, or ready to get started? We&apos;d love
              to hear from you.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-12 max-w-5xl mx-auto">
            {/* Contact Form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <Card className="p-10 text-center">
                  <div className="w-16 h-16 bg-foreground text-white rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
                  <p className="text-muted-foreground">
                    Thanks for reaching out. Our team will get back to you within 24 hours.
                  </p>
                </Card>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">
                        Name
                      </label>
                      <Input
                        id="name"
                        placeholder="Your name"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        Email
                      </label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@company.com"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium mb-2">
                      Subject
                    </label>
                    <Input
                      id="subject"
                      placeholder="How can we help?"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your project or question..."
                      rows={6}
                      required
                    />
                  </div>
                  <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
                    Send Message
                  </Button>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                    <EmailIcon size={18} />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Email Us</h3>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {siteConfig.email}
                    </a>
                    <p className="text-xs text-muted-foreground mt-1">
                      We typically respond within 24 hours.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-muted border-none">
                <h3 className="font-semibold mb-2">Enterprise Inquiries</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Looking for custom solutions, dedicated support, or volume
                  licensing? Contact us at{' '}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-foreground underline"
                  >
                    {siteConfig.email}
                  </a>{' '}
                  with your requirements.
                </p>
              </Card>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
