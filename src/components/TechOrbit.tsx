import { motion } from 'framer-motion'

const orbitItems = ['React', 'TypeScript', 'Redux', 'GraphQL', 'FastAPI', 'Vite']

export function TechOrbit() {
  return (
    <div className="relative mx-auto h-80 w-80">
      <div className="absolute inset-0 rounded-full border border-white/10" />
      <div className="absolute inset-8 rounded-full border border-white/10" />
      <div className="absolute inset-16 rounded-full border border-white/10" />
      <div className="absolute inset-[5.5rem] grid place-items-center rounded-full bg-[radial-gradient(circle_at_top,#60a5fa,transparent_60%),linear-gradient(135deg,rgba(15,23,42,0.9),rgba(17,24,39,0.7))] shadow-[0_24px_80px_rgba(59,130,246,0.28)]">
        <span className="font-display text-3xl text-white">KK</span>
      </div>
      {orbitItems.map((item, index) => {
        const angle = (index / orbitItems.length) * Math.PI * 2
        const radius = index % 2 === 0 ? 128 : 96
        const x = Math.cos(angle) * radius
        const y = Math.sin(angle) * radius

        return (
          <motion.div
            key={item}
            className="absolute left-1/2 top-1/2"
            animate={{ rotate: 360 }}
            transition={{ duration: 18 + index * 2, repeat: Number.POSITIVE_INFINITY, ease: 'linear' }}
            style={{ translateX: x, translateY: y }}
          >
            <div className="-translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.28em] text-slate-200 backdrop-blur-xl">
              {item}
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}