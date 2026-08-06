import { useEffect, useState } from 'react'
import type { SpotlightPosition } from '../types'

export function useMousePosition() {
  const [position, setPosition] = useState<SpotlightPosition>({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setPosition({ x: event.clientX, y: event.clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)

    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return position
}