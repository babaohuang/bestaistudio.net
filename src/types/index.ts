export interface Service {
  slug: string
  title: string
  tagline: string
  description: string
  iconName: string
  features: {
    title: string
    description: string
  }[]
  useCases: string[]
  howItWorks: {
    step: number
    title: string
    description: string
  }[]
}

export interface FAQItem {
  question: string
  answer: string
}

export interface Testimonial {
  name: string
  role: string
  company: string
  quote: string
  initials: string
}

export interface NavItem {
  label: string
  href: string
}

export interface FooterColumn {
  title: string
  links: NavItem[]
}

export interface StatItem {
  value: number
  suffix: string
  label: string
}
