import { motion } from 'framer-motion'
import { useMousePosition } from '../hooks/useMousePosition'

export function MouseSpotlight() {
  const { x, y } = useMousePosition()

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2] hidden lg:block"
      animate={{
        background: `radial-gradient(420px circle at ${x}px ${y}px, rgba(59, 130, 246, 0.14), transparent 55%)`,
      }}
      transition={{ type: 'tween', ease: 'linear', duration: 0.16 }}
    />
  )
}