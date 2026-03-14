'use client'

import { useState } from 'react'
import { Container } from '@/components/ui/container'
import { Input } from '@/components/ui/input'
import { FadeIn } from '@/components/animations/fade-in'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setEmail('')
    }
  }

  return (
    <section className="bg-dark-bg text-white py-20 md:py-28">
      <Container>
        <FadeIn>
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl mb-4">
              Stay in the Loop
            </h2>
            <p className="text-white/50 text-lg mb-8">
              Get updates on new AI tools, features, and industry insights.
              No spam, unsubscribe anytime.
            </p>

            {submitted ? (
              <div className="bg-white/10 rounded-xl p-6">
                <p className="text-white font-medium">
                  Thanks for subscribing! We&apos;ll keep you posted.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:ring-white"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-white text-foreground font-medium rounded-lg hover:bg-white/90 transition-colors flex-shrink-0 active:scale-[0.98]"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </FadeIn>
      </Container>
    </section>
  )
}
