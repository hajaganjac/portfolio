'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.contact-heading',
        { y: 60, opacity: 0 },
        { scrollTrigger: { trigger: '.contact-heading', start: 'top 80%' }, y: 0, opacity: 1, duration: 1, ease: 'power4.out' }
      )
      gsap.fromTo('.contact-sub',
        { y: 30, opacity: 0 },
        { scrollTrigger: { trigger: '.contact-sub', start: 'top 85%' }, y: 0, opacity: 1, duration: 0.8, delay: 0.2, ease: 'power3.out' }
      )
      gsap.fromTo('.contact-btn',
        { y: 20, opacity: 0 },
        { scrollTrigger: { trigger: '.contact-btn', start: 'top 90%' }, y: 0, opacity: 1, stagger: 0.1, duration: 0.6, delay: 0.3, ease: 'power3.out' }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="contact" className="relative z-10 py-40 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <span className="contact-heading text-xs font-mono tracking-[0.4em] text-accent/60 uppercase mb-6 block">Get in Touch</span>
        <h2 className="contact-heading text-5xl md:text-8xl font-black tracking-tighter mb-6">
          Let&apos;s Build<br />
          <span className="gradient-text">Something Great</span>
        </h2>
        <p className="contact-sub text-white/40 text-lg md:text-xl max-w-md mx-auto leading-relaxed mb-14">
          Got a project in mind? Want to collaborate?<br />
          I&apos;m always open to new opportunities.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="https://github.com/hajaganjac"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-btn group flex items-center gap-3 px-8 py-4 rounded-2xl border border-white/[0.06] hover:border-white/[0.15] bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-500 interactive"
          >
            <svg className="w-5 h-5 text-white/40 group-hover:text-white transition-colors duration-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            <span className="font-semibold text-white/60 group-hover:text-white transition-colors duration-500">GitHub</span>
            <svg className="w-4 h-4 text-white/20 group-hover:text-white/60 group-hover:translate-x-1 transition-all duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>

          <a
            href="mailto:harun@example.com"
            className="contact-btn group flex items-center gap-3 px-8 py-4 rounded-2xl border border-accent/20 bg-accent/[0.06] hover:bg-accent/[0.12] hover:border-accent/30 transition-all duration-500 interactive"
          >
            <svg className="w-5 h-5 text-accent/70 group-hover:text-accent transition-colors duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span className="font-semibold text-accent/80 group-hover:text-accent transition-colors duration-500">Say Hello</span>
            <svg className="w-4 h-4 text-accent/30 group-hover:text-accent/60 group-hover:translate-x-1 transition-all duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
