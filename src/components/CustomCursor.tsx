'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    const onMouseMove = (e: MouseEvent) => {
      gsap.to(dot, { x: e.clientX - 6, y: e.clientY - 6, duration: 0.1, ease: 'power2.out' })
      gsap.to(ring, { x: e.clientX - 20, y: e.clientY - 20, duration: 0.25, ease: 'power2.out' })
    }

    const onMouseEnter = () => {
      ring.classList.add('hovering')
      gsap.to(dot, { scale: 2, duration: 0.3 })
    }

    const onMouseLeave = () => {
      ring.classList.remove('hovering')
      gsap.to(dot, { scale: 1, duration: 0.3 })
    }

    window.addEventListener('mousemove', onMouseMove)

    const interactives = document.querySelectorAll('a, button, .interactive')
    interactives.forEach(el => {
      el.addEventListener('mouseenter', onMouseEnter)
      el.addEventListener('mouseleave', onMouseLeave)
    })

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      interactives.forEach(el => {
        el.removeEventListener('mouseenter', onMouseEnter)
        el.removeEventListener('mouseleave', onMouseLeave)
      })
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot hidden md:block" />
      <div ref={ringRef} className="cursor-ring hidden md:block" />
    </>
  )
}
