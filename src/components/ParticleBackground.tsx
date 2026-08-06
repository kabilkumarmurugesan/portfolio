import { motion } from 'framer-motion'

const particles = Array.from({ length: 18 }, (_, index) => ({
  id: index,
  size: (index % 4) + 6,
  left: `${(index * 17) % 100}%`,
  top: `${(index * 23) % 100}%`,
  duration: 8 + (index % 5),
  delay: index * 0.35,
}))

export function ParticleBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full bg-gradient-to-br from-brand-primary/30 to-brand-secondary/10 blur-sm"
          style={{
            width: particle.size,
            height: particle.size,
            left: particle.left,
            top: particle.top,
          }}
          animate={{
            y: [0, -24, 8, 0],
            x: [0, 8, -12, 0],
            opacity: [0.2, 0.75, 0.35, 0.2],
            scale: [1, 1.25, 0.92, 1],
          }}
          transition={{
            duration: particle.duration,
            repeat: Number.POSITIVE_INFINITY,
            ease: 'easeInOut',
            delay: particle.delay,
          }}
        />
      ))}
    </div>
  )
}