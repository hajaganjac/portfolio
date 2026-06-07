'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    title: 'BudgetBites',
    subtitle: 'Student Budget & Recipe App',
    description:
      'Full-featured budgeting and recipe app for students. Dashboard, recipe generator, meal planner, and gamified achievements — three iterations of refinement.',
    tags: ['React', 'TypeScript', 'Tailwind', 'Recharts', 'Radix UI'],
    url: 'https://budgetbites2-72nz.vercel.app/',
    github: 'https://github.com/hajaganjac/BudgetBitess',
    color: '#ff6b6b',
    accent: 'from-red-500/20 to-orange-500/10',
  },
  {
    title: 'Flash Hangs',
    subtitle: 'Spontaneous Event Networking',
    description:
      'Prototype for We Are Playgrounds — spontaneous meetups with topic, vibe, and location tagging. Designed to break social barriers at events.',
    tags: ['React', 'TypeScript', 'Motion', 'UX Design'],
    url: 'https://playgrounds-flashhangs-feature.vercel.app',
    github: 'https://github.com/hajaganjac/PlaygroundsFlashhangsFeature',
    color: '#6c63ff',
    accent: 'from-violet-500/20 to-indigo-500/10',
  },
  {
    title: 'Circles',
    subtitle: 'Interest-Based Communities',
    description:
      'Discover and join interest-based groups — Motion Design, 3D Animation, Interactive Design. Member grids, search, dark UI with colorful accents.',
    tags: ['React', 'TypeScript', 'MUI', 'Motion'],
    url: 'https://circles-six-pearl.vercel.app',
    github: 'https://github.com/hajaganjac/Circles',
    color: '#00f0ff',
    accent: 'from-cyan-500/20 to-blue-500/10',
  },
  {
    title: 'USINET 2026',
    subtitle: 'Alumni Reunion Event Site',
    description:
      'Polished landing page for the annual HSI/USI alumni reunion at TU/e. Ambient animated canvas, stats, tech showcase, gradient design system.',
    tags: ['React', 'TypeScript', 'Motion', 'Canvas'],
    url: '#',
    github: 'https://github.com/hajaganjac/usinet',
    color: '#6c63ff',
    accent: 'from-violet-500/20 to-purple-500/10',
  },
  {
    title: 'Iskra Portfolio',
    subtitle: 'Photography & Design Portfolio',
    description:
      'Elegant portfolio for a fellow student. Minimalist design, warm palette, selected works gallery, and clean typography.',
    tags: ['HTML', 'CSS', 'Design'],
    url: 'https://iskraa.vercel.app',
    github: 'https://github.com/hajaganjac/iskraa',
    color: '#ff6b6b',
    accent: 'from-pink-500/20 to-rose-500/10',
  },
]

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(cardRef.current,
        { y: 60, opacity: 0 },
        {
          scrollTrigger: { trigger: cardRef.current, start: 'top 85%' },
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: index * 0.1,
          ease: 'power3.out',
        }
      )
    })
    return () => ctx.revert()
  }, [index])

  const handleClick = () => {
    if (project.url !== '#') window.open(project.url, '_blank', 'noopener,noreferrer')
  }

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={handleClick}
      className="group relative cursor-pointer interactive"
    >
      <div className={`relative rounded-3xl border border-white/[0.06] overflow-hidden transition-all duration-700 ${hovered ? 'border-white/[0.12]' : ''}`}>
        {/* Gradient background */}
        <div className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
        <div className="absolute inset-0 bg-[#0a0a0a]" style={{ opacity: hovered ? 0.85 : 0.95 }} />

        <div className="relative z-10 p-8 md:p-10">
          {/* Top row: number + arrow */}
          <div className="flex items-center justify-between mb-6">
            <span className="text-xs font-mono tracking-[0.3em] text-white/20">
              {String(index + 1).padStart(2, '0')}
            </span>
            <svg
              className="w-5 h-5 text-white/20 group-hover:text-white/60 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-500"
              fill="none" viewBox="0 0 24 24" stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </div>

          {/* Title */}
          <h3 className="text-3xl md:text-4xl font-black tracking-tight mb-1 transition-colors duration-500"
            style={{ color: hovered ? project.color : '#f0f0f0' }}>
            {project.title}
          </h3>
          <p className="text-sm text-white/30 mb-4 font-mono tracking-wide">{project.subtitle}</p>

          {/* Description */}
          <p className="text-white/50 leading-relaxed mb-6 max-w-lg text-[15px]">
            {project.description}
          </p>

          {/* Tags + GitHub */}
          <div className="flex items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-full text-[11px] font-mono tracking-wider uppercase border border-white/[0.06] text-white/30 group-hover:border-white/[0.12] group-hover:text-white/50 transition-all duration-500">
                  {tag}
                </span>
              ))}
            </div>
            <a href={project.github} target="_blank" rel="noopener noreferrer"
              className="p-2 text-white/20 hover:text-white/60 transition-colors interactive"
              onClick={(e) => e.stopPropagation()}>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Bottom glow line */}
        <div className="absolute bottom-0 left-0 right-0 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-700"
          style={{ background: `linear-gradient(90deg, transparent, ${project.color}40, transparent)` }} />
      </div>
    </div>
  )
}

export default function ProjectsSection() {
  const titleRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.projects-heading',
        { y: 80, opacity: 0 },
        { scrollTrigger: { trigger: '.projects-heading', start: 'top 80%' }, y: 0, opacity: 1, duration: 1, ease: 'power4.out' }
      )
    }, titleRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="projects" className="relative z-10 py-32 px-6">
      <div ref={titleRef} className="max-w-5xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-xs font-mono tracking-[0.4em] text-accent/60 uppercase mb-4 block">Portfolio</span>
          <h2 className="projects-heading text-5xl md:text-7xl font-black tracking-tighter">
            Selected <span className="gradient-text">Works</span>
          </h2>
        </div>

        <div className="grid gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
