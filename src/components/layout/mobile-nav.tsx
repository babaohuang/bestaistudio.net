'use client'

import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { CloseIcon } from '@/components/icons/arrow-icons'
import { Logo } from '@/components/icons/logo'
import { mainNav } from '@/data/navigation'

interface MobileNavProps {
  isOpen: boolean
  onClose: () => void
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed top-0 right-0 bottom-0 w-80 bg-white z-50 shadow-2xl"
          >
            <div className="flex items-center justify-between p-5 border-b border-border">
              <Logo />
              <button onClick={onClose} className="p-2 -mr-2" aria-label="Close menu">
                <CloseIcon />
              </button>
            </div>

            <nav className="p-5 space-y-1">
              {mainNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className="block px-4 py-3 text-base font-medium rounded-lg hover:bg-muted transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-4 mt-4 border-t border-border">
                <Link
                  href="/contact"
                  onClick={onClose}
                  className="block px-4 py-3 text-base font-medium text-white bg-foreground rounded-lg text-center hover:bg-foreground/90 transition-colors"
                >
                  Get in Touch
                </Link>
              </div>
            </nav>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
