'use client'

import dynamic from 'next/dynamic'
import Navigation from '@/components/Navigation'
import HeroSection from '@/components/HeroSection'
import Marquee from '@/components/Marquee'
import ShapeTypography from '@/components/ShapeTypography'
import AboutSection from '@/components/AboutSection'
import ProjectsSection from '@/components/ProjectsSection'
import TimelineSection from '@/components/TimelineSection'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'
import CustomCursor from '@/components/CustomCursor'
import SmoothScroll from '@/components/SmoothScroll'

const Scene3D = dynamic(() => import('@/components/Scene3D'), { ssr: false })

export default function Home() {
  return (
    <SmoothScroll>
      <Scene3D />
      <CustomCursor />
      <div className="noise-overlay" />
      <div className="grid-bg fixed inset-0 z-[1] pointer-events-none" />

      <Navigation />

      <main>
        <HeroSection />
        <Marquee />
        <ShapeTypography />
        <AboutSection />
        <ProjectsSection />
        <TimelineSection />
        <ContactSection />
      </main>

      <Footer />
    </SmoothScroll>
  )
}
