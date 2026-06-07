'use client'

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5 py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted">
          &copy; {new Date().getFullYear()} Harun Jaganjac. All rights reserved.
        </p>
        <p className="text-xs text-muted/50">
          Built with Next.js, Three.js &amp; GSAP
        </p>
      </div>
    </footer>
  )
}
