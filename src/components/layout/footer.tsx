import Link from 'next/link'
import { Container } from '@/components/ui/container'
import { Logo } from '@/components/icons/logo'
import { footerColumns } from '@/data/navigation'
import { siteConfig } from '@/lib/constants'

export function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <Container>
        <div className="py-16 md:py-20">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-5">
            {/* Brand column */}
            <div className="lg:col-span-2">
              <Logo />
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-sm">
                Your all-in-one AI creative platform. Empowering creators,
                developers, and businesses with cutting-edge artificial intelligence.
              </p>
              <p className="mt-4 text-sm text-muted-foreground">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-foreground transition-colors"
                >
                  {siteConfig.email}
                </a>
              </p>
            </div>

            {/* Link columns */}
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h3 className="text-sm font-semibold tracking-wide uppercase text-foreground">
                  {column.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Best AI Studio. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            {siteConfig.email}
          </p>
        </div>
      </Container>
    </footer>
  )
}
