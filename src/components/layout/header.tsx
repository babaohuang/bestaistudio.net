'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Logo } from '@/components/icons/logo'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { MenuIcon } from '@/components/icons/arrow-icons'
import { MobileNav } from './mobile-nav'
import { mainNav } from '@/data/navigation'

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/80 backdrop-blur-xl border-b border-border shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <Container>
          <nav className="flex items-center justify-between h-16 md:h-20">
            <Link href="/" className="relative z-10">
              <Logo />
            </Link>

            <div className="hidden md:flex items-center gap-8">
              {mainNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-3">
              <Button href="/contact" variant="primary" size="sm">
                Get in Touch
              </Button>
            </div>

            <button
              className="md:hidden relative z-10 p-2 -mr-2"
              onClick={() => setIsMobileOpen(true)}
              aria-label="Open menu"
            >
              <MenuIcon />
            </button>
          </nav>
        </Container>
      </header>

      <MobileNav isOpen={isMobileOpen} onClose={() => setIsMobileOpen(false)} />
    </>
  )
}
