'use client'

export default function Marquee() {
  const words = [
    'CREATIVE DEVELOPER',
    'UI/UX DESIGN',
    'INTERACTIVE MEDIA',
    'REACT',
    'TYPESCRIPT',
    'THREE.JS',
    'NEXT.JS',
    'FONTYS',
    'EINDHOVEN',
  ]

  return (
    <div className="relative z-10 py-8 border-y border-white/5 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...words, ...words].map((word, i) => (
          <span
            key={i}
            className="mx-8 text-2xl md:text-4xl font-black text-white/[0.04] uppercase tracking-widest select-none"
          >
            {word}
            <span className="mx-8 text-accent/20">/</span>
          </span>
        ))}
      </div>
    </div>
  )
}
