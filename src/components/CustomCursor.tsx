import { motion } from 'framer-motion'
import { useMousePosition } from '../hooks/useMousePosition'

export function CustomCursor() {
  const { x, y } = useMousePosition()

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed z-[80] hidden h-4 w-4 rounded-full bg-sky-400 mix-blend-screen lg:block"
        animate={{ x: x - 8, y: y - 8 }}
        transition={{ type: 'spring', stiffness: 600, damping: 35, mass: 0.2 }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed z-[79] hidden h-12 w-12 rounded-full border border-sky-400/40 lg:block"
        animate={{ x: x - 24, y: y - 24 }}
        transition={{ type: 'spring', stiffness: 250, damping: 24, mass: 0.6 }}
      />
    </>
  )
}