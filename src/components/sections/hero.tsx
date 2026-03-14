'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { TextReveal } from '@/components/animations/text-reveal'
import { FadeIn } from '@/components/animations/fade-in'
import { ParallaxFloat } from '@/components/animations/parallax-float'
import { ArrowRight } from '@/components/icons/arrow-icons'

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-[#fafafa]">

      {/* ── 1. Subtle grid ── */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.035]" style={{
        backgroundImage: `linear-gradient(to right, #0a0a0a 1px, transparent 1px), linear-gradient(to bottom, #0a0a0a 1px, transparent 1px)`,
        backgroundSize: '72px 72px',
      }} />

      {/* ── 2. Large pulsing concentric rings ── */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.8, ease: 'easeOut' }}
          className="relative"
        >
          <svg width="900" height="900" viewBox="0 0 900 900" fill="none"
            className="text-foreground w-[550px] h-[550px] md:w-[750px] md:h-[750px] lg:w-[900px] lg:h-[900px]">

            {/* Pulsing rings */}
            <circle cx="450" cy="450" r="440" stroke="currentColor" strokeWidth="0.6" opacity="0.05"
              style={{ animation: 'pulse-ring 6s ease-in-out infinite' }} />
            <circle cx="450" cy="450" r="340" stroke="currentColor" strokeWidth="0.6" opacity="0.07"
              style={{ animation: 'pulse-ring-alt 5s ease-in-out infinite' }} />
            <circle cx="450" cy="450" r="240" stroke="currentColor" strokeWidth="0.8" opacity="0.09"
              style={{ animation: 'pulse-ring 7s ease-in-out infinite' }} />
            <circle cx="450" cy="450" r="150" stroke="currentColor" strokeWidth="1" opacity="0.12"
              style={{ animation: 'pulse-ring-alt 4s ease-in-out infinite' }} />

            {/* Flowing dashed rings */}
            <circle cx="450" cy="450" r="395" stroke="currentColor" strokeWidth="0.8" opacity="0.06"
              strokeDasharray="6 14"
              style={{ animation: 'dash-flow 4s linear infinite' }} />
            <circle cx="450" cy="450" r="290" stroke="currentColor" strokeWidth="0.6" opacity="0.05"
              strokeDasharray="4 10"
              style={{ animation: 'dash-flow-reverse 3s linear infinite' }} />
            <circle cx="450" cy="450" r="190" stroke="currentColor" strokeWidth="0.6" opacity="0.07"
              strokeDasharray="3 8"
              style={{ animation: 'dash-flow 5s linear infinite' }} />

            {/* Cross hairs */}
            <line x1="450" y1="0" x2="450" y2="900" stroke="currentColor" strokeWidth="0.3" opacity="0.04" />
            <line x1="0" y1="450" x2="900" y2="450" stroke="currentColor" strokeWidth="0.3" opacity="0.04" />
            <line x1="120" y1="120" x2="780" y2="780" stroke="currentColor" strokeWidth="0.3" opacity="0.025" />
            <line x1="780" y1="120" x2="120" y2="780" stroke="currentColor" strokeWidth="0.3" opacity="0.025" />
          </svg>
        </motion.div>
      </div>

      {/* ── 3. Radar sweep line ── */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="relative w-[900px] h-[900px]" style={{ animation: 'sweep 12s linear infinite' }}>
          <div className="absolute top-0 left-1/2 -translate-x-[0.5px] w-[1px] h-1/2 origin-bottom"
            style={{
              background: 'linear-gradient(to top, rgba(10,10,10,0.08), transparent)',
            }}
          />
        </div>
      </div>

      {/* ── 4. Orbiting particles ── */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {/* Orbit 1 — large, slow */}
        {[0, 120, 240].map((deg) => (
          <div key={`o1-${deg}`}
            className="absolute w-2.5 h-2.5 rounded-full bg-foreground/[0.15] hero-orbit"
            style={{
              '--radius': '220px',
              '--duration': '20s',
              animationDelay: `${-deg / 360 * 20}s`,
            } as React.CSSProperties}
          />
        ))}
        {/* Orbit 2 — medium, opposite */}
        {[0, 90, 180, 270].map((deg) => (
          <div key={`o2-${deg}`}
            className="absolute w-1.5 h-1.5 rounded-full bg-foreground/[0.12] hero-orbit-reverse"
            style={{
              '--radius': '170px',
              '--duration': '15s',
              animationDelay: `${-deg / 360 * 15}s`,
            } as React.CSSProperties}
          />
        ))}
        {/* Orbit 3 — small, fast */}
        {[0, 180].map((deg) => (
          <div key={`o3-${deg}`}
            className="absolute w-1 h-1 rounded-full bg-foreground/[0.2] hero-orbit"
            style={{
              '--radius': '75px',
              '--duration': '8s',
              animationDelay: `${-deg / 360 * 8}s`,
            } as React.CSSProperties}
          />
        ))}
      </div>

      {/* ── 5. Animated constellation nodes (pulsing + connected) ── */}
      <div className="absolute inset-0 pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 1440 900" fill="none" preserveAspectRatio="xMidYMid slice">
          {/* Animated flowing connection lines */}
          <line x1="180" y1="160" x2="380" y2="100" stroke="#0a0a0a" strokeWidth="0.5" opacity="0.06"
            strokeDasharray="4 6" style={{ animation: 'dash-flow 3s linear infinite' }} />
          <line x1="380" y1="100" x2="520" y2="190" stroke="#0a0a0a" strokeWidth="0.5" opacity="0.05"
            strokeDasharray="4 6" style={{ animation: 'dash-flow-reverse 4s linear infinite' }} />
          <line x1="180" y1="160" x2="520" y2="190" stroke="#0a0a0a" strokeWidth="0.3" opacity="0.04"
            strokeDasharray="3 8" style={{ animation: 'dash-flow 5s linear infinite' }} />
          <line x1="520" y1="190" x2="650" y2="130" stroke="#0a0a0a" strokeWidth="0.3" opacity="0.03"
            strokeDasharray="3 8" style={{ animation: 'dash-flow-reverse 3.5s linear infinite' }} />

          <line x1="1050" y1="130" x2="1230" y2="200" stroke="#0a0a0a" strokeWidth="0.5" opacity="0.06"
            strokeDasharray="4 6" style={{ animation: 'dash-flow-reverse 3s linear infinite' }} />
          <line x1="1230" y1="200" x2="1100" y2="280" stroke="#0a0a0a" strokeWidth="0.5" opacity="0.05"
            strokeDasharray="4 6" style={{ animation: 'dash-flow 4s linear infinite' }} />
          <line x1="1050" y1="130" x2="1100" y2="280" stroke="#0a0a0a" strokeWidth="0.3" opacity="0.04"
            strokeDasharray="3 8" style={{ animation: 'dash-flow-reverse 5s linear infinite' }} />
          <line x1="900" y1="170" x2="1050" y2="130" stroke="#0a0a0a" strokeWidth="0.3" opacity="0.03"
            strokeDasharray="3 8" style={{ animation: 'dash-flow 4.5s linear infinite' }} />

          <line x1="130" y1="680" x2="320" y2="740" stroke="#0a0a0a" strokeWidth="0.5" opacity="0.06"
            strokeDasharray="4 6" style={{ animation: 'dash-flow 3.5s linear infinite' }} />
          <line x1="320" y1="740" x2="450" y2="660" stroke="#0a0a0a" strokeWidth="0.5" opacity="0.05"
            strokeDasharray="4 6" style={{ animation: 'dash-flow-reverse 4s linear infinite' }} />
          <line x1="130" y1="680" x2="450" y2="660" stroke="#0a0a0a" strokeWidth="0.3" opacity="0.04"
            strokeDasharray="3 8" style={{ animation: 'dash-flow 5s linear infinite' }} />

          <line x1="1100" y1="690" x2="1280" y2="630" stroke="#0a0a0a" strokeWidth="0.5" opacity="0.06"
            strokeDasharray="4 6" style={{ animation: 'dash-flow-reverse 3.5s linear infinite' }} />
          <line x1="1100" y1="690" x2="1020" y2="750" stroke="#0a0a0a" strokeWidth="0.5" opacity="0.05"
            strokeDasharray="4 6" style={{ animation: 'dash-flow 4s linear infinite' }} />
          <line x1="1020" y1="750" x2="1280" y2="630" stroke="#0a0a0a" strokeWidth="0.3" opacity="0.04"
            strokeDasharray="3 8" style={{ animation: 'dash-flow-reverse 5s linear infinite' }} />

          {/* Pulsing nodes */}
          {[
            { cx: 180, cy: 160, rMin: 2, rMax: 4.5, oMin: 0.08, oMax: 0.2, dur: '3s' },
            { cx: 380, cy: 100, rMin: 1.5, rMax: 3.5, oMin: 0.06, oMax: 0.15, dur: '4s' },
            { cx: 520, cy: 190, rMin: 2, rMax: 4, oMin: 0.07, oMax: 0.18, dur: '3.5s' },
            { cx: 650, cy: 130, rMin: 1.5, rMax: 3, oMin: 0.05, oMax: 0.12, dur: '4.5s' },
            { cx: 1050, cy: 130, rMin: 2, rMax: 4, oMin: 0.07, oMax: 0.18, dur: '3s' },
            { cx: 1230, cy: 200, rMin: 1.5, rMax: 3.5, oMin: 0.06, oMax: 0.14, dur: '3.8s' },
            { cx: 1100, cy: 280, rMin: 1.5, rMax: 3, oMin: 0.05, oMax: 0.12, dur: '4.2s' },
            { cx: 900, cy: 170, rMin: 1.5, rMax: 3, oMin: 0.04, oMax: 0.1, dur: '5s' },
            { cx: 130, cy: 680, rMin: 2, rMax: 4, oMin: 0.06, oMax: 0.16, dur: '3.2s' },
            { cx: 320, cy: 740, rMin: 1.5, rMax: 3.5, oMin: 0.07, oMax: 0.15, dur: '4s' },
            { cx: 450, cy: 660, rMin: 2, rMax: 4.5, oMin: 0.05, oMax: 0.14, dur: '3.6s' },
            { cx: 1100, cy: 690, rMin: 2, rMax: 4, oMin: 0.07, oMax: 0.16, dur: '3.4s' },
            { cx: 1280, cy: 630, rMin: 1.5, rMax: 3, oMin: 0.06, oMax: 0.13, dur: '4.1s' },
            { cx: 1020, cy: 750, rMin: 2, rMax: 4, oMin: 0.05, oMax: 0.12, dur: '3.9s' },
          ].map((n, i) => (
            <circle key={i} cx={n.cx} cy={n.cy} r={n.rMin} fill="#0a0a0a"
              style={{
                '--r-min': n.rMin,
                '--r-max': n.rMax,
                '--o-min': n.oMin,
                '--o-max': n.oMax,
                animation: `node-pulse ${n.dur} ease-in-out infinite`,
                animationDelay: `${i * 0.3}s`,
              } as React.CSSProperties}
            />
          ))}
        </svg>
      </div>

      {/* ── 6. Floating particles (drift across screen) ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[
          { left: '5%',  top: '15%', dx: '120px', dy: '-80px',  dur: '12s', delay: '0s',   size: 'w-1 h-1' },
          { left: '85%', top: '20%', dx: '-100px', dy: '60px',  dur: '15s', delay: '2s',   size: 'w-1.5 h-1.5' },
          { left: '15%', top: '75%', dx: '80px',  dy: '-120px', dur: '18s', delay: '4s',   size: 'w-1 h-1' },
          { left: '90%', top: '80%', dx: '-140px', dy: '-40px', dur: '14s', delay: '1s',   size: 'w-1 h-1' },
          { left: '40%', top: '10%', dx: '60px',  dy: '100px',  dur: '20s', delay: '6s',   size: 'w-1.5 h-1.5' },
          { left: '60%', top: '85%', dx: '-50px', dy: '-130px', dur: '16s', delay: '3s',   size: 'w-1 h-1' },
          { left: '25%', top: '45%', dx: '90px',  dy: '-60px',  dur: '22s', delay: '8s',   size: 'w-0.5 h-0.5' },
          { left: '75%', top: '50%', dx: '-70px', dy: '90px',   dur: '19s', delay: '5s',   size: 'w-0.5 h-0.5' },
          { left: '50%', top: '30%', dx: '40px',  dy: '80px',   dur: '25s', delay: '10s',  size: 'w-1 h-1' },
          { left: '10%', top: '55%', dx: '110px', dy: '-50px',  dur: '17s', delay: '7s',   size: 'w-1 h-1' },
        ].map((p, i) => (
          <div
            key={i}
            className={`absolute ${p.size} rounded-full bg-foreground/[0.15]`}
            style={{
              left: p.left,
              top: p.top,
              '--dx': p.dx,
              '--dy': p.dy,
              animation: `float-particle ${p.dur} ease-in-out infinite`,
              animationDelay: p.delay,
            } as React.CSSProperties}
          />
        ))}
      </div>

      {/* ── 7. Horizontal scan line ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute left-0 right-0 h-[1px] bg-foreground/[0.06]"
          style={{ animation: 'scan-line 8s linear infinite' }}
        />
      </div>

      {/* ── 8. Gradient orbs (animated drift) ── */}
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full bg-gradient-radial from-neutral-300/20 via-neutral-200/5 to-transparent blur-3xl pointer-events-none"
        animate={{ x: [0, 30, -20, 0], y: [0, -25, 15, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        style={{ top: '-10%', left: '-5%' }}
      />
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full bg-gradient-radial from-neutral-400/15 via-neutral-200/5 to-transparent blur-3xl pointer-events-none"
        animate={{ x: [0, -40, 20, 0], y: [0, 20, -30, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
        style={{ bottom: '-10%', right: '-5%' }}
      />
      <motion.div
        className="absolute w-[350px] h-[350px] rounded-full bg-gradient-radial from-neutral-300/10 to-transparent blur-2xl pointer-events-none"
        animate={{ x: [0, 20, -15, 0], y: [0, -20, 25, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        style={{ top: '25%', right: '18%' }}
      />

      {/* ── 9. Slowly rotating geometric shapes ── */}
      <ParallaxFloat speed={0.3} className="absolute top-24 left-[7%] hidden lg:block">
        <motion.svg width="110" height="110" viewBox="0 0 110 110" fill="none" className="text-foreground"
          animate={{ rotate: 360 }} transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}>
          <rect x="15" y="15" width="80" height="80" rx="16" stroke="currentColor" strokeWidth="1" opacity="0.08" />
          <rect x="32" y="32" width="46" height="46" rx="10" stroke="currentColor" strokeWidth="0.8" opacity="0.06" />
          <rect x="45" y="45" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="0.6" opacity="0.04" />
        </motion.svg>
      </ParallaxFloat>

      <ParallaxFloat speed={-0.4} className="absolute top-36 right-[8%] hidden lg:block">
        <motion.svg width="95" height="95" viewBox="0 0 95 95" fill="none" className="text-foreground"
          animate={{ rotate: -360 }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}>
          <circle cx="47.5" cy="47.5" r="42" stroke="currentColor" strokeWidth="1" opacity="0.08" />
          <circle cx="47.5" cy="47.5" r="26" stroke="currentColor" strokeWidth="0.8" opacity="0.06" />
          <circle cx="47.5" cy="47.5" r="12" stroke="currentColor" strokeWidth="0.6" opacity="0.05" />
          <circle cx="47.5" cy="47.5" r="3" fill="currentColor" opacity="0.10" />
        </motion.svg>
      </ParallaxFloat>

      <ParallaxFloat speed={0.5} className="absolute bottom-40 left-[10%] hidden lg:block">
        <motion.svg width="70" height="70" viewBox="0 0 70 70" fill="none" className="text-foreground"
          animate={{ rotate: 360 }} transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}>
          <polygon points="35,3 67,35 35,67 3,35" stroke="currentColor" strokeWidth="1" opacity="0.08" />
          <polygon points="35,16 54,35 35,54 16,35" stroke="currentColor" strokeWidth="0.7" opacity="0.05" />
        </motion.svg>
      </ParallaxFloat>

      <ParallaxFloat speed={-0.3} className="absolute bottom-32 right-[12%] hidden lg:block">
        <motion.svg width="100" height="100" viewBox="0 0 100 100" fill="none" className="text-foreground"
          animate={{ rotate: -360 }} transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}>
          <polygon points="50,5 95,27 95,73 50,95 5,73 5,27" stroke="currentColor" strokeWidth="1" opacity="0.06" />
          <polygon points="50,22 78,36 78,64 50,78 22,64 22,36" stroke="currentColor" strokeWidth="0.6" opacity="0.04" />
        </motion.svg>
      </ParallaxFloat>

      {/* Additional shapes for medium screens */}
      <ParallaxFloat speed={0.2} className="absolute top-[60%] left-[5%] hidden md:block lg:hidden">
        <motion.svg width="60" height="60" viewBox="0 0 60 60" fill="none" className="text-foreground"
          animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}>
          <polygon points="30,5 55,20 55,40 30,55 5,40 5,20" stroke="currentColor" strokeWidth="0.8" opacity="0.06" />
        </motion.svg>
      </ParallaxFloat>

      {/* ── Content ── */}
      <Container className="relative z-10 text-center">
        <FadeIn delay={0}>
          <Badge className="mb-6">AI-Powered Creative Platform</Badge>
        </FadeIn>

        <h1 className="text-5xl font-bold tracking-tight md:text-6xl lg:text-7xl xl:text-8xl mb-6">
          <TextReveal text="The Future of AI, Today." delay={0.2} />
        </h1>

        <FadeIn delay={0.6}>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground md:text-xl lg:text-2xl leading-relaxed">
            Generate images, videos, music, code, and more — all powered by
            cutting-edge artificial intelligence. One platform, infinite possibilities.
          </p>
        </FadeIn>

        <FadeIn delay={0.8}>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/#services" variant="primary" size="lg">
              Explore Services
              <ArrowRight size={18} />
            </Button>
            <Button href="/contact" variant="secondary" size="lg">
              Contact Us
            </Button>
          </div>
        </FadeIn>

        <FadeIn delay={1}>
          <div className="mt-16 flex items-center justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-foreground" />
              9+ AI Tools
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-foreground" />
              Enterprise Ready
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-foreground" />
              API Access
            </div>
          </div>
        </FadeIn>
      </Container>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-white to-transparent" />
    </section>
  )
}
