declare module 'gsap' {
  export const gsap: any
  export default gsap
}

declare module 'lenis' {
  export default class Lenis {
    constructor(options?: Record<string, unknown>)
    raf(time: number): void
    destroy(): void
    on(event: string, callback: (...args: unknown[]) => void): void
    scrollTo(target: string | number | HTMLElement, options?: Record<string, unknown>): void
  }
}

declare module '@react-three/fiber' {
  import type { ComponentType, ReactNode } from 'react'
  export const Canvas: ComponentType<{ children?: ReactNode } & Record<string, unknown>>
}

declare module '@react-three/drei' {
  import type { ComponentType, ReactNode } from 'react'
  export const Float: ComponentType<{ children?: ReactNode } & Record<string, unknown>>
  export const MeshDistortMaterial: ComponentType<Record<string, unknown>>
  export const OrbitControls: ComponentType<Record<string, unknown>>
}