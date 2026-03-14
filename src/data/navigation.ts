import type { NavItem, FooterColumn } from '@/types'

export const mainNav: NavItem[] = [
  { label: 'Services', href: '/#services' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export const footerColumns: FooterColumn[] = [
  {
    title: 'Services',
    links: [
      { label: 'AI Image Generation', href: '/services/ai-image-generation' },
      { label: 'AI Video Creation', href: '/services/ai-video-creation' },
      { label: 'AI Music Production', href: '/services/ai-music-production' },
      { label: 'AI Browser Agent', href: '/services/ai-browser-agent' },
      { label: 'AI Writing & Content', href: '/services/ai-writing-content' },
      { label: 'AI Code Assistant', href: '/services/ai-code-assistant' },
      { label: 'AI Voice & Speech', href: '/services/ai-voice-speech' },
      { label: 'AI Data Analytics', href: '/services/ai-data-analytics' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'Blog', href: '#' },
      { label: 'Careers', href: '#' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms of Service', href: '/terms-of-service' },
    ],
  },
]
