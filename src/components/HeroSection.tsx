'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const tags = ['React', 'TypeScript', 'Three.js', 'UI/UX', 'Next.js']

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const line1Ref = useRef<HTMLHeadingElement>(null)
  const line2Ref = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLDivElement>(null)
  const tagsRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

    tl.fromTo(
      [line1Ref.current, line2Ref.current],
      { y: 200, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.2, duration: 1.4 }
    )
    .fromTo(
      subtitleRef.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 1 },
      '-=0.6'
    )
    .fromTo(
      tagsRef.current!.children,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.08, duration: 0.5, ease: 'back.out(1.7)' },
      '-=0.5'
    )
    .fromTo(
      scrollRef.current,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.8 },
      '-=0.3'
    )

    return () => { tl.kill() }
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 text-center"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-2">
          <h1
            ref={line1Ref}
            className="text-[clamp(3rem,12vw,10rem)] font-black leading-[0.85] tracking-tighter uppercase gradient-text"
          >
            Harun
          </h1>
        </div>
        <div className="mb-6">
          <h1
            ref={line2Ref}
            className="text-[clamp(3rem,12vw,10rem)] font-black leading-[0.85] tracking-tighter uppercase gradient-text-subtle"
          >
            Jaganjac
          </h1>
        </div>

        <div ref={subtitleRef} className="mb-8">
          <p className="text-lg md:text-xl text-muted max-w-xl mx-auto leading-relaxed">
            Interactive Media Student &mdash; crafting digital experiences
            with code, creativity, and a love for pushing boundaries.
          </p>
        </div>

        <div ref={tagsRef} className="flex flex-wrap gap-3 justify-center">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-sm text-muted hover:border-accent/50 hover:text-accent transition-all duration-300 interactive"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div ref={scrollRef} className="absolute bottom-12 flex flex-col items-center gap-2">
        <span className="text-xs text-muted tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-accent to-transparent">
          <div className="w-[1px] h-3 bg-accent scroll-indicator" />
        </div>
      </div>
    </section>
  )
}
