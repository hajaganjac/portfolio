'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const milestones = [
  {
    year: '2025',
    title: 'Started at Fontys',
    description: 'Began ICT Interactive Media at Fontys University of Applied Sciences, Eindhoven.',
    detail: 'Diving into the intersection of design and technology — learning to craft digital experiences that matter.',
  },
  {
    year: '2025',
    title: 'First Web Projects',
    description: 'Built foundational projects — pixel arrays, template recreations, CSS mastery.',
    detail: 'From vanilla HTML/CSS to understanding layout systems, responsive design, and the fundamentals that everything else builds on.',
  },
  {
    year: '2026',
    title: 'BudgetBites',
    description: 'Developed a full budgeting & recipe app through three iterations.',
    detail: 'Each version pushed the UX further — from basic prototype to a polished product with dashboards, recipe generators, and gamified achievements.',
  },
  {
    year: '2026',
    title: 'Flash Hangs & Circles',
    description: 'Designed social networking features for event apps.',
    detail: 'Prototyped spontaneous meetup systems and interest-based communities. UX research, user testing, and iterative design in action.',
  },
  {
    year: '2026',
    title: 'Client Work & Beyond',
    description: 'Built event websites and portfolios for real clients.',
    detail: 'Bridging the gap between design and development — delivering production-ready sites with real constraints and real users.',
  },
]

function MilestoneItem({ item, index, isActive, onClick }: {
  item: typeof milestones[0]; index: number; isActive: boolean; onClick: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.fromTo(ref.current,
      { x: -40, opacity: 0 },
      {
        scrollTrigger: { trigger: ref.current, start: 'top 85%' },
        x: 0, opacity: 1, duration: 0.7, delay: index * 0.12, ease: 'power3.out',
      }
    )
  }, [index])

  return (
    <div ref={ref} className="relative flex gap-6 md:gap-8 interactive" onClick={onClick}>
      {/* Timeline node */}
      <div className="relative flex flex-col items-center flex-shrink-0">
        <div className={`w-3 h-3 rounded-full border-2 transition-all duration-500 ${
          isActive ? 'border-accent bg-accent scale-125 shadow-[0_0_12px_rgba(108,99,255,0.5)]' : 'border-white/20 bg-transparent'
        }`} />
        {index < milestones.length - 1 && (
          <div className={`w-[1px] flex-1 min-h-[60px] transition-colors duration-500 ${
            isActive ? 'bg-accent/40' : 'bg-white/[0.06]'
          }`} />
        )}
      </div>

      {/* Content */}
      <div className={`pb-10 transition-all duration-500 cursor-pointer ${isActive ? 'translate-x-1' : ''}`}>
        <span className={`text-[11px] font-mono tracking-[0.3em] uppercase transition-colors duration-500 ${
          isActive ? 'text-accent' : 'text-white/20'
        }`}>{item.year}</span>
        <h3 className={`text-xl md:text-2xl font-bold mt-1 mb-2 tracking-tight transition-colors duration-500 ${
          isActive ? 'text-white' : 'text-white/50'
        }`}>{item.title}</h3>
        <p className={`leading-relaxed transition-all duration-500 ${
          isActive ? 'text-white/60' : 'text-white/30'
        }`}>{item.description}</p>

        {/* Expandable detail */}
        <div className={`overflow-hidden transition-all duration-700 ease-out ${
          isActive ? 'max-h-40 opacity-100 mt-3' : 'max-h-0 opacity-0 mt-0'
        }`}>
          <div className="pl-4 border-l border-accent/30">
            <p className="text-sm text-white/40 leading-relaxed italic">{item.detail}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function TimelineSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)

  return (
    <section ref={sectionRef} id="journey" className="relative z-10 py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-xs font-mono tracking-[0.4em] text-accent/60 uppercase mb-4 block">Experience</span>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter">
            My <span className="gradient-text">Journey</span>
          </h2>
        </div>

        <div className="max-w-2xl mx-auto">
          {milestones.map((item, i) => (
            <MilestoneItem
              key={i}
              item={item}
              index={i}
              isActive={activeIndex === i}
              onClick={() => setActiveIndex(i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
