import { motion } from 'framer-motion'
import { NavLink } from 'react-router-dom'
import { navItems } from '../constants/site'

export function FloatingDock() {
  return (
    <div className="pointer-events-none fixed bottom-6 left-1/2 z-40 hidden -translate-x-1/2 xl:block">
      <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-3 shadow-glass backdrop-blur-2xl">
        {navItems.slice(0, 6).map((item) => (
          <NavLink key={item.path} to={item.path}>
            {({ isActive }) => (
              <motion.span
                whileHover={{ y: -6, scale: 1.08 }}
                className={`inline-flex rounded-full px-4 py-2 text-xs font-medium transition ${isActive ? 'bg-white text-slate-950' : 'text-white/75 hover:text-white'}`}
              >
                {item.label}
              </motion.span>
            )}
          </NavLink>
        ))}
      </div>
    </div>
  )
}