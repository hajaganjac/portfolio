'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { value: '26+', label: 'Projects Built' },
  { value: 'ICT', label: 'Interactive Media' },
  { value: 'Fontys', label: 'University' },
  { value: 'NL', label: 'Eindhoven' },
]

const skills = [
  { name: 'React / Next.js', level: 90 },
  { name: 'TypeScript', level: 85 },
  { name: 'Tailwind CSS', level: 95 },
  { name: 'UI/UX Design', level: 80 },
  { name: 'Three.js / WebGL', level: 65 },
  { name: 'Figma', level: 85 },
  { name: 'Motion Design', level: 70 },
  { name: 'HTML / CSS', level: 95 },
]

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.about-heading',
        { y: 60, opacity: 0 },
        { scrollTrigger: { trigger: '.about-heading', start: 'top 80%' }, y: 0, opacity: 1, duration: 1, ease: 'power4.out' }
      )
      gsap.fromTo('.about-text',
        { y: 40, opacity: 0 },
        { scrollTrigger: { trigger: '.about-text', start: 'top 80%' }, y: 0, opacity: 1, duration: 0.8, delay: 0.15, ease: 'power3.out' }
      )
      gsap.fromTo('.stat-card',
        { y: 30, opacity: 0 },
        { scrollTrigger: { trigger: '.stat-card', start: 'top 85%' }, y: 0, opacity: 1, stagger: 0.08, duration: 0.6, ease: 'power3.out' }
      )
      gsap.fromTo('.skill-row',
        { x: -20, opacity: 0 },
        { scrollTrigger: { trigger: '.skill-row', start: 'top 85%' }, x: 0, opacity: 1, stagger: 0.06, duration: 0.5, ease: 'power3.out' }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="about" className="relative z-10 py-32 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Centered heading */}
        <div className="text-center mb-20">
          <span className="about-heading text-xs font-mono tracking-[0.4em] text-accent/60 uppercase mb-4 block">Who I Am</span>
          <h2 className="about-heading text-5xl md:text-7xl font-black tracking-tighter">
            About <span className="gradient-text">Me</span>
          </h2>
        </div>

        {/* Two column layout */}
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left: Bio */}
          <div>
            <div className="about-text space-y-5 text-white/50 leading-relaxed text-[15px]">
              <p>
                I&apos;m <strong className="text-white font-semibold">Harun Jaganjac</strong> &mdash; a passionate ICT Interactive Media student at
                <strong className="text-white font-semibold"> Fontys University of Applied Sciences</strong> in
                Eindhoven, Netherlands.
              </p>
              <p>
                I live at the intersection of design and technology,
                building digital experiences that feel alive. From crafting student-focused apps
                like BudgetBites to prototyping social networking features for events,
                I believe great software should be both beautiful and purposeful.
              </p>
              <p>
                When I&apos;m not coding, you&apos;ll find me exploring new design trends,
                experimenting with 3D graphics, or collaborating with fellow creatives
                to push what&apos;s possible on the web.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 mt-10">
              {stats.map((stat) => (
                <div key={stat.label} className="stat-card p-5 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:border-accent/20 transition-all duration-500 interactive">
                  <div className="text-2xl font-black gradient-text mb-0.5">{stat.value}</div>
                  <div className="text-[11px] font-mono tracking-wider text-white/30 uppercase">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Skills */}
          <div>
            <h3 className="text-xs font-mono tracking-[0.3em] text-white/30 uppercase mb-8">Skills & Tools</h3>
            <div className="space-y-5">
              {skills.map((skill) => (
                <div key={skill.name} className="skill-row group">
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-white/50 group-hover:text-white/70 transition-colors duration-300">{skill.name}</span>
                    <span className="text-[11px] font-mono text-accent/50">{skill.level}%</span>
                  </div>
                  <div className="h-[3px] bg-white/[0.04] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-accent to-accent-cyan transition-all duration-700 group-hover:shadow-[0_0_8px_rgba(108,99,255,0.3)]"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
