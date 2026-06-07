'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ShapeTypography() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    const resize = () => {
      canvas.width = canvas.offsetWidth * dpr
      canvas.height = canvas.offsetHeight * dpr
      ctx.scale(dpr, dpr)
    }
    resize()
    window.addEventListener('resize', resize)

    const shapes: Array<{
      x: number; y: number; size: number; rotation: number;
      speed: number; type: number; color: string; opacity: number
    }> = []

    for (let i = 0; i < 30; i++) {
      shapes.push({
        x: Math.random() * canvas.offsetWidth,
        y: Math.random() * canvas.offsetHeight,
        size: Math.random() * 40 + 10,
        rotation: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.005 + 0.002,
        type: Math.floor(Math.random() * 4),
        color: ['#6c63ff', '#00f0ff', '#ff6b6b', '#ffffff'][Math.floor(Math.random() * 4)],
        opacity: Math.random() * 0.1 + 0.02,
      })
    }

    let animId: number
    const animate = () => {
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight)

      shapes.forEach(shape => {
        shape.rotation += shape.speed
        ctx.save()
        ctx.translate(shape.x, shape.y)
        ctx.rotate(shape.rotation)
        ctx.globalAlpha = shape.opacity
        ctx.strokeStyle = shape.color
        ctx.lineWidth = 1

        switch (shape.type) {
          case 0: // triangle
            ctx.beginPath()
            ctx.moveTo(0, -shape.size)
            ctx.lineTo(-shape.size * 0.866, shape.size * 0.5)
            ctx.lineTo(shape.size * 0.866, shape.size * 0.5)
            ctx.closePath()
            ctx.stroke()
            break
          case 1: // circle
            ctx.beginPath()
            ctx.arc(0, 0, shape.size, 0, Math.PI * 2)
            ctx.stroke()
            break
          case 2: // square
            ctx.strokeRect(-shape.size / 2, -shape.size / 2, shape.size, shape.size)
            break
          case 3: // cross
            ctx.beginPath()
            ctx.moveTo(-shape.size / 2, 0)
            ctx.lineTo(shape.size / 2, 0)
            ctx.moveTo(0, -shape.size / 2)
            ctx.lineTo(0, shape.size / 2)
            ctx.stroke()
            break
        }

        ctx.restore()
      })

      animId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.shape-text-char', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
        y: 120,
        rotateX: -90,
        opacity: 0,
        stagger: 0.03,
        duration: 1,
        ease: 'power4.out',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const text = 'CREATIVE'
  const text2 = 'DEVELOPER'

  return (
    <section ref={sectionRef} className="relative z-10 py-24 overflow-hidden">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
      />
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <div className="overflow-hidden">
          <div className="flex justify-center flex-wrap">
            {text.split('').map((char, i) => (
              <span
                key={i}
                className="shape-text-char text-[clamp(3rem,10vw,8rem)] font-black leading-none tracking-tighter"
                style={{
                  color: i % 3 === 0 ? '#6c63ff' : i % 3 === 1 ? '#00f0ff' : '#ff6b6b',
                  textShadow: `0 0 40px ${i % 3 === 0 ? 'rgba(108,99,255,0.3)' : i % 3 === 1 ? 'rgba(0,240,255,0.3)' : 'rgba(255,107,107,0.3)'}`,
                }}
              >
                {char}
              </span>
            ))}
          </div>
        </div>
        <div className="overflow-hidden mt-[-0.5rem]">
          <div className="flex justify-center flex-wrap">
            {text2.split('').map((char, i) => (
              <span
                key={i}
                className="shape-text-char text-[clamp(3rem,10vw,8rem)] font-black leading-none tracking-tighter text-white/[0.08]"
              >
                {char}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
